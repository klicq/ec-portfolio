import { projects } from './catalogue.mjs'
import { studio } from './en.mjs'
import { icon, link, image, shot, num, pair } from './ui.mjs'

function plate(p, i) {
  return `<article class="plate" data-panel="${p.slug}" ${i ? 'hidden' : ''}>
 <a class="presentation" href="${p.path}" aria-label="Explore ${p.title}">
 ${image(p.layout, '', 'surround', i !== 0)}
 <div class="capture">${shot(p.cover, '40vw', i === 0)}</div></a>
 <div class="caption"><div><h2>${pair(p.title)}</h2><p>${p.summary}</p></div>
 ${link(p.path, 'View project', 'go', 'button')}</div></article>`
}
function selection(p, i) {
  return `<div class="entry" data-category="${p.category}">
 <button aria-pressed="${i === 0}" data-pick="${p.slug}"><span>${num(i + 1)}</span>
 <span class="label">${p.title}<small>${p.discipline}</small></span></button>
 <a class="open" aria-label="Open ${p.title}" href="${p.path}">${icon('go')}</a></div>`
}
export function work() {
  return {
    path: '/work/',
    title: 'Selected software projects',
    variant: 'work',
    css: ['work'],
    script: 'work',
    description:
      'Explore six independent software projects, from manufacturing and field service to procurement, document approvals and custom commerce.',
    body: `<section class="collection edge" data-switch>
 <div class="collection-top"><h1>Selected <em>work</em><sup>${num(projects.length)}</sup></h1>
 <div class="filters enhances" role="group" aria-label="Filter projects">${[
   ['all', 'All'],
   ['operations', 'Operations'],
   ['commerce', 'Commerce'],
 ]
   .map(([value, title], i) => `<button data-filter="${value}" aria-pressed="${!i}">${title}</button>`)
   .join('')}</div>
 </div>
 <div class="exhibit">
 <div class="directory" role="group" aria-label="Preview a project">${projects.map(selection).join('')}</div>
 <div class="plates" aria-live="polite">${projects.map(plate).join('')}</div>
 </div>
 <p class="note">${studio.disclosure}</p>
 </section>`,
  }
}
