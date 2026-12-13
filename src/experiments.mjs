import { icon } from './ui.mjs'
function inspection() {
  return `<div class="readout"><strong>INS-0025</strong><span>Valve assemblies</span></div>
 <div class="numbers"><span>58 <small>accepted</small></span><span>2 <small>rejected</small></span></div>
 <div class="batch" aria-hidden="true">${'<i></i>'.repeat(60)}</div>
 <fieldset><legend>Mandatory corrective action</legend>
 <label><input type="checkbox" id="done"> Mark the work complete</label>
 <label><input type="checkbox" id="verified" disabled> Record a successful verification</label></fieldset>
 <div class="run"><button class="button" id="close-report">Close report ${icon('check')}</button>
 <button class="action" data-reset>Reset</button></div>
 <p role="status">The quality report is open.</p>`
}

const reset = '<button class="action" data-reset>Reset</button>'
const status = (text) => `<p role="status">${text}</p>`
const run = (id, action) =>
  `<div class="run"><button class="button" id="${id}">${action} ${icon('next')}</button>${reset}</div>`
function dispatch() {
  return `<div class="readout"><strong>Technician 01</strong>90-minute service call</div>
 <div class="diary" aria-hidden="true"><div class="hours">${['08', '09', '10', '11', '12', '13', '14'].map((h) => `<span>${h}</span>`).join('')}</div><i></i><i></i></div>
 <p>Already booked from 09:00 to 10:30.</p>
 <div class="slider"><label for="time">New start time</label><strong id="interval">10:00 – 11:30</strong></div>
 <input type="range" min="480" max="750" step="30" value="600" id="time">
 <label><input id="cancelled" type="checkbox"> Cancel the earlier booking</label>
 ${run('book', 'Book visit')}${status('Overlap of 30 minutes. Move the new start time to find a free slot.')}`
}
function receipt() {
  return `<div class="readout"><strong>Modena</strong>Hydraulic hoses</div>
 <div class="numbers"><span><b id="physical">12</b> <small>on hand</small></span><span><b id="available">8</b> <small>available</small></span></div>
 <div class="stock" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
 <div class="slider"><label for="reserved">Reserve for a sale</label><strong id="units">4 units</strong></div>
 <input type="range" min="1" max="12" value="4" id="reserved">
 ${run('send', 'Dispatch order')}${status('Reserving stock changes what sales can promise. The hoses are still on the shelf.')}`
}
function documents() {
  return `<div class="readout"><strong>Invoice review</strong><span>Example 04</span></div>
 <div class="invoice"><span>Subtotal <b>€900</b></span><span>Tax <b>€198</b></span><span>Total <b>€1,098</b></span></div>
 <label for="input-type">Source
 <select id="input-type"><option>Scanned page</option><option>PDF with selectable text</option></select></label>
 <label for="total">Total in euros <input id="total" type="number" step="0.01" inputmode="decimal" placeholder="Enter the total"></label>
 <label><input id="duplicate" type="checkbox"> Repeat a supplier invoice number</label>
 ${run('approve', 'Approve invoice')}${status('Read the total from the scan or switch the source to a text PDF.')}`
}
function enquiry() {
  return `<div class="readout"><strong>Marmalade Siesta</strong><span>Price on enquiry</span></div>
 <div class="sample"><img src="/focus/enquiry-1.webp" width="180" height="219" loading="lazy" alt="The Marmalade Siesta ceramic cat listing"><div><h3>For the maker</h3><p>Try adding two pieces with different notes.</p></div></div>
 <label for="instruction">Note for this piece</label>
 <input type="text" maxlength="90" id="instruction" value="Gift wrap separately">
 <ul id="basket" aria-label="Selection"></ul>
 ${run('add', 'Add a piece')}${status('Your sample selection is empty. Nothing is sent.')}`
}
function interiors() {
  return `<div class="readout"><strong>Modulo Sofa</strong><span>Natural · €2,490</span></div>
 <div class="sample"><img loading="lazy" src="/focus/interiors-0.webp" width="255" height="161" alt="Natural linen sofa in the selection"><div><h3>Delivery</h3><p>Standard delivery is free on this order.</p></div></div>
 <fieldset><legend>Delivery service</legend>
 <label><input name="shipping" value="0" type="radio" checked> Standard</label>
 <label><input name="shipping" value="8900" type="radio"> Express (+€89)</label></fieldset>
 <label><input type="checkbox" id="coupon"> Apply 10% off the sofa</label>
 <div class="run"><strong id="price">€2,490.00</strong>${reset}</div>
 ${status('€2,490.00 plus free delivery. This example stops before checkout.')}`
}
const experiments = { inspection, dispatch, receipt, documents, enquiry, interiors }
export function experiment(name) {
  return experiments[name]()
}
