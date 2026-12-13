import { projects } from './catalogue.mjs'
import { studio } from './en.mjs'
import { icon, link, esc, image, frame, viewer, num, pair } from './ui.mjs'
import { experiment } from './experiments.mjs'

const accents = {
  receipt: `<div class="tally"><span><b>36</b> Ordered</span><span><b>12</b> Received</span><span><b>24</b> Still due</span></div>`,
  documents: `<div class="pile" aria-hidden="true"><img src="/focus/documents-1.webp" alt=""><img src="/focus/documents-0.webp" alt=""></div>`,
  enquiry: `<div class="clay">${image('enquiry', '', '', false)}</div>`,
}
function intro(p) {
  return `<div class="prologue edge">
 ${p.layout === 'enquiry' ? '' : image(p.layout === 'inspection' ? 'valve' : p.layout, '', 'scene', false)}
 <div class="type">
 <a class="discipline" href="/work/">${icon('index')} ${num(projects.indexOf(p) + 1)} &ensp; ${p.discipline}</a>
 <h1>${pair(p.title)}</h1>
 <p>${p.summary}</p>
 <div class="jump">${link('#story', 'Explore the workflow', 'down', 'button')}${p.demo ? link(esc(p.demo), 'Open live demo') : ''}</div></div>
 ${accents[p.layout] || ''}
 </div>`
}
function overview(p) {
  return `<section class="context edge pad">
  <div class="section-text"><h2>${pair(p.cover.title)}</h2>
  <p class="lead">${p.problem}</p><p>${p.cover.text}</p>
  <div class="roles"><b>Designed for</b>${p.roles}</div></div>
  <figure>${frame(p.cover, '58vw')}<figcaption class="note">${studio.disclosure}</figcaption></figure>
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
function step(p, t, i) {
  const pos = detailPoints[t.image] || [50, 50]
  return `<article data-panel="${i}" class="step">
 <div class="walkthrough" style="--x:${pos[0]}%;--y:${pos[1]}%">${frame(t, '62vw')}</div>
 <div class="step-copy"><span>${num(i + 1)} / ${num(p.steps.length)}</span><h3>${t.title}</h3>
 <p>${t.text}</p>
 <button class="enhances action focus" aria-pressed="false">${icon('add')} <span>Inspect detail</span></button>
 </div></article>`
}
function story(p) {
  return `<section class="story edge pad" id="story">
  <div class="eyeline"><span>Workflow</span>${link('#try', 'Try an example', 'down')}</div>
  <h2>${pair(p.story)}</h2>
  <div class="sequence" data-switch>
  <div class="step-tabs enhances" role="group" aria-label="Workflow steps">${p.steps.map((t, i) => `<button data-pick="${i}" aria-pressed="${!i}">${p.category === 'commerce' ? `<img src="/screens/${t.image}-thumb.webp" alt="" loading="lazy" width="180" height="120">` : ''}<span>${num(i + 1)}</span> ${t.title}</button>`).join('')}</div>
  <div aria-live="polite">${p.steps.map((t, i) => step(p, t, i)).join('')}</div>
  </div>
 </section>`
}
function lab(p) {
  return `<section class="lab edge pad" id="try"><div class="section-text">
  <div class="eyeline"><span>Interactive example</span></div>
  <h2>${pair(p.insight)}</h2><p>${p.detail}</p></div>
  <div class="demo" data-experiment="${p.layout}">${experiment(p.layout)}
  <noscript>Enable JavaScript to try this example.</noscript></div>
 </section>
 <section class="tech edge"><h2>How it’s built</h2><p>${p.architecture}</p><p>${p.limits}</p></section>`
}
function next(p) {
  const item = projects[(projects.indexOf(p) + 1) % projects.length]
  return `<section class="next-up edge">
 ${image(item.layout)}
 <div class="eyeline"><span>Next project</span>${link('/work/', 'All work', 'index')}</div>
 <h2><a href="${item.path}">${pair(item.title)}${icon('go')}</a></h2>
 </section>`
}
export function project(p) {
  return {
    title: p.title + ' · ' + p.discipline,
    path: p.path,
    description: p.summary,
    variant: 'case ' + p.layout,
    css: ['project', 'products'],
    script: 'project',
    body: intro(p) + overview(p) + story(p) + lab(p) + next(p) + viewer,
  }
}
