import { studio as s } from './en.mjs'
import { icon, link, esc, image, messages } from './ui.mjs'
import { topics } from './topics.mjs'

export function contact(ctx) {
  const { base, m } = ctx
  const f = m.form
  return {
    path: base + '/contact/',
    title: m.start,
    description: m.contactMeta,
    variant: 'contact',
    css: ['contact'],
    script: 'contact',
    body: `<section class="brief edge"><div class="invitation">
 <h1>${m.contactTitle}</h1>
 <p>${m.contactIntro}</p>
 </div>
 <form class="stationery" action="/api/enquiry" method="post" hidden>
 <div class="draft">
 <label for="name"><span>01</span> ${f.name}</label>
 <input id="name" name="name" autocomplete="name" required maxlength="100">
 <label for="company"><span>02</span> ${f.company}</label>
 <input id="company" name="company" autocomplete="organization" maxlength="120">
 <label for="subject"><span>03</span> ${m.subject}</label>
 <select id="subject" name="topic">${topics(ctx).map(([id, name, layout]) =>
    `<option value="${id}" data-layout="${layout}">${esc(name)}</option>`).join('')}</select>
 <label for="message"><span>04</span> ${f.message}</label>
 <textarea id="message" name="message" rows="4" maxlength="2000" required placeholder="${esc(f.hint)}"></textarea>
 <label for="method"><span>05</span> ${f.method}</label>
 <select id="method" name="method">
 <option value="email">${f.email}</option><option value="phone">${f.phone}</option><option value="whatsapp">WhatsApp</option></select>
 <div id="by-email">
 <label for="email"><span>06</span> ${f.email}</label>
 <input id="email" name="email" type="email" autocomplete="email" maxlength="254" required>
 </div>
 <div id="by-phone" hidden>
 <label for="phone"><span>06</span> ${f.number}</label>
 <input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="32" disabled>
 </div>
 <div class="sr" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>
 </div>
 <div class="letter">
 <div class="desk">${image('inspection', '', '', false)}</div>
 <div class="paper">
 <h2>${m.brief}</h2>
 <p id="summary" tabindex="0">${m.custom}</p>
 <p class="note">${f.privacy}</p>
 <button type="submit" id="send-enquiry" class="button"><span>${f.send}</span>${icon('go')}</button>
 <div class="feedback" role="status" aria-live="polite"><span></span>
 <a href="mailto:${s.email}" hidden>${s.email}</a></div>
 <div class="exports">
 <button type="button" id="copy" class="action">${m.copy} ${icon('copy')}</button>
 <a class="action" id="download" download="extracompass-brief.txt" href="data:text/plain,">${m.download} ${icon('down')}</a>
 </div><span id="copy-status" role="status"></span>
 </div>
 </div></form>
 <div class="addresses">
 ${[[m.commercial, s.email], [m.general, s.general], [m.team, s.team]]
    .map(([label, email]) => `<a href="mailto:${email}"><span>${label}</span> <strong>${email}</strong></a>`)
    .join('')}
 </div>
 </section>${messages({ ...f, copied: m.copied, selected: m.selectedCopy })}`,
  }
}

export function missing({ base, m }) {
  return {
    variant: 'missing',
    path: base + '/404/',
    title: m.missing,
    description: m.missingText,
    error: true,
    css: ['contact'],
    body: `<section class="lost edge">${image('documents', '', '', false)}<p>${m.error}</p><h1>${m.missingHeadline}</h1>
 <p>${m.missingText}</p>${link(base + '/work/', m.exploreWork, 'next', 'button')}</section>`,
  }
}
