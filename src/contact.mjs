import { studio as s } from './en.mjs'
import { icon, link, esc, image, messages } from './ui.mjs'
export function contact({ base, m, areas }) {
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
 ${s.email ? link('mailto:' + s.email, esc(s.email)) : ''}
 </div>
 <div class="stationery">
 <div class="draft">
 <label for="subject"><span>01</span> ${m.subject}</label>
 <select id="subject"><option data-layout="inspection">${m.custom}</option>${areas.map(([name, , layout]) => `<option data-layout="${layout}">${esc(name)}</option>`).join('')}<option data-layout="documents">${esc(m.automation)}</option></select>
 <label for="process"><span>02</span> ${m.today}</label>
 <textarea id="process" rows="3" maxlength="500" placeholder="${esc(m.todayExample)}"></textarea>
 <label for="outcome"><span>03</span> ${m.change}</label>
 <textarea id="outcome" rows="3" maxlength="500" placeholder="${esc(m.changeExample)}"></textarea>
 <p class="note">${m.sensitive}</p>
 </div>
 <div class="letter">
 <div class="desk">${image('inspection', '', '', false)}</div>
 <div class="paper">
 <h2>${m.brief}</h2>
 <p id="summary" tabindex="0">${m.custom}</p>
 <div class="exports enhances">
 ${s.email ? link('mailto:' + s.email, m.email, 'go', 'button email') : ''}
 <button id="copy" class="${s.email ? 'action' : 'button'}">${m.copy} ${icon('copy')}</button>
 <a class="action" id="download" download="extracompass-brief.txt" href="data:text/plain,${encodeURIComponent(m.custom)}">${m.download} ${icon('down')}</a></div>
 <p class="feedback" role="status"></p>
 <p>${s.email ? m.emailText : m.reply}</p>
 <p class="note">${m.privacy}</p>
 <noscript>${m.enableBrief}</noscript>
 </div>
 </div></div></section>${messages({ current: m.current, desired: m.desired, subject: m.enquirySubject, copied: m.copied, selected: m.selectedCopy })}`,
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
