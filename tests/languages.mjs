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
  await page.goto('/')
  await q('summary').press('Enter')
  assert.equal(await q('.language-list a').count(), 4)
  await page.keyboard.press('Escape')
  assert(await q('summary').evaluate((el) => el === document.activeElement))
  await click('[data-turn="1"]')
  await q('.feature.dispatch').waitFor()
  await language('it')
  await q('.feature.dispatch').waitFor()
  assert.equal(await text('.credit span'), editions[1].projects[1].title)
  await click('.main-screen')
  await page.waitForURL('**/it/work/field-dispatch/')
  await click('.jump a')
  await click('[data-pick="3"]')
  await language('fr')
  assert.equal(new URL(page.url()).hash, '#story')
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
  await q('#process').fill('Déjà testé <42> & Straße')
  await q('#outcome').fill('Più tempo')
  for (const { code, base, m, areas, projects } of [editions[1], editions[2], editions[3], editions[0]]) {
    await language(code)
    assert.equal(await q('#process').inputValue(), 'Déjà testé <42> & Straße')
    assert.equal(await q('#outcome').inputValue(), 'Più tempo')
    assert.equal(await q('#subject').inputValue(), areas[1][0])
    assert.equal(await page.evaluate(() => sessionStorage.getItem('extracompass:brief')), null)
    const brief = decodeURIComponent((await q('#download').getAttribute('href')).split(',')[1])
    assert(brief.includes(m.current) && brief.includes(m.desired))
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
