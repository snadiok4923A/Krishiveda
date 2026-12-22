import gsap from 'gsap'

// The same four curves form the leaves, the bot's face and the farmer's hat.
export const rice = {
  outline: [
    'M70 116 C66 80 56 54 44 48 C37 44 30 46 23 51',
    'M72 116 C77 83 88 68 98 67 C106 66 114 73 119 83',
    'M70 116 C69 83 66 55 62 37 C59 23 55 11 51 3',
    'M72 116 C71 55 76 21 92 21 C106 21 116 37 118 54',
  ],
  nodes: [[82, 20], [96, 16], [104, 34], [112, 48]],
}
const bot = {
  outline: [
    'M72 104 C43 104 30 96 30 75 C30 58 32 48 40 42',
    'M72 104 C101 104 114 96 114 75 C114 58 112 48 104 42',
    'M72 46 C72 33 76 14 61 14 C48 14 35 28 40 42',
    'M72 46 C72 33 68 14 83 14 C96 14 109 28 104 42',
  ],
  nodes: [[52, 32], [62, 24], [82, 24], [92, 32]],
}
const farmer = {
  outline: [
    'M72 86 C63 86 49 76 48 65 C47 60 47 54 47 48',
    'M72 86 C81 86 95 76 96 65 C97 60 97 54 97 48',
    'M72 8 C64 12 52 21 39 31 C31 37 23 43 16 50',
    'M72 8 C80 12 92 21 105 31 C113 37 121 43 128 50',
  ],
  nodes: [[39, 41], [55, 39], [89, 39], [105, 41]],
}
const poses = { rice, bot, farmer }

export function makeMotion(svg, mode, start, reduced) {
  const paths = svg.querySelectorAll('[data-contour]')
  const nodes = svg.querySelectorAll('[data-grain]')
  const details = svg.querySelectorAll('[data-detail]')
  const face = svg.querySelector('[data-face]')
  const eyes = face.querySelector('[data-eyes]')
  const ink = svg.querySelector('[data-ink]')
  const tl = gsap.timeline({ paused: true })

  // Start from the live curves, even if the visitor interrupts a morph.
  function morph(track, id, at, duration) {
    const pose = poses[id]
    const timing = { duration, ease: 'power2.inOut' }
    paths.forEach((path, i) => {
      track.to(path, { attr: { d: pose.outline[i] }, ...timing }, at)
    })
    nodes.forEach((node, i) => {
      const [cx, cy] = pose.nodes[i]
      track.to(node, { attr: { cx, cy }, ...timing }, at + i * duration * 0.025)
    })
    function reveal(el, show) {
      track.to(el, { opacity: show ? 1 : 0, duration: duration * 0.34 }, at + (show ? 0.74 * duration : 0))
    }
    details.forEach(group => reveal(group, group.dataset.detail === id))
    reveal(face, pose !== rice)
    reveal(eyes.querySelector('path'), pose === bot)
    const human = pose === farmer
    eyes.querySelectorAll('ellipse').forEach((eye, i) => {
      const cx = 72 + (i ? 1 : -1) * (human ? 12 : 20)
      const attr = { cx, cy: human ? 61 : 72, rx: human ? 2.25 : 6.5, ry: human ? 2.85 : 8 }
      track.to(eye, { attr, ...timing }, at)
    })
    const d = human ? 'M68 78 Q72 80 76 78' : 'M65 86 Q72 93 79 86'
    track.to(face.querySelector('path'), { attr: { d }, ...timing }, at)
  }

  const initial = mode || start
  const settle = reduced ? 0 : 0.48
  morph(tl, initial, 0, settle)
  tl.to(ink, { rotation: 0, svgOrigin: '71 116', duration: settle }, 0)
  tl.to(svg.querySelector('[data-brim]'), { rotation: 0, svgOrigin: '72 47', duration: settle }, 0)
  tl.to(eyes, { scaleY: 1, svgOrigin: '72 72', duration: settle * 0.4 }, 0)
  if (reduced) {
    tl.progress(1)
    return tl
  }

  const cycle = gsap.timeline({ repeat: -1 })
  const order = Object.keys(poses)
  const steps = mode ? 1 : order.length
  for (let i = 0; i < steps; i++) {
    const index = (order.indexOf(initial) + i) % order.length
    const at = i * 3.4
    if (order[index] === 'rice') {
      cycle.to(ink, { rotation: 3, duration: 1, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at)
    } else if (order[index] === 'bot') {
      cycle.to(eyes, { scaleY: 0.08, duration: 0.11, yoyo: true, repeat: 1 }, at + 1.08)
    } else if (mode) {
      cycle.to(svg.querySelector('[data-brim]'), {
        rotation: 1.8, svgOrigin: '72 47', duration: 1.35, yoyo: true, repeat: 1, ease: 'sine.inOut',
      }, at)
    }
    if (!mode) morph(cycle, order[(index + 1) % order.length], at + 2.05, 1.25)
  }
  // Leave a natural pause between blinks when the bot stays on screen.
  if (mode === 'bot') cycle.to({}, { duration: 3.9 }, 0)
  tl.add(cycle)
  return tl
}

// Independent wrappers keep cursor motion additive to each pose's idle motion.
export function followPointer(svg, mode) {
  let move
  const ctx = gsap.context(() => {
    const follow = (target, axis, duration, ease = 'power2.out') =>
      gsap.quickTo(target, axis, { duration, ease })
    if (mode === 'bot') {
      const gaze = svg.querySelector('[data-gaze]')
      const lookX = follow(gaze, 'x', 0.16)
      const lookY = follow(gaze, 'y', 0.16)
      move = (x, y) => {
        const box = svg.getBoundingClientRect()
        const dx = x - (box.left + box.width * 0.5)
        const dy = y - (box.top + box.height * 0.6)
        const distance = Math.hypot(dx, dy, box.width * 0.7)
        lookX(8 * dx / distance)
        lookY(6 * dy / distance)
      }
    } else {
      const crown = svg.querySelector('[data-crown]')
      const blades = svg.querySelector('[data-blades]')
      const isRice = mode === 'rice'
      gsap.set(crown, { svgOrigin: isRice ? '71 116' : '72 47' })
      gsap.set(blades, { svgOrigin: '71 116' })
      const lean = follow(crown, 'rotation', 0.72, 'back.out(1.8)')
      const lift = follow(crown, 'y', 0.54)
      const sweep = follow(blades, 'rotation', 0.96, 'back.out(2)')
      move = (x, y) => {
        const wind = (x / window.innerWidth) * 2 - 1
        const height = (y / window.innerHeight) * 2 - 1
        lean(wind * (isRice ? 11 : 7))
        if (isRice) sweep(15 * wind + 4 * height)
        else lift(height * 2 - Math.abs(wind) * 2.5)
      }
    }
  })
  function point(event) {
    move(event.clientX, event.clientY)
  }
  window.addEventListener('pointermove', point, { passive: true })
  window.addEventListener('pointerdown', point, { passive: true })
  return () => {
    window.removeEventListener('pointermove', point)
    window.removeEventListener('pointerdown', point)
    ctx.revert()
  }
}
