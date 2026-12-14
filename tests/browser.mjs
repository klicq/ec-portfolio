import { chromium, firefox, webkit } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { editions } from '../src/editions.mjs'
import { languageChecks } from './languages.mjs'
import { scenarios } from './scenarios.mjs'

const base = process.env.STUDIO_URL || 'http://127.0.0.1:4173'
const routes = editions.flatMap(({ base, code, projects }) =>
  [
    ['home', base + '/'],
    ['studio', base + '/studio/'],
    ['work', base + '/work/'],
    ['contact', base + '/contact/'],
    ...projects.map((p) => [p.slug, p.path]),
  ].map(([name, path]) => [base ? code + '-' + name : name, path, code]),
)
const sizes = [
  [360, 740],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
]
const problems = []
const engines = { chromium, firefox, webkit }
const names = (process.env.ENGINES || 'chromium').split(',')
const review = process.env.CAPTURE === '1'
if (review) await mkdir('review', { recursive: true })
for (const name of names) {
  const browser = await engines[name].launch(
    name === 'chromium' && process.env.BROWSER_CHANNEL !== 'bundled'
      ? { channel: process.env.BROWSER_CHANNEL || 'chrome' }
      : {},
  )
  console.log(name, browser.version())
  const create = async (reducedMotion = 'reduce') => {
    const ctx = await browser.newContext({
      reducedMotion,
      baseURL: base,
      viewport: { width: 1440, height: 900 },
    })
    const p = await ctx.newPage()
    p.setDefaultTimeout(8500)
    p.on('pageerror', (error) => problems.push([name, p.url(), error.message]))
    p.on('response', (r) => {
      if (r.status() >= 400 && !r.url().includes('not-a-page') && !r.url().includes('Factory-Control'))
        problems.push([name, 'http', r.url(), r.status()])
    })
    p.on('console', (message) => {
      if (message.type() === 'error' && !message.text().includes('404'))
        problems.push([name, p.url(), message.text()])
    })
    return p
  }
  try {
    if (!process.env.ACTIONS_ONLY) {
      for (const [width, height] of sizes) {
        const page = await create()
        await page.setViewportSize({ width, height })
        for (const [slug, path, code] of routes) {
          const response = await page.goto(path)
          assert.equal(response.status(), 200, path)
          assert.equal(await page.locator('html').getAttribute('lang'), code)
          const result = await page.evaluate(async () => {
            await document.fonts.ready
            const root = document.documentElement
            const errors = []
            if (!root.classList.contains('enhanced')) errors.push('script')
            if (document.querySelectorAll('h1').length !== 1) errors.push('main heading')
            if (root.scrollWidth > innerWidth + 1) errors.push('overflow ' + root.scrollWidth)
            if (getComputedStyle(root).scrollBehavior !== 'auto') errors.push('motion')
            const rect = (s) => document.querySelector(s)?.getBoundingClientRect()
            for (const [first, second] of [
              ['.opening', '.machine'],
              ['.mast', '.opening'],
              ['.mast', '.type'],
              ['.machine', '.credit'],
              ['.credit>a', '.reel'],
              ['.credit .demo-link', '.reel'],
              ['.credit>a', '.credit .demo-link'],
              ['.type', '.pile'],
              ['.mast .brand', '.mast .button'],
              ['.mast .button', '.menu'],
              ['.mast nav', '.mast .button'],
              ['.mast nav', '.languages'],
              ['.mast .brand', '.languages'],
              ['.mast .button', '.languages'],
              ['.mast .brand', '.mast nav'],
            ]) {
              const a = rect(first),
                b = rect(second)
              if (
                a &&
                b &&
                a.width &&
                b.width &&
                a.right > b.left + 1 &&
                a.left < b.right - 1 &&
                a.bottom > b.top + 1 &&
                a.top < b.bottom - 1
              )
                errors.push('overlap ' + first + ' and ' + second)
            }
            for (const el of document.querySelectorAll('a,button,h1,h2,h3,select,textarea')) {
              const b = el.getBoundingClientRect()
              if (b.width > 1 && (b.left < -1 || b.right > innerWidth + 1) && !el.closest('dialog'))
                errors.push('clipped ' + el.textContent.trim().slice(0, 38))
            }
            return errors
          })
          if (result.length) problems.push([name, width, path, result])
          if (name === 'chromium' && [390, 1440].includes(width)) {
            if (review) {
              await page.evaluate(async () =>
                Promise.all(
                  [...document.images]
                    .filter((x) => x.src && x.clientWidth)
                    .map((x) => {
                      x.loading = 'eager'
                      return x.decode()
                    }),
                ),
              )
              await page.screenshot({
                path: 'review/' + slug + '-' + width + '.jpg',
                fullPage: true,
                quality: 90,
              })
            }
            if (process.env.NO_AXE !== '1') {
              const scan = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
                .analyze()
              for (const v of scan.violations)
                problems.push([name, width, path, v.id, v.nodes.map((n) => n.target).slice(0, 4)])
            }
          }
          if (width === 1024) {
            const r = await page.reload()
            // WebKit and Firefox expose the cache revalidation status on a reload.
            assert([200, 304].includes(r.status()), path + ' refresh ' + r.status())
            assert.equal(await page.locator('html').getAttribute('lang'), code)
            assert.equal(await page.locator('h1').count(), 1)
            assert.equal(page.url(), base + path)
          }
        }
        await page.context().close()
        console.log(width + 'px checked', problems.length + ' issues so far')
      }
    }
    if (!process.env.LAYOUT_ONLY) {
      await scenarios(create, name, base)
      await languageChecks(create)
    }
  } catch (e) {
    problems.push([name, e.stack])
  } finally {
    await browser.close()
  }
}
if (problems.length) {
  console.error(JSON.stringify(problems, null, 1))
  process.exitCode = 1
} else console.log('Passed in ' + names.join(', '))
