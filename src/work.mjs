import { icon, demoLink, link, image, shot, num, pair } from './ui.mjs'

function plate(p, i, m) {
  return `<article class="plate" data-panel="${p.slug}" ${i ? 'hidden' : ''}>
 <div class="plate-heading"><h2>${pair(p.title)}</h2>${demoLink(p, m)}</div>
 <a class="presentation" href="${p.path}" aria-label="${m.explore} · ${p.title}">
 ${image(p.layout, '', 'surround', i !== 0)}
 <div class="capture">${shot(p.cover, '40vw', i === 0)}</div></a>
 <div class="caption"><p>${p.summary}</p>
 ${link(p.path, m.view, 'next', 'action case-link')}</div></article>`
}
function selection(p, i, m) {
  return `<div class="entry" data-category="${p.category}">
 <button aria-pressed="${i === 0}" data-pick="${p.slug}"><span>${num(i + 1)}</span>
 <span class="label">${p.title}<small>${p.label}</small></span></button>
 <a class="open" aria-label="${m.open} · ${p.title}" href="${p.path}">${icon('go')}</a></div>`
}
export function work({ base, m, projects }) {
  return {
    path: base + '/work/',
    title: m.workTitle,
    variant: 'work',
    css: ['work'],
    script: 'work',
    description: m.workIntro,
    body: `<section class="collection edge" data-switch>
 <div class="collection-top"><h1>${m.selected}<sup>${num(projects.length)}</sup></h1>
 <div class="filters enhances" role="group" aria-label="${m.filters}">${[
   ['all', m.all],
   ['operations', m.operations],
   ['commerce', m.commerce],
 ]
   .map(([value, title], i) => `<button data-filter="${value}" aria-pressed="${!i}">${title}</button>`)
   .join('')}</div>
 </div>
 <div class="exhibit">
 <div class="directory" role="group" aria-label="${m.preview}">${projects.map((p, i) => selection(p, i, m)).join('')}</div>
 <div class="plates" aria-live="polite">${projects.map((p, i) => plate(p, i, m)).join('')}</div>
 </div>
 <p class="note">${m.portfolioNote}</p>
 </section>`,
  }
}
