import { icon, messages, esc } from './ui.mjs'
const status = (text) => `<p role="status">${text}</p>`
function inspection({ t, reset }) {
  return `<div class="readout"><strong>INS-0025</strong><span>${t.item}</span></div>
 <div class="numbers"><span>58 <small>${t.accepted}</small></span><span>2 <small>${t.rejected}</small></span></div>
 <div class="batch" aria-hidden="true">${'<i></i>'.repeat(60)}</div>
 <fieldset><legend>${t.action}</legend>
 <label><input type="checkbox" id="done"> ${t.done}</label>
 <label><input type="checkbox" id="verified" disabled> ${t.verified}</label></fieldset>
 <div class="run"><button class="button" id="close-report">${t.close} ${icon('check')}</button>${reset}</div>
 ${status(t.open)}`
}
function dispatch({ t, run }) {
  return `<div class="readout"><strong>${t.person}</strong>${t.task}</div>
 <div class="diary" aria-hidden="true"><div class="hours">${['08', '09', '10', '11', '12', '13', '14'].map((h) => `<span>${h}</span>`).join('')}</div><i></i><i></i></div>
 <p>${t.existing}</p>
 <div class="slider"><label for="time">${t.time}</label><strong id="interval">10:00 – 11:30</strong></div>
 <input type="range" min="480" max="750" step="30" value="600" id="time">
 <label><input id="cancelled" type="checkbox"> ${t.cancel}</label>
 ${run('book', t.book)}${status(t.overlap.replace('{n}', 30))}`
}
function receipt({ t, run, code }) {
  const initialCount = '4' + (['ja', 'zh'].includes(code) ? '' : ' ') + t.units
  return `<div class="readout"><strong>Modena</strong>${t.item}</div>
 <div class="numbers"><span><b id="physical">12</b> <small>${t.physical}</small></span><span><b id="available">8</b> <small>${t.available}</small></span></div>
 <div class="stock" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
 <div class="slider"><label for="reserved">${t.reserve}</label><strong id="units">${initialCount}</strong></div>
 <input type="range" min="1" max="12" value="4" id="reserved">
 ${run('send', t.send)}${status(t.reserved.replace('{n}', 4).replace('{qty}', initialCount))}`
}
function documents({ t, money, run }) {
  return `<div class="readout"><strong>${t.invoice}</strong><span>${t.example}</span></div>
 <div class="invoice"><span>${t.subtotal} <b>${money(900)}</b></span><span>${t.tax} <b>${money(198)}</b></span><span>${t.total} <b>${money(1098)}</b></span></div>
 <label for="input-type">${t.source}
 <select id="input-type"><option>${t.scan}</option><option>${t.pdf}</option></select></label>
 <label for="total">${t.euros} <input id="total" type="number" step="0.01" inputmode="decimal" placeholder="${esc(t.enter)}"></label>
 <label><input id="duplicate" type="checkbox"> ${t.duplicate}</label>
 ${run('approve', t.approve)}${status(t.prompt)}`
}
function enquiry({ t, run }) {
  return `<div class="readout"><strong>Marmalade Siesta</strong><span>${t.quote}</span></div>
 <div class="sample"><img src="/focus/enquiry-1.webp" width="180" height="219" loading="lazy" alt="${esc(t.alt)}"><div><h3>${t.maker}</h3><p>${t.hint}</p></div></div>
 <label for="instruction">${t.note}</label>
 <input type="text" maxlength="90" id="instruction" value="${esc(t.wrap)}">
 <ul id="basket" aria-label="${t.basket}"></ul>
 ${run('add', t.add)}${status(t.empty)}`
}
function interiors({ t, reset, money }) {
  const price = money(2490, 2)
  return `<div class="readout"><strong>Modulo Sofa</strong><span>${t.finish} · ${money(2490)}</span></div>
 <div class="sample"><img loading="lazy" src="/focus/interiors-0.webp" width="255" height="161" alt="${esc(t.alt)}"><div><h3>${t.delivery}</h3><p>${t.free}</p></div></div>
 <fieldset><legend>${t.service}</legend>
 <label><input name="shipping" value="0" type="radio" checked> ${t.standard}</label>
 <label><input name="shipping" value="8900" type="radio"> ${t.express} (+${money(89)})</label></fieldset>
 <label><input type="checkbox" id="coupon"> ${t.coupon}</label>
 <div class="run"><strong id="price">${price}</strong>${reset}</div>
 ${status(t.initial.replace('{price}', price))}`
}
const experiments = { inspection, dispatch, receipt, documents, enquiry, interiors }
export function experiment(name, { code, m }) {
  const t = m[name === 'receipt' ? 'stock' : name]
  const reset = `<button class="action" data-reset>${m.reset}</button>`
  const run = (id, label) =>
    `<div class="run"><button class="button" id="${id}">${label} ${icon('next')}</button>${reset}</div>`
  const money = (n, digits = 0) =>
    new Intl.NumberFormat(code, {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(n)
  return experiments[name]({ code, t, reset, run, money }) + messages({ ...t, focus: m.detail, full: m.full })
}
