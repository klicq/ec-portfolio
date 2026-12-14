import { icon, link, demoLink, esc, image, shot, frame, viewer, num } from './ui.mjs'

function feature(p, m) {
  const { layout, title, cover, lenses } = p
  const screen = shot(cover, '(max-aspect-ratio: 1/1) 70vw, 78vh', true)
  return `<div class="feature ${layout}">
   <picture class="setting">
    ${layout === 'inspection' ? '<source media="(max-width: 600px) and (orientation: portrait)" srcset="/art/inspection-portrait.webp">' : ''}
    ${image(layout, '', '', false, '(max-aspect-ratio: 1/1) 142vw, 100vw')}
   </picture>
   <div class="machine">
    ${demoLink(p, m, screen) || `<a class="main-screen" href="${p.path}" aria-label="${m.open} · ${p.brand} · ${title}">${screen}</a>`}
    ${lenses
      .map(
        (
          t,
          k,
        ) => `<button type="button" class="lens lens-${k}" aria-label="${m.inspect} · ${esc(t.title)}" data-lens="${k}" aria-haspopup="dialog">
     <img width="${t.box[2]}" height="${t.box[3]}" src="/focus/${layout}-${k}.webp" alt=""><span>${icon('add')}</span></button>
     <template class="detail"><img width="${t.box[2]}" height="${t.box[3]}" src="/focus/${layout}-${k}.webp" alt="${esc(t.title)}">
     <div><h2 id="detail-name">${t.title}</h2><p>${t.text}</p>${link(p.path, m.explore + ' · ' + title)}</div></template>`,
      )
      .join('')}
   </div>
   <div class="credit edge"><a href="${p.path}"><span>${title}</span>${p.label}</a>
    ${demoLink(p, m) || link(p.path, m.view, 'go', 'project-link')}</div>
  </div>`
}

function theatre({ projects, m }) {
  return `<div class="theatre" role="region" aria-label="${m.featured}" aria-roledescription="${m.carousel}">
   <div class="station">${feature(projects[0], m)}</div>
   <div class="opening"><h1>${m.hero}<span>.</span></h1><p>${m.pitch}</p></div>
   <div class="reel enhances">
    <button class="circle" aria-label="${m.prevProject}" data-turn="-1">${icon('prev')}</button>
    <span class="position" aria-hidden="true"><b>01</b><i></i>${num(projects.length)}</span>
    <button class="circle" aria-label="${m.nextProject}" data-turn="1">${icon('next')}</button>
   </div>
   <span class="sr" role="status"></span>
   ${projects
     .slice(1)
     .map((p) => `<template class="slide">${feature(p, m)}</template>`)
     .join('')}
  </div>
  <dialog id="detail" aria-labelledby="detail-name"><button class="circle" data-close autofocus aria-label="${m.closeDetail}">${icon('close')}</button><div class="detail-body"></div></dialog>`
}
function delivery({ projects, m }) {
  const p = projects.find((x) => x.layout === 'receipt')
  const phases = [
    [0, m.purchase, m.ordered, m.orderText],
    [2, m.receipt, m.received, m.receiptText],
    [3, m.ledger, m.due, m.ledgerText],
  ]
  return `<section class="delivery edge pad" id="example">
  <div class="eyeline"><span>${m.inside}</span>${link(p.path, p.title)}</div>
  <h2>${m.delivery}</h2>
  <div class="receipt-stage" data-switch>
  <div class="choices enhances" role="group" aria-label="${m.phases}">${phases.map(([, label], i) => `<button data-pick="${i}" aria-pressed="${i === 1}">${label}</button>`).join('')}</div>
  ${phases
    .map(
      (
        [idx, , heading, desc],
        i,
      ) => `<article class="moment" data-panel="${i}" ${i === 1 ? 'data-initial' : ''}>
  <div class="moment-copy"><h3>${heading}</h3><div class="lots" aria-hidden="true">${Array.from({ length: 36 }, (_, j) => `<i class="${i && j < 12 ? 'in' : ''}"></i>`).join('')}</div><p>${desc}</p></div>
  ${frame(m, p.steps[idx])}</article>`,
    )
    .join('')}
  </div><p class="note">${m.disclosure}</p>
 </section>`
}
function expertise({ projects, m, base, areas }) {
  return `<section class="expertise edge pad" id="expertise">
  <div class="expert-title"><h2>${m.expertTitle}</h2><p>${m.expertText}</p>${link(base + '/work/', m.viewAll, 'go', 'button')}</div>
  <div class="areas">${areas
    .map(([name, description, layout]) => {
      const p = projects.find((x) => x.layout === layout)
      return `<a class="area" href="${p.path}"><div class="swatch">${image(layout, '', '', true, '14vw')}</div><div><h3>${name}</h3><p>${description}</p></div>${icon('go')}</a>`
    })
    .join('')}</div></section>`
}
function introduction({ base, m }, heading) {
  return `<section id="studio" class="studio pad edge">
  ${image('dispatch', '', '', heading !== 'h1')}
  <div><${heading}>${m.studioTitle}</${heading}><p>${m.studioIntro}</p>
  <p>${m.process}</p>
  ${link(base + '/contact/', m.tell)}</div>
 </section>`
}
export function studioPage(ctx) {
  return {
    path: ctx.base + '/studio/',
    title: ctx.m.studio + ' · ' + ctx.m.title,
    description: ctx.m.studioIntro,
    variant: 'about',
    css: ['home'],
    body: introduction(ctx, 'h1') + expertise(ctx),
  }
}
export function home(ctx) {
  const { base, m } = ctx
  return {
    path: base + '/',
    title: m.title,
    description: m.pitch,
    variant: 'home',
    css: ['home'],
    script: 'home',
    body: theatre(ctx) + delivery(ctx) + expertise(ctx) + introduction(ctx, 'h2') + viewer(m),
  }
}
