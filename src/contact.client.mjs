const $ = (selector) => document.querySelector(selector)
const labels = JSON.parse($('#messages').textContent)
const form = $('.stationery')
const subject = $('#subject')
const method = $('#method')
const email = $('#email')
const phone = $('#phone')
const summary = $('#summary')
const download = $('#download')
const hero = $('.desk img')
const submit = $('#send-enquiry')
const statusText = $('.feedback span')
const fallback = $('.feedback a')
const copyStatus = $('#copy-status')
const contact = () => method.value === 'email' ? email : phone
const fields = ['name', 'company', 'topic', 'message', 'method', 'email', 'phone']
let pending = false
let sent = false

function values() {
  return Object.fromEntries(fields.map((key) => [key, form.elements.namedItem(key).value]))
}

function refresh() {
  const useEmail = contact() === email
  $('#by-email').hidden = email.disabled = !useEmail
  $('#by-phone').hidden = phone.disabled = useEmail
  email.required = useEmail
  phone.required = !useEmail
  const topic = subject.selectedOptions[0]
  const src = '/art/' + topic.dataset.layout + '.webp'
  if (hero.getAttribute('src') !== src) {
    hero.removeAttribute('srcset')
    hero.src = src
  }
  const { name, company, message } = values()
  summary.textContent = [
    [name.trim(), company.trim()].filter(Boolean).join(' · '),
    contact().value.trim() && method.selectedOptions[0].text + ' · ' + contact().value.trim(),
    topic.text,
    message.trim(),
  ].filter(Boolean).join('\n\n')
  download.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(summary.textContent.toWellFormed())
  copyStatus.textContent = ''
}

form.addEventListener('input', (event) => {
  if (pending) return
  event.target.setCustomValidity('')
  sent = submit.disabled = false
  statusText.textContent = ''
  fallback.hidden = true
  refresh()
})
method.addEventListener('change', refresh)
subject.addEventListener('change', refresh)

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  if (pending || sent) return
  const data = values()
  const address = contact().value.trim()
  const invalid = !data.name.trim() ? $('#name') : !data.message.trim() ? $('#message') :
    contact() === phone && (!/^\+?[0-9 ().-]+$/.test(address) ||
      !/^\d{7,15}$/.test(address.replace(/\D/g, ''))) ? phone : null
  if (invalid) {
    invalid.setCustomValidity(labels.invalid)
    invalid.reportValidity()
    return
  }
  const payload = {
    name: data.name, company: data.company, topic: data.topic, method: data.method,
    contact: address, message: data.message, website: form.elements.website.value,
    locale: document.documentElement.lang,
  }
  pending = true
  const controls = [...form.elements].filter((el) => !el.disabled && el !== $('#copy'))
  for (const el of controls) el.disabled = true
  fallback.hidden = true
  statusText.textContent = ''
  $('#send-enquiry span').textContent = labels.sending
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      mode: 'same-origin',
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(25000),
    })
    if (!response.ok) {
      statusText.textContent = response.status === 429 ? labels.wait :
        response.status === 400 ? labels.invalid : labels.failure
      fallback.hidden = response.status === 400
      return
    }
    if ((await response.json()).sent !== true) throw Error('Unconfirmed')
    sent = true
    statusText.textContent = labels.sent
    sessionStorage.removeItem(transfer)
  } catch {
    if (!sent) {
      statusText.textContent = labels.failure
      fallback.hidden = false
    }
  } finally {
    pending = false
    for (const el of controls) el.disabled = false
    submit.disabled = sent
    $('#send-enquiry span').textContent = labels.send
  }
})

$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(summary.textContent)
    copyStatus.textContent = labels.copied
  } catch {
    const range = document.createRange()
    range.selectNodeContents(summary)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copyStatus.textContent = labels.selected
  }
}

// A one-time handoff keeps unsent details out of URLs during a language change.
const transfer = 'extracompass:brief'
for (const link of document.querySelectorAll('.language-list a:not([aria-current])')) {
  link.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (pending) {
      e.preventDefault()
      return
    }
    if (sent) return
    try {
      sessionStorage.setItem(transfer, JSON.stringify({
        target: link.pathname, expires: Date.now() + 30000, fields: values(),
      }))
    } catch { /* Language links still work without storage. */ }
  })
}
try {
  const raw = sessionStorage.getItem(transfer)
  sessionStorage.removeItem(transfer)
  const saved = raw && JSON.parse(raw)
  if (saved?.target === location.pathname && saved.expires > Date.now()) {
    for (const key of fields) {
      const field = form.elements.namedItem(key)
      const value = saved.fields[key]
      if (typeof value !== 'string') continue
      if (field.options && !Array.from(field.options).some((o) => o.value === value)) continue
      field.value = value
    }
  }
} catch { /* Start with a fresh form if storage is unavailable. */ }
window.addEventListener('pageshow', refresh)
refresh()
form.hidden = false
