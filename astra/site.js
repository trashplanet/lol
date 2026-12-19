const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')
function toggleMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
}
document.addEventListener('click', event => toggleMenu(event.target === menu && !nav.classList.contains('open')))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})

const portrait = document.querySelector('.portrait')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
portrait.onpointermove = event => {
  if (event.pointerType !== 'mouse' || reduced.matches) return
  const rect = portrait.getBoundingClientRect()
  portrait.style.setProperty('--x', (0.5 - (event.clientY - rect.top) / rect.height) * 16 + 'deg')
  portrait.style.setProperty('--y', ((event.clientX - rect.left) / rect.width - 0.5) * 20 + 'deg')
}
portrait.onpointerleave = () => {
  portrait.style.removeProperty('--x')
  portrait.style.removeProperty('--y')
}
portrait.onclick = () => {
  const photo = portrait.getAttribute('aria-pressed') !== 'true'
  portrait.setAttribute('aria-pressed', photo)
  portrait.setAttribute('aria-label', photo ? 'Show the marble portrait' : 'Show my real photo')
}
const ribbon = document.querySelector('.ribbon')
ribbon.append(ribbon.firstElementChild.cloneNode(true))

const oracle = document.querySelector('.oracle')
const screenText = oracle.querySelector('span')
const fortunes = [
  'Your next lead comes from page two.',
  'Beware the rogue plugin.',
  'You will find the missing UTM.',
  'The meeting becomes an email.',
  'Your regex works first try.',
  'An old blog post hits #1.'
]
let fortune = 0
oracle.onclick = () => {
  screenText.textContent = fortunes[fortune] || ''
  fortune = (fortune + 1) % (fortunes.length + 1)
  oracle.querySelector('small').textContent = fortune === 0 ? 'Reset screen ✦' : screenText.textContent ? 'Another fortune ✦' : 'Get a fortune ✦'
}
