const all = (s) => [...document.querySelectorAll(s)]
const picks = all('[data-pick]'),
  filters = all('[data-filter]')
const directory = document.querySelector('.directory')
const stage = document.querySelector('.plates')
function filter(key) {
  for (const el of filters) el.setAttribute('aria-pressed', String(key === el.dataset.filter))
  for (const el of all('.entry')) el.hidden = key !== 'all' && el.dataset.category !== key
}
function save() {
  const slug = picks.find((p) => p.ariaPressed === 'true').dataset.pick
  const key = filters.find((f) => f.ariaPressed === 'true').dataset.filter
  const url = new URL(location.href)
  if (key === 'all') url.searchParams.delete('type')
  else url.searchParams.set('type', key)
  url.hash = slug
  history.replaceState(null, '', url)
}
function reveal() {
  if (window.matchMedia('(max-width: 800px)').matches && stage.getBoundingClientRect().top < 0) {
    stage.scrollIntoView({ block: 'start' })
  }
}
function restore() {
  const url = new URL(location.href)
  filter(filters.find((f) => f.dataset.filter === url.searchParams.get('type'))?.dataset.filter || 'all')
  const choice =
    picks.find((b) => !b.parentElement.hidden && b.dataset.pick === url.hash.slice(1)) ||
    picks.find((b) => !b.parentElement.hidden)
  choice.click()
}
restore()
window.addEventListener('hashchange', restore)
for (const f of filters)
  f.onclick = () => {
    filter(f.dataset.filter)
    const chosen = picks.find((p) => p.ariaPressed === 'true')
    if (chosen.parentElement.hidden) picks.find((b) => !b.parentElement.hidden).click()
    save()
  }
directory.addEventListener('click', (e) => {
  if (e.target.closest('[data-pick]')) {
    save()
    if (e.detail) reveal()
  }
})
directory.addEventListener('keydown', (e) => {
  const direction = { ArrowDown: 1, ArrowUp: -1 }[e.key]
  if (!direction || !e.target.matches('[data-pick]')) return
  e.preventDefault()
  const list = picks.filter((b) => !b.parentElement.hidden)
  const next = list[(list.indexOf(e.target) + direction + list.length) % list.length]
  next.focus()
  next.click()
})
