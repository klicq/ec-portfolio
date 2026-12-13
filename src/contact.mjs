import { studio as s } from './en.mjs'
import { icon, link, esc, image } from './ui.mjs'
export function contact() {
  return {
    path: '/contact/',
    title: 'Start a project',
    description:
      'Prepare a software project brief for ExtraCompass. Describe the process, people and outcome you have in mind.',
    variant: 'contact',
    css: ['contact'],
    script: 'contact',
    body: `<section class="brief edge"><div class="invitation">
 <h1>Start a <em>project.</em></h1>
 <p>Tell us where the work slows down. A few sentences about a real task are enough to start a conversation.</p>
 ${s.email ? link('mailto:' + s.email, esc(s.email)) : ''}
 </div>
 <div class="stationery">
 <div class="draft">
 <label for="subject"><span>01</span> What are you working on?</label>
 <select id="subject"><option data-layout="inspection">Custom software</option>${s.areas.map(([name, , layout]) => `<option data-layout="${layout}">${esc(name)}</option>`).join('')}<option data-layout="documents">Automation &amp; integrations</option></select>
 <label for="process"><span>02</span> How does it work today?</label>
 <textarea id="process" rows="3" maxlength="500" placeholder="Our planners use a shared spreadsheet to assign site visits."></textarea>
 <label for="outcome"><span>03</span> What should change?</label>
 <textarea id="outcome" rows="3" maxlength="500" placeholder="We’d like to catch double bookings before the technician leaves."></textarea>
 <p class="note">Please leave out personal and confidential details.</p>
 </div>
 <div class="letter">
 <div class="desk">${image('inspection', '', '', false)}</div>
 <div class="paper">
 <h2>Your <em>brief</em></h2>
 <p id="summary" tabindex="0">Custom software</p>
 <div class="exports enhances">
 ${s.email ? link('mailto:' + s.email, 'Open email draft', 'go', 'button email') : ''}
 <button id="copy" class="${s.email ? 'action' : 'button'}">Copy brief ${icon('copy')}</button>
 <a class="action" id="download" download="extracompass-brief.txt" href="data:text/plain,Custom%20software">Download .txt ${icon('down')}</a></div>
 <p class="feedback" role="status"></p>
 <p>${s.email ? 'Open a draft in your email app. Review the brief and send it there.' : 'If you received a proposal from ExtraCompass, reply with the copied text or attach the downloaded brief.'}</p>
 <p class="note">The brief stays in this tab. This page doesn’t submit or save your answers.</p>
 <noscript>Enable JavaScript to assemble and download your brief.</noscript>
 </div>
 </div></div></section>`,
  }
}
export function missing() {
  return {
    variant: 'missing',
    path: '/404/',
    title: 'Page not found',
    description: 'This page could not be found.',
    error: true,
    css: ['contact'],
    body: `<section class="lost edge">${image('documents', '', '', false)}<p>Error 404</p><h1>Page not <em>found.</em></h1>
 <p>This address doesn’t match a page on our site.</p>${link('/work/', 'Explore our work', 'next', 'button')}</section>`,
  }
}
