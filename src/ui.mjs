import { studio as s } from './en.mjs'
import { projects } from './catalogue.mjs'
const paths = {
  next: 'M3 12h18m-8-8 8 8-8 8',
  prev: 'M21 12H3m8-8-8 8 8 8',
  go: 'M5 19 19 5M5 5h14v14',
  down: 'M12 3v18m-8-8 8 8 8-8',
  top: 'M12 21V3m-8 8 8-8 8 8',
  add: 'M4 12h16M12 4v16',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M1 8h22M1 16h22',
  expand: 'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
  check: 'M3 12l6 6L21 5',
  index: 'M3 6h18M3 12h18M3 18h18',
  copy: 'M8 8h13v13H8zM4 15H3V3h12v1',
}
export const icon = (n) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="${paths[n]}"/></svg>`
export const num = (n) => String(n).padStart(2, '0')
export const link = (url, text, glyph = 'go', cls = 'action') =>
  `<a class="${cls}" href="${url}">${text}${icon(glyph)}</a>`
export const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
export const brand = `<a href="/" class="brand" aria-label="${s.name} home"><img src="/icon.svg" width="45" height="36" alt="">${s.wordmark}</a>`
const artWidths = {
  inspection: 1586,
  valve: 1672,
  receipt: 1122,
  dispatch: 1122,
  documents: 941,
  interiors: 941,
  enquiry: 941,
}
export const image = (name, alt = '', cls = '', lazy = true, sizes = '100vw') =>
  `<img class="${cls}" src="/art/${name}.webp" srcset="/art/${name}-sm.webp ${name === 'inspection' ? 900 : 800}w, /art/${name}.webp ${artWidths[name]}w" sizes="${sizes}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`
export const shot = (t, size = '60vw', priority = false) =>
  `<img src="/screens/${t.image}-sm.webp" srcset="/screens/${t.image}-sm.webp 800w, /screens/${t.image}.webp 1872w" width="1872" height="1248" sizes="(max-width:760px) 100vw, ${size}" alt="${esc(t.alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`
export const frame = (t, size, priority = false) =>
  `<a href="/screens/${t.image}.webp" class="frame" data-caption="${esc(t.title)}" aria-label="Enlarge ${esc(t.alt)}">${shot(t, size, priority)}<span>${icon('expand')}</span></a>`
export const viewer = `<dialog id="viewer" aria-label="Application screenshots">
 <div class="tools"><strong aria-live="polite"></strong><button data-zoom aria-pressed="false">Zoom ${icon('add')}</button>
 <button data-step="-1" aria-label="Previous screenshot">${icon('prev')}</button><button data-step="1" aria-label="Next screenshot">${icon('next')}</button>
 <button data-close aria-label="Close viewer" autofocus>${icon('close')}</button></div>
 <div class="viewport" tabindex="0" role="region" aria-label="Screenshot"><img alt="" width="1872" height="1248"></div></dialog>`
const nav = `<a href="/work/">${s.nav[0]}<sup>${num(projects.length)}</sup></a><a href="/#expertise">${s.nav[1]}</a><a href="/#studio">${s.nav[2]}</a>`
const header = `<a class="skip" href="#main">Skip to content</a>
<header class="mast edge">${brand}
 <button class="menu" aria-controls="primary" aria-label="Menu" aria-expanded="false">${icon('menu')}${icon('close')}</button>
 <nav id="primary" aria-label="Main">${nav}</nav>
 ${link('/contact/', s.nav[3], 'go', 'button')}
</header>`
function footer(short) {
  return `<footer class="edge">${
    short
      ? ''
      : `<div class="ask">
 <h2>Have a process<br>in <em>mind?</em></h2>${link('/contact/', s.nav[3], 'go', 'button large')}</div>`
  }
 <div class="endnav">${brand}<nav aria-label="Footer">${nav}<a href="/contact/">Contact</a></nav>${link('#top', 'Back to top', 'top')}</div></footer>`
}
export const pair = (title) => {
  const split = title.lastIndexOf(' ')
  return split < 0 ? title : title.slice(0, split) + ' <em>' + title.slice(split + 1) + '</em>'
}
export function page({ path, title, description, body, variant, css = [], script = '', error = false }) {
  const address = s.origin ? s.origin + path : ''
  return `<!doctype html><html lang="${s.locale}"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${esc(title)} — ${s.name}</title><meta name="description" content="${esc(description)}">
 ${
   error
     ? '<meta name="robots" content="noindex">'
     : `<meta property="og:type" content="website"><meta property="og:site_name" content="${s.name}">
 <meta property="og:title" content="${esc(title)} — ${s.name}"><meta property="og:description" content="${esc(description)}">
 <meta property="og:image" content="${s.origin || ''}${path}share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
 <meta property="og:image:alt" content="${esc(title)} by ${s.name}">
 <meta name="twitter:card" content="summary_large_image">
 ${address ? `<link rel="canonical" href="${address}"><meta property="og:url" content="${address}">` : ''}`
 }
 <link rel="icon" href="/icon.svg" type="image/svg+xml">
 <link rel="preload" href="/sans.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="preload" href="/italic.woff2" as="font" type="font/woff2" crossorigin>
 ${['site', ...css].map((x) => `<link rel="stylesheet" href="/${x}.css">`).join('')}
 <script type="module" src="/interactions.mjs"></script>${script ? `<script type="module" src="/${script}.mjs"></script>` : ''}
 </head><body id="top" class="${variant}">${header}<main id="main" tabindex="-1">${body}</main>${footer(path === '/contact/')}</body></html>`
}
