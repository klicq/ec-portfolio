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
  const text = [subject.value, note && 'Current process\n' + note, outcome && 'Desired change\n' + outcome]
    .filter(Boolean)
    .join('\n\n')
  summary.textContent = text
  const encoded = encodeURIComponent(text.toWellFormed())
  download.href = 'data:text/plain;charset=utf-8,' + encoded
  if (email)
    email.href =
      address + '?subject=' + encodeURIComponent('Project enquiry — ' + subject.value) + '&body=' + encoded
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
    feedback.textContent = 'Copied to your clipboard.'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(summary)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    feedback.textContent = 'Text selected. Use your device’s copy command or download the file.'
  }
}
window.addEventListener('pageshow', refresh)
refresh()
