import { projects } from './catalogue.mjs'
import { studio as s } from './en.mjs'
import { icon, link, esc, image, shot, frame, viewer, num } from './ui.mjs'

function feature(p) {
  const { layout, title, cover, lenses } = p
  return `<div class="feature ${layout}">
   <picture class="setting">
    ${layout === 'inspection' ? '<source media="(max-width: 600px) and (orientation: portrait)" srcset="/art/inspection-portrait.webp">' : ''}
    ${image(layout, '', '', false, '(max-aspect-ratio: 1/1) 142vw, 100vw')}
   </picture>
   <div class="machine">
    <a class="main-screen" href="${p.path}" aria-label="Open ${title}">${shot(cover, '(max-aspect-ratio: 1/1) 70vw, 78vh', true)}</a>
    ${lenses
      .map(
        (
          t,
          k,
        ) => `<button type="button" class="lens lens-${k}" aria-label="Inspect ${esc(t.title)}" data-lens="${k}" aria-haspopup="dialog">
     <img width="${t.box[2]}" height="${t.box[3]}" src="/focus/${layout}-${k}.webp" alt=""><span>${icon('add')}</span></button>
     <template class="detail"><img width="${t.box[2]}" height="${t.box[3]}" src="/focus/${layout}-${k}.webp" alt="${esc(t.title)}">
     <div><h2 id="detail-name">${t.title}</h2><p>${t.text}</p>${link(p.path, 'Explore ' + title)}</div></template>`,
      )
      .join('')}
   </div>
   <div class="credit edge"><a href="${p.path}"><span>${title}</span>${p.discipline}</a>
    ${link(p.path, 'View project', 'go', 'project-link')}</div>
  </div>`
}

function theatre() {
  return `<div class="theatre" role="region" aria-label="Featured software" aria-roledescription="carousel">
   <div class="station">${feature(projects[0])}</div>
   <div class="opening"><h1>Software <em>in motion</em><span>.</span></h1><p>${s.pitch}</p></div>
   <div class="reel enhances">
    <button class="circle" aria-label="Previous project" data-turn="-1">${icon('prev')}</button>
    <span class="position" aria-hidden="true"><b>01</b><i></i>${num(projects.length)}</span>
    <button class="circle" aria-label="Next project" data-turn="1">${icon('next')}</button>
   </div>
   <span class="sr" role="status"></span>
   ${projects
     .slice(1)
     .map((p) => `<template class="slide">${feature(p)}</template>`)
     .join('')}
  </div>
  <dialog id="detail" aria-labelledby="detail-name"><button class="circle" data-close autofocus aria-label="Close detail">${icon('close')}</button><div class="detail-body"></div></dialog>`
}
function delivery() {
  const p = projects.find((x) => x.layout === 'receipt')
  const phases = [
    [
      0,
      'Purchase order',
      '36 ordered',
      'A buyer orders 36 hydraulic hoses for Modena. The order gives the warehouse a delivery to expect, but sales can’t promise those units yet.',
    ],
    [
      2,
      'Goods receipt',
      '12 received',
      'Only 12 arrive. Receiving those units updates the original order and leaves the other 24 open for purchasing to follow up.',
    ],
    [
      3,
      'Movement log',
      '24 still due',
      'The warehouse gains 12 units. The movement entry links back to the purchase order so anyone investigating the balance can trace the difference.',
    ],
  ]
  return `<section class="delivery edge pad" id="example">
  <div class="eyeline"><span>Inside a workflow</span>${link(p.path, p.title)}</div>
  <h2>One delivery, <em>three records.</em></h2>
  <div class="receipt-stage" data-switch>
  <div class="choices enhances" role="group" aria-label="Receipt stages">${phases.map(([, label], i) => `<button data-pick="${i}" aria-pressed="${i === 1}">${label}</button>`).join('')}</div>
  ${phases
    .map(
      (
        [idx, , heading, desc],
        i,
      ) => `<article class="moment" data-panel="${i}" ${i === 1 ? 'data-initial' : ''}>
  <div class="moment-copy"><h3>${heading}</h3><div class="lots" aria-hidden="true">${Array.from({ length: 36 }, (_, j) => `<i class="${i && j < 12 ? 'in' : ''}"></i>`).join('')}</div><p>${desc}</p></div>
  ${frame(p.steps[idx])}</article>`,
    )
    .join('')}
  </div><p class="note">${s.disclosure}</p>
 </section>`
}
function expertise() {
  return `<section class="expertise edge pad" id="expertise">
  <div class="expert-title"><h2>Our <em>expertise</em></h2><p>We build around the rules your team works with. Each example shows one way we can connect people, decisions and systems.</p>${link('/work/', 'View all work', 'go', 'button')}</div>
  <div class="areas">${s.areas
    .map(([name, description, layout]) => {
      const p = projects.find((x) => x.layout === layout)
      return `<a class="area" href="${p.path}"><div class="swatch">${image(layout, '', '', true, '14vw')}</div><div><h3>${name}</h3><p>${description}</p></div>${icon('go')}</a>`
    })
    .join('')}</div></section>`
}
export function home() {
  return {
    path: '/',
    title: s.title,
    description: s.pitch,
    variant: 'home',
    css: ['home'],
    script: 'home',
    body: `${theatre()}${delivery()}${expertise()}
 <section id="studio" class="studio pad edge">
  ${image('dispatch')}
  <div><h2>The <em>studio</em></h2><p>ExtraCompass is an independent software design and engineering studio. We work internationally, with an initial focus on Italy, France and Portugal.</p>
  <p>We follow one real job through your business, from the first request to the last check. Then we build around the decisions your team makes and integrate the tools you already use.</p>
  ${link('/contact/', 'Tell us about your work')}</div>
 </section>${viewer}`,
  }
}
