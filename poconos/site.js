const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
}
document.addEventListener('click', event => {
  toggleMenu(menu.contains(event.target) && !nav.classList.contains('open'))
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})

const hero = document.querySelector('.hero')
const art = document.querySelector('.art')
const motion = document.querySelector('#motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
function pause(paused) {
  document.body.classList.toggle('paused', paused)
  motion.setAttribute('aria-pressed', !paused)
  motion.textContent = paused ? 'Motion off' : 'Motion on'
}
pause(reduced.matches)
reduced.onchange = () => pause(reduced.matches)
motion.onclick = () => pause(!document.body.classList.contains('paused'))

hero.onpointermove = event => {
  if (event.pointerType !== 'mouse' || document.body.classList.contains('paused')) return
  art.style.setProperty('--x', (event.clientX / innerWidth - .5) * 36 + 'px')
  art.style.setProperty('--y', (event.clientY / innerHeight - .5) * 30 + 'px')
}

// Slow, overlapping tones with a filtered wash of water.
const sound = document.querySelector('#sound')
let audio
function playLake() {
  const ctx = new AudioContext()
  const volume = ctx.createGain()
  volume.gain.value = 0
  volume.gain.linearRampToValueAtTime(.055, ctx.currentTime + 2)
  volume.connect(ctx.destination)
  for (const hz of [146.83, 220, 293.66, 369.99, 554.37]) {
    const tone = ctx.createOscillator()
    tone.frequency.value = hz
    const level = ctx.createGain()
    level.gain.value = .3
    const swell = ctx.createOscillator()
    swell.frequency.value = hz / 4500
    const depth = ctx.createGain()
    depth.gain.value = .29
    swell.connect(depth).connect(level.gain)
    tone.connect(level).connect(volume)
    swell.start()
    tone.start()
  }
  const noise = ctx.createBufferSource()
  noise.buffer = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate)
  const samples = noise.buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  noise.loop = true
  const filter = ctx.createBiquadFilter()
  filter.frequency.value = 950
  noise.connect(filter).connect(volume)
  noise.start()
  return { ctx, volume }
}
sound.onclick = () => {
  if (audio) {
    const { ctx, volume } = audio
    volume.gain.cancelScheduledValues(ctx.currentTime)
    volume.gain.setTargetAtTime(0, ctx.currentTime, .08)
    setTimeout(() => ctx.close(), 500)
    audio = null
  } else {
    audio = playLake()
  }
  sound.setAttribute('aria-pressed', Boolean(audio))
  sound.querySelector('.wave + span').textContent = audio ? 'Sound on' : 'Sound off'
}
