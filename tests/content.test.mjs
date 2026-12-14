import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
import { projects } from '../src/catalogue.mjs'
import { editions, alternates } from '../src/editions.mjs'
import { demoTargets, demoUrl } from '../src/demos.mjs'
import { home as renderHome } from '../src/home.mjs'
import { work as renderWork } from '../src/work.mjs'
import { project as renderProject } from '../src/project.mjs'
import { studio } from '../src/en.mjs'

const files = new Set(
  readdirSync('dist', { recursive: true, withFileTypes: false }).map((p) => '/' + p.replaceAll('\\', '/')),
)
const paths = ['/', '/studio/', '/work/', '/contact/', ...projects.map((p) => p.path)]
const localized = editions.flatMap(({ base }) => paths.map((p) => base + p))
const read = (name) => readFileSync('dist' + name, 'utf8')
const check = (file) => assert(files.has(file), 'Missing file or letter case mismatch in ' + file)
test('Project catalogue, screenshots and focus crops', async () => {
  assert.equal(projects.length, 6)
  assert.equal(new Set(paths).size, 10)
  const captures = new Set()
  for (const p of projects) {
    assert.match(p.path, /^\/work\/[a-z-]+\/$/)
    for (const key of ['summary', 'heading', 'capability', 'application', 'problem', 'discipline', 'detail', 'roles'])
      assert(p[key]?.length)
    assert(p.steps.length >= 4)
    assert.equal(p.lenses.length, 2)
    if (p.liveUrl) assert.equal(new URL(p.liveUrl).protocol, 'https:')
    for (const { path, description } of p.assets) {
      assert(description)
      captures.add(path)
      for (const [suffix, width] of [
        ['', 1872],
        ['-sm', 800],
        ['-thumb', 180],
      ]) {
        const src = path.replace('.webp', suffix + '.webp')
        check(src)
        const img = await sharp('dist' + src).metadata()
        assert.equal(img.width, width, src)
      }
      const markup = read(p.path + 'index.html')
      assert(markup.includes(path))
      assert(!markup.includes('undefined'))
    }
    for (const i of [0, 1]) check('/focus/' + p.layout + '-' + i + '.webp')
  }
  assert.equal(captures.size, 33)
})
test('Every page, fragment, local asset, CSS URL and social card resolves with exact case', async () => {
  const titles = new Set(),
    descriptions = new Set()
  for (const ctx of editions)
    for (const neutral of [...paths, '/404.html']) {
      const path = ctx.base + neutral
      const html = read(path.endsWith('/') ? path + 'index.html' : path)
      assert.doesNotMatch(
        html,
        /localStorage|IndexedDB|React Context|Next\.js|TypeScript|\bVite\b|example\.com|How it’s built|Maker’s Cart|Live Client Project|\b(?:Fabrion|Opervia|Stockora|Docriva|Casa Velora)\b/i,
        path,
      )
      assert.equal((html.match(/<h1\b/g) || []).length, 1)
      assert(html.includes('<html lang="' + ctx.code + '">'))
      assert(!html.includes('undefined'), path)
      assert(!html.includes('initial focus on'), path)
      if (neutral !== '/404.html')
        for (const [code, url] of alternates(neutral)) {
          if (studio.origin) {
            assert(
              html.includes('rel="alternate" hreflang="' + code + '" href="' + studio.origin + url + '"'),
              path + ' ' + code,
            )
          } else assert(!html.includes('rel="alternate"'))
          if (code !== 'x-default')
            assert(html.includes('<a href="' + url + '" lang="' + code + '" hreflang="' + code + '"'))
        }
      assert(html.includes('ExtraCompass'))
      titles.add(html.match(/<title>([^<]+)/)[1])
      descriptions.add(html.match(/name="description" content="([^"]+)/)[1])
      if (neutral !== '/404.html') {
        const social = neutral + 'share.jpg'
        check(social)
        assert(html.includes('property="og:image" content="' + (studio.origin || '') + social + '"'))
        const { width, height } = await sharp('dist' + social).metadata()
        assert.equal(width, 1200)
        assert.equal(height, 630)
        assert.equal(html.includes('rel="canonical"'), !!studio.origin)
      } else assert(html.includes('noindex'))
      const urls = [...html.matchAll(/(?:href|src)="([^"]*)"/g)].map((m) => m[1])
      for (const match of html.matchAll(/srcset="([^"]*)"/g))
        for (const option of match[1].split(',')) urls.push(option.trim().split(' ')[0])
      for (const href of urls) {
        if (href.startsWith('mailto:')) {
          assert(studio.email)
          continue
        }
        if (href.startsWith('data:text/plain')) continue
        if (href.startsWith('https://')) {
          assert(href.startsWith(studio.origin + '/') || projects.some((p) => p.liveUrl === href))
          continue
        }
        assert(href.startsWith('/') || href.startsWith('#'), href)
        const target = new URL(href, 'https://test.invalid' + path)
        const file = target.pathname.endsWith('/') ? target.pathname + 'index.html' : target.pathname
        check(file)
        if (target.hash) assert(read(file).includes('id="' + target.hash.slice(1) + '"'), href)
      }
    }
  assert.equal(titles.size, localized.length + editions.length)
  assert.equal(descriptions.size, titles.size)
  for (const file of files) {
    if (file.endsWith('.css'))
      for (const match of read(file).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) check(match[1])
    if (file.endsWith('.mjs')) execFileSync(process.execPath, ['--check', 'dist' + file])
    if (/\.(mjs|html|css|txt|xml)$/.test(file))
      assert.doesNotMatch(
        read(file),
        /localhost|127\.0\.0\.1|[A-Z]:\\|file:\/\/|undefined%|process\.env|api_key/i,
        file,
      )
  }
})
test('Configuration controls contact links, sitemap and indexing', () => {
  const contact = read('/contact/index.html')
  assert.equal(contact.includes('mailto:'), !!studio.email)
  assert.equal(files.has('/sitemap.xml'), !!studio.origin)
  if (studio.origin) {
    assert(read('/robots.txt').includes(studio.origin + '/sitemap.xml'))
    for (const path of paths)
      assert(read('/sitemap.xml').includes('<loc>' + studio.origin + path + '</loc>'))
  } else assert(!read('/robots.txt').includes('Sitemap:'))
  assert.equal(studio.origin, 'https://extracompass.com')
  assert.equal(studio.email, 'sales@extracompass.com')
  assert.deepEqual(Object.keys(demoTargets).sort(), projects.map(p => p.slug).sort())
  assert.equal(projects.filter((p) => p.liveUrl).length, 6)
  assert(!read('/work/index.html').includes('vercel.app'))
})
test('All editions translate the same controls, workflows and images', () => {
  const keys = (x) => Object.keys(x).sort()
  const fields = (s) => (s.match(/\{\w+\}/g) || []).sort()
  function compare(en, other, parent = '') {
    assert.deepEqual(keys(other), keys(en))
    for (const k of keys(en)) {
      if (typeof en[k] === 'object') compare(en[k], other[k], k)
      else {
        assert(other[k]?.trim(), k)
        // A localized stock count may include its inflected unit.
        const value = parent === 'stock' ? other[k].replace('{qty}', '{n}') : other[k]
        assert.deepEqual(fields(value), fields(en[k]), parent + '.' + k)
      }
    }
  }
  for (const ctx of editions) {
    compare(editions[0].m, ctx.m)
    if (ctx.base) {
      const { translations } = ctx.language
      assert.deepEqual(keys(translations), projects.map((p) => p.layout).sort())
      for (const original of projects) {
        const copy = translations[original.layout]
        assert.deepEqual(keys(copy.screens), [original.cover, ...original.steps].map((s) => s.image).sort())
        assert.equal(copy.area.length, 2)
        assert.equal(copy.lenses.length, original.lenses.length)
        for (const fields of [copy.area, ...copy.lenses, ...Object.values(copy.screens)])
          assert(fields.every((text) => text.trim()))
      }
    }
    const home = read(ctx.base + '/index.html')
    assert(home.includes(ctx.m.studioIntro))
    const work = read(ctx.base + '/work/index.html')
    assert(work.includes(ctx.m.portfolioNote))
    const contact = read(ctx.base + '/contact/index.html')
    for (const user of ['team', 'sales', 'contact'])
      assert(contact.includes('href="mailto:' + user + '@extracompass.com"'))
    assert.equal((contact.match(/mailto:sales@extracompass.com/g) || []).length, 2)
    assert(contact.includes('action="/api/enquiry" method="post"'))
    assert(contact.includes(ctx.m.form.send))
    assert(home.includes('href="' + ctx.base + '/studio/"'))
    assert(read(ctx.base + '/studio/index.html').includes(ctx.m.studioIntro))
    assert.equal(ctx.projects.length, 6)
    for (const [i, p] of ctx.projects.entries()) {
      const original = projects[i]
      const page = read(p.path + 'index.html')
      assert.equal(p.liveUrl, original.liveUrl)
      assert(home.includes(p.label) && work.includes(p.label) && page.includes(p.label))
      assert(page.includes(ctx.m.disclosure))
      assert(page.includes('property="og:title" content="' + p.brand + ' · '))
      if (p.liveUrl) {
        assert(page.includes('href="' + p.liveUrl + '"'))
        assert(page.includes(ctx.m.visit))
        assert(home.includes('href="' + p.liveUrl + '"'))
        assert(work.includes('href="' + p.liveUrl + '"'))
      }
      assert.equal(p.path, ctx.base + original.path)
      for (const key of [
        'title',
        'discipline',
        'summary',
        'problem',
        'heading',
        'capability',
        'application',
        'roles',
        'story',
        'insight',
        'detail',
      ]) {
        assert(p[key]?.length)
        if (p.layout === 'enquiry' && key === 'title') assert.equal(p.title, 'CattoCraft')
        else if (ctx.base) assert.notEqual(p[key], original[key], ctx.code + ' ' + p.slug + ' ' + key)
      }
      for (const [j, t] of [p.cover, ...p.steps].entries()) {
        const entry = [original.cover, ...original.steps][j]
        assert.equal(t.image, entry.image)
        if (ctx.base) for (const field of ['alt', 'title', 'text']) assert.notEqual(t[field], entry[field])
      }
      for (const lens of p.lenses) assert(home.includes(lens.text))
      assert(read(p.path + 'index.html').includes(ctx.m.interactive))
    }
    assert.equal(read(ctx.base + '/contact/index.html').includes('mailto:'), !!studio.email)
  }
})

test('All six verified hosts appear on cards and detail pages without replacing local case studies', () => {
  const keys = Object.keys(demoTargets)
  assert.equal(new Set(Object.values(demoTargets)).size, 6)
  const all = new Set(keys)
  for (const key of keys) assert.equal(demoUrl(key), demoTargets[key])
  for (const outstanding of keys) {
    const partial = new Set(keys.filter(key => key !== outstanding))
    for (const key of keys) assert.equal(demoUrl(key, partial), null)
  }
  for (const edition of editions) {
    const projects = edition.projects.map(p => ({ ...p, liveUrl: demoUrl(p.slug, all) }))
    const ctx = { ...edition, projects }
    const front = renderHome(ctx).body
    const work = renderWork(ctx).body
    for (const p of projects) {
      assert.match(p.liveUrl, /^https:\/\/[a-z]+\.extracompass\.com\/$/)
      for (const html of [front, work]) {
        assert(html.includes('href="' + p.path + '"'))
        assert(html.includes('href="' + p.liveUrl + '"'))
      }
      const detail = renderProject(p, ctx).body
      for (const html of [front, work, detail]) {
        assert(html.includes(`class="button demo-link" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" aria-label="${ctx.m.visit} · ${p.brand} · ${ctx.m.newTab}"`))
      }
      assert(detail.includes('href="#story"'))
      assert(detail.includes('href="' + p.liveUrl + '"'))
    }
  }
})
