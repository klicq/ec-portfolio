import { icon, link, demoLink, image, frame, viewer, num, pair } from './ui.mjs'
import { experiment } from './experiments.mjs'

const accents = (m) => ({
  receipt: `<div class="tally"><span><b>36</b> ${m.tallyOrdered}</span><span><b>12</b> ${m.tallyReceived}</span><span><b>24</b> ${m.tallyDue}</span></div>`,
  documents: `<div class="pile" aria-hidden="true"><img src="/focus/documents-1.webp" alt=""><img src="/focus/documents-0.webp" alt=""></div>`,
  enquiry: `<div class="clay">${image('enquiry', '', '', false)}</div>`,
})
function intro(p, { base, m, projects }) {
  return `<div class="prologue edge">
 ${p.layout === 'enquiry' ? '' : image(p.layout === 'inspection' ? 'valve' : p.layout, '', 'scene', false)}
 <div class="type">
 <a class="discipline" href="${base}/work/">${icon('index')} ${num(projects.indexOf(p) + 1)} &ensp; ${p.label}</a>
 <h1>${p.title === 'CattoCraft' ? 'Catto<em>Craft</em>' : pair(p.title)}</h1>
 <p>${p.summary}</p>
 <div class="jump">${demoLink(p, m)}${link('#story', m.workflowLink, 'down', p.liveUrl ? 'action' : 'button')}</div></div>
 ${accents(m)[p.layout] || ''}
 </div>`
}
function overview(p, m) {
  return `<section class="context edge pad">
  <div class="section-text"><h2>${pair(p.cover.title)}</h2>
  <p class="lead">${p.problem}</p><p>${p.cover.text}</p>
  <div class="roles"><b>${m.roles}</b>${p.roles}</div></div>
  <figure>${frame(m, p.cover, '58vw')}<figcaption class="note">${m.disclosure}</figcaption></figure>
 </section>`
}

const detailPoints = {
  orders: [62, 41],
  failed: [99, 21],
  defect: [99, 47],
  correct: [70, 42],
  board: [41, 40],
  week: [51, 21],
  schedule: [50, 35],
  visit: [100, 56],
  report: [31, 31],
  receive: [50, 43],
  twelve: [50, 50],
  partial: [50, 58],
  ledger: [42, 22],
  sales: [50, 33],
  inbox: [52, 39],
  templates: [50, 33],
  extracted: [91, 55],
  approve: [45, 98],
  expiry: [60, 41],
  craftlist: [3, 28],
  piece: [99, 62],
  cart: [99, 8],
  letter: [88, 52],
  sofas: [66, 30],
  finish: [93, 61],
  bag: [99, 5],
  checkout: [84, 71],
}
function step(p, t, i, m) {
  const pos = detailPoints[t.image] || [50, 50]
  return `<article data-panel="${i}" class="step">
 <div class="walkthrough" style="--x:${pos[0]}%;--y:${pos[1]}%">${frame(m, t, '62vw')}</div>
 <div class="step-copy"><span>${num(i + 1)} / ${num(p.steps.length)}</span><h3>${t.title}</h3>
 <p>${t.text}</p>
 <button class="enhances action focus" aria-pressed="false">${icon('add')} <span>${m.detail}</span></button>
 </div></article>`
}
function story(p, m) {
  return `<section class="story edge pad" id="story">
  <div class="eyeline"><span>${m.workflow}</span>${link('#try', m.try, 'down')}</div>
  <h2>${pair(p.story)}</h2>
  <div class="sequence" data-switch>
  <div class="step-tabs enhances" role="group" aria-label="${m.steps}">${p.steps.map((t, i) => `<button data-pick="${i}" aria-pressed="${!i}">${p.category === 'commerce' ? `<img src="/screens/${t.image}-thumb.webp" alt="" loading="lazy" width="180" height="120">` : ''}<span>${num(i + 1)}</span> ${t.title}</button>`).join('')}</div>
  <div aria-live="polite">${p.steps.map((t, i) => step(p, t, i, m)).join('')}</div>
  </div>
 </section>`
}
function lab(p, ctx) {
  const { m } = ctx
  return `<section class="lab edge pad" id="try"><div class="section-text">
  <div class="eyeline"><span>${m.interactive}</span></div>
  <h2>${pair(p.insight)}</h2><p>${p.detail}</p></div>
  <div class="demo" data-experiment="${p.layout}">${experiment(p.layout, ctx)}
  <noscript>${m.enable}</noscript></div>
 </section>
 <section class="tech edge"><h2>${p.heading}</h2><p>${p.capability}</p><p>${p.application}</p></section>`
}
function next(p, { projects, base, m }) {
  const item = projects[(projects.indexOf(p) + 1) % projects.length]
  return `<section class="next-up edge">
 ${image(item.layout)}
 <div class="eyeline"><span>${m.nextProject}</span>${link(base + '/work/', m.allWork, 'index')}</div>
 <h2><a href="${item.path}">${pair(item.title)}${icon('go')}</a></h2>
 </section>`
}
export function project(p, ctx) {
  const { m } = ctx
  return {
    title: p.brand + ' · ' + (p.brand === p.title ? p.discipline : p.title),
    path: p.path,
    description: p.summary,
    variant: 'case ' + p.layout,
    css: ['project', 'products'],
    script: 'project',
    body: intro(p, ctx) + overview(p, m) + story(p, m) + lab(p, ctx) + next(p, ctx) + viewer(m),
  }
}
