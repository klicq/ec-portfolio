const root = document.querySelector('.theatre')
const station = root.querySelector('.station')
const media = matchMedia('(prefers-reduced-motion: no-preference)')
const slots = [
  station.firstElementChild,
  ...[...root.querySelectorAll('template.slide')].map((t) => t.content.firstElementChild),
]
const detail = document.querySelector('#detail')
let current = 0,
  requested = 0
async function change(delta) {
  requested = (requested + delta + slots.length) % slots.length
  const goal = requested,
    feature = slots[goal]
  if (feature.ownerDocument !== document) document.adoptNode(feature)
  const images = [...feature.querySelectorAll('img:not(.back)')]
  for (const el of images) el.loading = 'eager'
  await Promise.all(images.map((el) => el.decode().catch(() => {})))
  if (goal !== requested || goal === current) return
  current = goal
  const old = station.firstElementChild
  station.replaceChildren(feature)
  if (media.matches) {
    feature.prepend(old.querySelector('.setting:not(.back)').cloneNode(true))
    const back = feature.firstChild
    back.classList.add('back')
    back
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 580, easing: 'ease', fill: 'forwards' })
      .finished.then(() => back.remove())
      .catch(() => back.remove())
    for (const [k, el] of [...feature.querySelectorAll('.main-screen,.lens,.credit')].entries()) {
      el.animate(
        [
          { transform: 'translateX(' + delta * (32 + 18 * k) + 'px)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 530, delay: k * 40, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' },
      )
    }
  }
  root.querySelector('.position b').textContent = String(current + 1).padStart(2, '0')
  root.querySelector('.position i').style.setProperty('--position', current)
  root.querySelector('[role=status]').textContent =
    feature.querySelector('.credit span').textContent + ', ' + (current + 1) + ' / ' + slots.length
}
for (const b of root.querySelectorAll('[data-turn]')) b.onclick = () => change(Number(b.dataset.turn))
root.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    const n = e.key === 'ArrowLeft' ? -1 : 1
    root.querySelector('[data-turn="' + n + '"]').focus({ preventScroll: true })
    change(n)
  }
})
let start
root.addEventListener(
  'touchstart',
  (e) => {
    start = e.touches.length === 1 ? e.touches[0] : null
  },
  { passive: true },
)
root.addEventListener(
  'touchend',
  (e) => {
    if (!start) return
    const dx = start.clientX - e.changedTouches[0].clientX,
      dy = start.clientY - e.changedTouches[0].clientY
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) change(Math.sign(dx))
    start = null
  },
  { passive: true },
)
station.addEventListener('click', (e) => {
  const b = e.target.closest('.lens')
  if (!b) return
  detail.querySelector('.detail-body').replaceChildren(b.nextElementSibling.content.cloneNode(true))
  detail.className = slots[current].classList[1]
  detail.showModal()
})
// Separate the two enlarged panels from the plane of the application.
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  let scheduled = false,
    x = 0,
    y = 0
  function parallax() {
    scheduled = false
    const panels = slots[current].querySelectorAll('.lens')
    panels.forEach((panel, i) => {
      const z = i ? 1 : -0.8
      panel.style.transform = media.matches ? 'translate3d(' + z * x + 'px,' + z * y + 'px,0)' : 'none'
    })
  }
  root.addEventListener('pointermove', (e) => {
    if (!media.matches) return
    x = (e.clientX / innerWidth - 0.5) * 25
    y = (e.clientY / innerHeight - 0.5) * 18
    if (!scheduled) {
      scheduled = true
      requestAnimationFrame(parallax)
    }
  })
  root.addEventListener('pointerleave', () => {
    x = y = 0
    parallax()
  })
}
const selectedSlide = Number(new URLSearchParams(location.search).get('slide'))
if (Number.isInteger(selectedSlide) && selectedSlide > 1 && selectedSlide <= slots.length)
  change(selectedSlide - 1)
