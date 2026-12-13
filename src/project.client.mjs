for (const button of document.querySelectorAll('.focus')) {
  button.onclick = () => {
    const active = button.getAttribute('aria-pressed') !== 'true'
    button.setAttribute('aria-pressed', String(active))
    button.querySelector('span').textContent = active ? 'Show full screen' : 'Inspect detail'
    const step = button.closest('.step')
    step.classList.toggle('focused', active)
    if (active) step.querySelector('img').sizes = '100vw'
  }
}
const root = document.querySelector('.demo')
const get = (s) => root.querySelector(s)
const status = get('[role=status]')
const reset = get('[data-reset]')
function inspection() {
  const done = get('#done'),
    verified = get('#verified'),
    close = get('#close-report')
  const render = (closed) => {
    if (!done.checked) verified.checked = false
    verified.disabled = closed || !done.checked
    close.disabled = done.disabled = closed
    close.firstChild.textContent = closed ? 'Report closed ' : 'Close report '
    status.textContent = closed
      ? 'Closed. The mandatory action has been verified.'
      : verified.checked
        ? 'Verified. The report can now be closed.'
        : done.checked
          ? 'The work is complete. Record the verification result to continue.'
          : 'The quality report is open.'
  }
  done.onchange = verified.onchange = () => render(false)
  close.onclick = () => {
    if (verified.checked) {
      render(true)
      reset.focus({ preventScroll: true })
    } else
      status.textContent = done.checked
        ? 'Still open. Verification is required before closure.'
        : 'Still open. Complete the corrective action and verify the result first.'
  }
  reset.onclick = () => {
    done.checked = false
    render(false)
  }
}

function dispatch() {
  const time = get('#time'),
    cancel = get('#cancelled'),
    book = get('#book')
  const clock = (m) => [Math.floor(m / 60), m % 60].map((x) => String(x).padStart(2, '0')).join(':')
  function render(confirm = false) {
    const start = Number(time.value),
      end = start + 90
    const overlap = cancel.checked ? 0 : Math.max(0, Math.min(end, 630) - Math.max(start, 540))
    const interval = clock(start) + ' – ' + clock(end)
    get('#interval').textContent = interval
    time.setAttribute('aria-valuetext', clock(start))
    get('.diary').style.setProperty('--offset', ((start - 480) / 360) * 100 + '%')
    get('.diary').classList.toggle('cancelled', cancel.checked)
    get('.diary').classList.toggle('blocked', overlap > 0)
    const booked = confirm && !overlap
    time.disabled = book.disabled = cancel.disabled = booked
    status.textContent = overlap
      ? (confirm ? 'Booking blocked. ' : '') +
        `The visits overlap by ${overlap} minutes. Try 10:30 or later.`
      : booked
        ? 'Example visit booked for ' + interval + '.'
        : 'This slot is free for the full 90 minutes.'
    if (booked) reset.focus({ preventScroll: true })
  }
  time.oninput = cancel.onchange = () => render()
  book.onclick = () => render(true)
  reset.onclick = () => {
    time.value = 600
    cancel.checked = false
    render()
  }
  render()
}
function receipt() {
  const input = get('#reserved'),
    send = get('#send')
  function render(shipped = false) {
    const qty = Number(input.value)
    get('#physical').textContent = shipped ? 12 - qty : 12
    get('#available').textContent = 12 - qty
    get('#units').textContent = qty + (qty === 1 ? ' unit' : ' units')
    root
      .querySelectorAll('.stock i')
      .forEach((el, i) => (el.className = i < qty ? (shipped ? 'away' : 'held') : ''))
    input.disabled = send.disabled = shipped
    status.textContent = shipped
      ? `Dispatched ${qty}. The reservation has cleared. Physical stock and available stock now match.`
      : `${qty} reserved. All 12 hoses are still on the shelf.`
    if (shipped) reset.focus({ preventScroll: true })
  }
  input.oninput = () => render()
  send.onclick = () => render(true)
  reset.onclick = () => {
    input.value = 4
    render()
  }
  render()
}
function documents() {
  const type = get('#input-type'),
    total = get('#total'),
    duplicate = get('#duplicate'),
    approve = get('#approve')
  function render(confirm = false) {
    const problem = !total.value
      ? 'Enter the invoice total.'
      : Number(total.value) !== 1098
        ? 'The total must match the subtotal plus tax.'
        : duplicate.checked
          ? 'This supplier invoice number is already on file.'
          : ''
    const accepted = confirm && !problem
    total.disabled = approve.disabled = duplicate.disabled = type.disabled = accepted
    status.textContent = problem
      ? (confirm ? 'Approval blocked. ' : '') + problem
      : accepted
        ? 'Example approved. The total matches and the invoice number is unique.'
        : 'Checks passed. Ready for approval.'
    if (accepted) reset.focus({ preventScroll: true })
  }
  type.onchange = () => {
    total.value = type.selectedIndex ? '1098' : ''
    render()
  }
  total.oninput = duplicate.onchange = () => render()
  approve.onclick = () => render(true)
  reset.onclick = () => {
    type.selectedIndex = 0
    duplicate.checked = false
    type.onchange()
  }
}
function enquiry() {
  const field = get('#instruction'),
    basket = get('#basket'),
    lines = new Map()
  get('#add').onclick = () => {
    const value = field.value.trim()
    lines.set(value, (lines.get(value) || 0) + 1)
    basket.replaceChildren(
      ...[...lines].map(([note, qty]) => {
        const el = document.createElement('li')
        el.textContent = qty + ' × Marmalade Siesta · ' + (note || 'No note')
        return el
      }),
    )
    const count = Array.from(lines.values()).reduce((sum, n) => sum + n, 0)
    status.textContent = `${count} ${count === 1 ? 'piece' : 'pieces'} on ${lines.size} ${lines.size === 1 ? 'line' : 'lines'}. Identical notes share a line. Price to be confirmed by the maker.`
    field.value = ''
  }
  reset.onclick = () => {
    lines.clear()
    basket.replaceChildren()
    field.value = field.defaultValue
    status.textContent = 'Selection cleared. Nothing is sent.'
  }
}
function interiors() {
  const coupon = get('#coupon'),
    price = get('#price')
  const money = (cents) =>
    new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(cents / 100)
  function render() {
    const shipping = Number(get('[name=shipping]:checked').value)
    const subtotal = coupon.checked ? 224100 : 249000
    price.textContent = money(subtotal + shipping)
    status.textContent =
      money(subtotal) +
      ' plus ' +
      (shipping ? money(shipping) + ' express delivery.' : 'free standard delivery.') +
      ' Example total ' +
      price.textContent +
      '.'
  }
  root.onchange = render
  reset.onclick = () => {
    coupon.checked = false
    get('[name=shipping]').checked = true
    render()
  }
}
const examples = { inspection, dispatch, receipt, documents, enquiry, interiors }
examples[root.dataset.experiment]()
