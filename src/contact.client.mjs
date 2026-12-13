const labels = JSON.parse(document.querySelector('#messages').textContent)
const subject = document.querySelector('#subject')
const summary = document.querySelector('#summary')
const copy = document.querySelector('#copy')
const download = document.querySelector('#download')
const feedback = document.querySelector('.feedback')
const email = document.querySelector('.email')
const address = email?.getAttribute('href')
const processNote = document.querySelector('#process')
const goal = document.querySelector('#outcome')
const hero = document.querySelector('.desk img')
function refresh() {
  const note = processNote.value.trim(),
    outcome = goal.value.trim()
  const text = [
    subject.value,
    note && labels.current + '\n' + note,
    outcome && labels.desired + '\n' + outcome,
  ]
    .filter(Boolean)
    .join('\n\n')
  summary.textContent = text
  const encoded = encodeURIComponent(text.toWellFormed())
  download.href = 'data:text/plain;charset=utf-8,' + encoded
  if (email)
    email.href =
      address +
      '?subject=' +
      encodeURIComponent(labels.subject + ' — ' + subject.value) +
      '&body=' +
      encoded
  feedback.textContent = ''
}
subject.addEventListener('change', () => {
  const base = '/art/' + subject.selectedOptions[0].dataset.layout
  hero.removeAttribute('srcset')
  hero.src = base + '.webp'
  refresh()
})
for (const field of [goal, processNote]) field.addEventListener('input', refresh)
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(summary.textContent)
    feedback.textContent = labels.copied
  } catch {
    const range = document.createRange()
    range.selectNodeContents(summary)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    feedback.textContent = labels.selected
  }
}
// Use a one-time, same-tab handoff. No draft text enters the URL or a network request.
const transfer = 'extracompass:brief'
for (const link of document.querySelectorAll('.language-list a:not([aria-current])')) {
  link.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (!processNote.value && !goal.value && !subject.selectedIndex) return
    try {
      sessionStorage.setItem(
        transfer,
        JSON.stringify({
          target: link.pathname,
          expires: Date.now() + 30000,
          index: subject.selectedIndex,
          note: processNote.value,
          goal: goal.value,
        }),
      )
    } catch {
      /* Browsers with storage disabled still support the language links. */
    }
  })
}
try {
  const raw = sessionStorage.getItem(transfer)
  sessionStorage.removeItem(transfer)
  const saved = raw && JSON.parse(raw)
  if (saved?.target === location.pathname && saved.expires > Date.now()) {
    subject.selectedIndex = saved.index
    processNote.value = saved.note
    goal.value = saved.goal
    subject.dispatchEvent(new Event('change'))
  }
} catch {
  /* A fresh brief needs no storage. */
}
window.addEventListener('pageshow', refresh)
refresh()
