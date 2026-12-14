import { strict as assert } from 'node:assert'
import { editions } from '../src/editions.mjs'

export async function languageChecks(create) {
  const page = await create()
  const q = (s) => page.locator(s)
  const click = (s) => q(s).click()
  const text = (s) => q(s).textContent()
  const language = async (code) => {
    await click('.languages summary')
    await click('.language-list a[lang="' + code + '"]')
    await page.waitForSelector('html.enhanced[lang="' + code + '"]')
  }
  await page.goto('/work/')
  await click('#primary a[href="/studio/"]')
  await page.waitForURL('**/studio/')
  assert.equal(await page.evaluate(() => scrollY), 0)
  assert(await q('.studio h1').isVisible())
  await language('de')
  assert.equal(new URL(page.url()).pathname, '/de/studio/')
  assert.equal(await page.evaluate(() => scrollY), 0)
  // Old bookmarks still reach the original section. Switching language
  // from the header should leave a stale section fragment behind.
  await page.goto('/de/#studio')
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await language('en')
  assert.equal(new URL(page.url()).hash, '')
  assert.equal(await page.evaluate(() => scrollY), 0)
  await q('summary').press('Enter')
  assert.equal(await q('.language-list a').count(), editions.length)
  await page.keyboard.press('Escape')
  assert(await q('summary').evaluate((el) => el === document.activeElement))
  await click('[data-turn="1"]')
  await q('.feature.dispatch').waitFor()
  await language('it')
  await q('.feature.dispatch').waitFor()
  assert.equal(await text('.credit span'), editions[1].projects[1].title)
  await click('.credit > a:first-child')
  await page.waitForURL('**/it/work/field-dispatch/')
  await click('.jump a[href="#story"]')
  await click('[data-pick="3"]')
  await language('fr')
  assert.equal(new URL(page.url()).hash, '')
  assert.equal(await page.evaluate(() => scrollY), 0)
  assert.equal(await text('.step:visible h3'), editions[2].projects[1].steps[3].title)
  await click('.discipline')
  await click('[data-filter="commerce"]')
  await click('[data-pick="living-catalogue"]')
  await language('de')
  assert.equal(await q('.entry:visible').count(), 2)
  assert.equal(await text('.plate:visible h2'), editions[3].projects[5].title)
  await page.reload()
  assert.equal(await q('.entry:visible').count(), 2)
  await page.setViewportSize({ width: 390, height: 844 })
  await click('.mast .button')
  await page.waitForURL('**/de/contact/')
  await q('#subject').selectOption({ index: 2 })
  await q('#name').fill('Renée')
  await q('#company').fill('Più tempo')
  await q('#message').fill('Déjà testé <42> & Straße')
  await q('#method').selectOption('whatsapp')
  await q('#phone').fill('+1 202 555 0100')
  for (const { code, base, m, areas } of [...editions.slice(1), editions[0]]) {
    await language(code)
    assert.equal(await q('#name').inputValue(), 'Renée')
    assert.equal(await q('#company').inputValue(), 'Più tempo')
    assert.equal(await q('#message').inputValue(), 'Déjà testé <42> & Straße')
    assert.equal(await q('#subject').inputValue(), 'dispatch')
    assert.equal(await q('#method').inputValue(), 'whatsapp')
    assert.equal(await q('#phone').inputValue(), '+1 202 555 0100')
    assert.equal(await page.evaluate(() => scrollY), 0)
    assert.equal(await text('#send-enquiry span'), m.form.send)
    assert.equal(await page.evaluate(() => sessionStorage.getItem('extracompass:brief')), null)
    const brief = decodeURIComponent((await q('#download').getAttribute('href')).split(',')[1])
    assert(brief.includes('Renée') && brief.includes(areas[1][0]) && brief.includes('WhatsApp'))
    assert(!page.url().includes('42'))
    assert.equal(new URL(page.url()).pathname, base + '/contact/')
  }
  for (const { code, base, m, projects } of editions.slice(1)) {
    for (const [i, p] of projects.entries()) {
      await page.goto(p.path)
      await click('[data-pick="1"]')
      assert.equal(await text('.step:visible h3'), p.steps[1].title)
      await click('.step:visible .focus')
      assert.equal(await text('.step:visible .focus span'), m.full)
      switch (i) {
        case 0:
          await click('#close-report')
          assert.equal(await text('.demo [role=status]'), m.inspection.finishFirst)
          break
        case 1:
          await click('#cancelled')
          assert.equal(await text('.demo [role=status]'), m.dispatch.free)
          break
        case 2:
          if (code === 'ja' || code === 'zh') assert.equal(await text('#units'), '4' + m.stock.units)
          await click('#send')
          assert.equal(await text('#physical'), '8')
          assert(!(await text('.demo [role=status]')).includes('{'))
          break
        case 3:
          await q('#input-type').selectOption({ index: 1 })
          await click('#approve')
          assert.equal(await text('.demo [role=status]'), m.documents.approved)
          break
        case 4:
          await click('#add')
          assert((await text('.demo [role=status]')).includes(m.enquiry.piece))
          if (code === 'ru') {
            await click('#add')
            assert.match(await text('.demo [role=status]'), /2 изделия · 2 позиции/)
            for (let i = 0; i < 3; i++) await click('#add')
            assert.match(await text('.demo [role=status]'), /5 изделий · 2 позиции/)
          }
          break
        case 5:
          await click('#coupon')
          assert.equal(
            await text('#price'),
            new Intl.NumberFormat(code, { style: 'currency', currency: 'EUR' }).format(2241),
          )
          break
      }
      await click('[data-reset]')
    }
    const response = await page.goto(base + '/not-a-page/')
    assert.equal(response.status(), 404)
    assert.equal(await text('.lost h1'), m.missingHeadline.replace(/<[^>]+>/g, ''))
  }
  console.log('Language changes, deep links, draft handoff, localized demos and errors passed')
  await page.context().close()
}
