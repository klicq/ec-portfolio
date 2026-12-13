import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { projects } from '../src/catalogue.mjs'

export async function scenarios(create, name, base) {
  const p = await create()
  const q = (s) => p.locator(s)
  const press = (selector, key = 'Enter') => q(selector).press(key)
  const click = (s) => q(s).click()
  const text = (s) => q(s).innerText()
  const go = (path) => p.goto(path)
  const status = () => text('.demo [role=status]')
  await go('/')
  await p.keyboard.press('Tab')
  // Playwright's Windows WebKit build tabs through controls and skips links by default.
  if (name === 'webkit') {
    assert(await q('.languages summary').evaluate((el) => el.matches(':focus')))
    await p.keyboard.press('Tab')
    assert(await q('.lens-0').evaluate((el) => el.matches(':focus')))
    await q('.skip').focus()
  }
  assert.equal(await q('.skip').evaluate((el) => el.matches(':focus')), true)
  await p.keyboard.press('Enter')
  await press('.lens-0')
  await q('#detail[open]').waitFor()
  await p.keyboard.press('Escape')
  assert(await q('.lens-0').evaluate((el) => el === document.activeElement))
  for (let i = 1; i <= 6; i++) {
    const project = projects[i % 6]
    await press('[data-turn="1"]', 'ArrowRight')
    await q('.feature.' + project.layout).waitFor()
    assert.equal(await text('.credit span'), project.title)
    assert.equal(await q('.credit>a').first().getAttribute('href'), project.path)
    await click('.lens-1')
    assert.equal(await text('#detail h2'), project.lenses[1].title)
    await click('#detail [data-close]')
  }
  await click('[data-pick="2"]')
  assert.equal(await text('.moment:visible h3'), '24 still due')
  await click('.moment:visible .frame')
  await click('[data-zoom]')
  assert.equal(await q('[data-zoom]').getAttribute('aria-pressed'), 'true')
  await click('[data-zoom]')
  await p.keyboard.press('ArrowLeft')
  assert.match(await text('#viewer strong'), /2 \/ 3/)
  await p.keyboard.press('Escape')
  await click('.mast nav a[href="/#expertise"]')
  assert(p.url().endsWith('/#expertise'))
  await click('footer a[href="/#studio"]')
  assert(p.url().endsWith('/#studio'))
  await click('footer a[href="/work/"]')
  await click('[data-filter="commerce"]')
  assert.equal(await q('.entry:visible').count(), 2)
  await press('[data-pick="makers-cart"]', 'ArrowDown')
  assert.equal(await text('.plate:visible h2'), 'Living Catalogue')
  await p.reload()
  assert.equal(await text('.plate:visible h2'), 'Living Catalogue')
  await click('.plate:visible .button')
  await p.waitForURL('**/work/living-catalogue/')
  await p.goBack()
  assert.equal(await text('.plate:visible h2'), 'Living Catalogue')
  await p.goForward()
  assert(await q('body.interiors').isVisible())
  await p.goBack()
  await click('[data-filter="operations"]')
  assert.equal(await q('.entry:visible').count(), 4)
  await click('[data-filter="all"]')
  for (const project of projects) {
    await click('[data-pick="' + project.slug + '"]')
    assert.equal(await q('.plate:visible .button').getAttribute('href'), project.path)
  }
  console.log('Carousel, modal, keyboard, filters and history passed')
  for (const project of projects) {
    await go(project.path)
    await click('.jump a[href="#story"]')
    for (const [i, t] of project.steps.entries()) {
      await click('[data-pick="' + i + '"]')
      assert.equal(await text('.step:visible h3'), t.title)
      await q('.step:visible img').evaluate((x) => {
        x.loading = 'eager'
        return x.decode()
      })
      await click('.step:visible .focus')
      assert(await q('.step:visible.focused').isVisible())
      await click('.step:visible .focus')
    }
    await click('.step:visible .frame')
    await q('#viewer img').evaluate((x) => x.decode())
    await p.keyboard.press('ArrowRight')
    assert.equal(await q('#viewer img').getAttribute('alt'), project.cover.alt)
    await click('#viewer [data-close]')
    await click('a[href="#try"]')
    switch (project.layout) {
      case 'inspection':
        await click('#close-report')
        assert.match(await status(), /Still open/)
        await click('#done')
        await click('#close-report')
        assert.match(await status(), /Verification/)
        await click('#verified')
        await click('#close-report')
        assert.match(await status(), /^Closed/)
        break
      case 'dispatch':
        await click('#book')
        assert.match(await status(), /blocked/)
        await press('#time', 'ArrowRight')
        assert.match(await status(), /free/)
        await click('#book')
        assert.match(await status(), /booked/)
        await click('[data-reset]')
        await click('#cancelled')
        assert.match(await status(), /free/)
        break
      case 'receipt':
        await press('#reserved', 'ArrowRight')
        assert.equal(await text('#available'), '7')
        await click('#send')
        assert.equal(await text('#physical'), '7')
        break
      case 'documents':
        await q('#total').fill('900')
        await click('#approve')
        assert.match(await status(), /blocked/)
        await q('#input-type').selectOption({ index: 1 })
        await click('#duplicate')
        await click('#approve')
        assert.match(await status(), /already on file/)
        await click('#duplicate')
        await click('#approve')
        assert.match(await status(), /approved/)
        break
      case 'enquiry':
        await click('#add')
        await q('#instruction').fill('No wrapping')
        await click('#add')
        await q('#instruction').fill('No wrapping')
        await click('#add')
        assert.match(await status(), /3 pieces on 2 lines/)
        break
      case 'interiors':
        await click('#coupon')
        await click('[value="8900"]')
        assert.match(await text('#price'), /2,330.00/)
        break
    }
    await click('[data-reset]')
    assert.equal(await q('a[href^="https://"]').count(), project.demo ? 1 : 0)
    console.log(project.slug, project.steps.length + ' steps and example passed')
  }
  await p.setViewportSize({ width: 390, height: 844 })
  await go('/')
  await click('.menu')
  assert(await q('#primary').isVisible())
  await p.keyboard.press('Escape')
  assert.equal(await q('#primary').isVisible(), false)
  await click('.menu')
  await click('#primary a[href="/work/"]')
  await p.waitForURL('**/work/')
  await click('[data-pick="document-desk"]')
  assert.equal(await text('.plate:visible h2'), 'Document Desk')
  await click('.mast .button')
  await p.waitForURL('**/contact/')
  const requests = []
  p.on('request', (r) => {
    if (r.method() !== 'GET' || (!r.url().startsWith(base) && !r.url().startsWith('data:')))
      requests.push(r.url())
  })
  await q('#subject').selectOption({ index: 2 })
  await q('#process').fill('Preparing sample <notes> & 30% more')
  await q('#outcome').fill('A simple report.')
  const summary = await text('#summary')
  assert(summary.includes('<notes>'))
  const href = await q('#download').getAttribute('href')
  assert.equal(decodeURIComponent(href.split(',')[1]), summary)
  if (name === 'chromium') {
    const [dl] = await Promise.all([p.waitForEvent('download'), click('#download')])
    assert.equal(await readFile(await dl.path(), 'utf8'), summary)
  }
  await click('#copy')
  await q('.feedback:not(:empty)').waitFor()
  assert.match(await text('.feedback'), /Copied|Text selected/)
  assert.deepEqual(requests, [])
  for (const path of ['/not-a-page/', '/work/Factory-Control/']) {
    const r = await go(path)
    assert.equal(r.status(), 404)
    assert(await q('.lost h1').isVisible())
  }
  await go('/work/stock-ledger?from=index')
  assert.equal(p.url(), base + '/work/stock-ledger/?from=index')
  await p.context().close()
  const animated = await create('no-preference')
  await animated.goto('/')
  await animated.locator('[data-turn="1"]').click()
  await animated.locator('.feature.dispatch').waitFor()
  await animated.locator('.main-screen').click()
  await animated.waitForURL('**/work/field-dispatch/')
  await animated.locator('.next-up h2 a').click()
  await animated.waitForURL('**/work/stock-ledger/')
  await animated.locator('h1').waitFor()
  await animated.context().close()
  console.log('Phone menu, brief, errors and motion-enabled navigation passed')
}
