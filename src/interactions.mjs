const one = (s, el = document) => el.querySelector(s)
const all = (s, el = document) => [...el.querySelectorAll(s)]
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const menu = one('.menu')
const mast = one('.mast')
function expand(open) {
  menu.setAttribute('aria-expanded', String(open))
  mast.classList.toggle('expanded', open)
}
menu.onclick = () => expand(menu.getAttribute('aria-expanded') === 'false')
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) expand(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mast.classList.contains('expanded')) {
    expand(false)
    menu.focus()
  }
})
mast.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !mast.contains(e.relatedTarget)) expand(false)
})
for (const d of all('dialog')) {
  one('[data-close]', d).onclick = () => d.close()
  d.onclick = (e) => {
    if (e.target === d && e.clientX > 0) d.close()
  }
}
const viewer = one('#viewer')
if (viewer) {
  const frames = all('.frame'),
    img = one('.viewport img'),
    viewport = one('.viewport'),
    zoom = one('[data-zoom]')
  let index = 0
  function magnify(active, x = 0.5, y = 0.5) {
    viewport.classList.toggle('magnified', active)
    zoom.setAttribute('aria-pressed', String(active))
    viewport.scrollLeft = active ? viewport.scrollWidth * x - viewport.clientWidth / 2 : 0
    viewport.scrollTop = active ? viewport.scrollHeight * y - viewport.clientHeight / 2 : 0
  }
  function show(n) {
    index = (n + frames.length) % frames.length
    const target = frames[index]
    img.src = target.href
    img.alt = one('img', target).alt
    one('[aria-live]', viewer).textContent =
      target.dataset.caption + ' · ' + (index + 1) + ' / ' + frames.length
    if (!viewer.open) viewer.showModal()
    magnify(false)
  }
  frames.forEach(
    (el, i) =>
      (el.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        show(i)
      }),
  )
  for (const b of all('[data-step]', viewer)) b.onclick = () => show(index + Number(b.dataset.step))
  viewer.onkeydown = (e) => {
    if (viewport.classList.contains('magnified')) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      show(index + (e.key === 'ArrowRight' ? 1 : -1))
    }
  }
  zoom.onclick = () => magnify(!viewport.classList.contains('magnified'))
  img.onclick = (e) =>
    magnify(
      !viewport.classList.contains('magnified'),
      e.offsetX / img.clientWidth,
      e.offsetY / img.clientHeight,
    )
}
// One set of controls can coordinate a changing capture, explanation and measurement.
for (const group of all('[data-switch]')) {
  const buttons = all('[data-pick]', group),
    panels = all('[data-panel]', group)
  function pick(key, animate) {
    for (const b of buttons) b.setAttribute('aria-pressed', String(key === b.dataset.pick))
    for (const panel of panels) {
      panel.hidden = panel.dataset.panel !== key
      if (animate && !panel.hidden && motion.matches) {
        panel.animate(
          [
            { opacity: 0.25, transform: 'translateY(9px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 320, easing: 'cubic-bezier(.23,1,.32,1)' },
        )
      }
    }
  }
  pick((one('[data-initial]', group) || panels[0]).dataset.panel, false)
  for (const b of buttons) b.onclick = () => pick(b.dataset.pick, true)
}
document.documentElement.classList.add('enhanced')
if ('IntersectionObserver' in window && motion.matches) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          observer.unobserve(target)
          target.classList.add('arrived')
        }
      }),
    { rootMargin: '0px 0px 25px' },
  )
  for (const el of all('.pad h2,.area,.arrival,.ask>*,.moment-copy,.next-up,.section-text'))
    observer.observe(el)
}
