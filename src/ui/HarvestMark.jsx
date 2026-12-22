import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

const gold = '#edc680'
const leaf = '#c4d797'

// Corresponding Bézier segments let the same leaves form the face and hat.
// The four kernels travel with those contours, becoming circuit contacts.
const rice = {
  outline: [
    'M69 108 C63 72 48 50 35 48 C28 47 22 50 15 56',
    'M72 108 C78 84 89 69 100 69 C110 69 118 76 124 88',
    'M70 108 C68 80 64 54 60 40 C56 26 50 15 44 7',
    'M71 108 C70 53 76 27 92 27 C108 27 118 42 121 59',
  ],
  nodes: [[82, 25], [97, 21], [105, 40], [114, 53]],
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

function Kernels() {
  return (
    <g fill={gold} stroke="none">
      {[[75,35,10], [87,20,43], [107,26,94], [116,34,120], [123,44,144],
        [123,60,160], [116,62,175], [98,34,125], [80,48,27], [90,42,70],
        [99,47,125], [106,57,160], [102,62,172]].map(([x,y,r]) => (
        <path key={x+'-'+y} transform={`translate(${x} ${y}) rotate(${r})`}
          d="M0 5 Q-4 1 0-5 Q4 1 0 5" />
      ))}
    </g>
  )
}

function makeLoop(svg) {
  const paths = svg.querySelectorAll('[data-contour]')
  const nodes = svg.querySelectorAll('circle')
  const details = svg.querySelectorAll('[data-detail]')
  const tl = gsap.timeline({ repeat: -1, paused: true })
  const poses = [rice, bot, farmer]
  const timing = { duration: 1.22, ease: 'power2.inOut' }
  const turn = i => 2.05 + 3.4 * i
  poses.forEach((_, i) => {
    const next = (i + 1) % poses.length
    const start = turn(i)
    tl.to(details[i], { opacity: 0, duration: 0.37 }, start)
    paths.forEach((path, j) => {
      tl.to(path, { attr: { d: poses[next].outline[j] }, ...timing }, start)
    })
    nodes.forEach((node, j) => {
      const [cx, cy] = poses[next].nodes[j]
      tl.to(node, { attr: { cx, cy }, ...timing }, start + 0.035 * j)
    })
    tl.to(details[next], { opacity: 1, duration: 0.46 }, start + 0.89)
  })
  // Keep the smile and eyes in place as the bot becomes the farmer.
  const face = svg.querySelector('[data-face]')
  tl.to(face, { opacity: 1, duration: 0.46 }, turn(0) + 0.89)
  tl.to(face.querySelector('[data-eyes]'), {
    scaleY: 0.08, transformOrigin: '50% 50%', yoyo: true, repeat: 1, duration: 0.11,
  }, 4.42)
  tl.to(face.querySelector('[data-eyes] path'), { opacity: 0, duration: 0.25 }, turn(1))
  face.querySelectorAll('ellipse').forEach((eye, i) => {
    tl.to(eye, { attr: { cx: i ? 84 : 60, cy: 61, rx: 2.25, ry: 2.85 }, ...timing }, turn(1))
  })
  tl.to(face.querySelector('path'), { attr: { d: 'M68 78 Q72 80 76 78' }, ...timing }, turn(1))
  tl.to(face, { opacity: 0, duration: 0.37 }, turn(2))
  tl.to(svg.querySelector('[data-ink]'), {
    rotation: 3.2, svgOrigin: '71 108', duration: 1, repeat: 1, yoyo: true, ease: 'sine.inOut',
  }, 0)
  return tl
}

export default function HarvestMark() {
  const mark = useRef(null)
  useLayoutEffect(() => {
    const svg = mark.current
    const motion = gsap.matchMedia()
    let loop
    function sync() {
      const away = window.scrollY > 1
      svg.toggleAttribute('data-away', away)
      loop?.paused(away || document.hidden)
    }
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      loop = makeLoop(svg)
      sync()
      return () => { loop = null }
    })
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      document.removeEventListener('visibilitychange', sync)
      motion.revert()
    }
  }, [])

  return (
    <svg ref={mark} className="harvest-mark" viewBox="0 0 144 120" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round">
      <g data-ink="">
        {rice.outline.map((d, i) => (
          <path key={i} data-contour="" d={d} stroke={i < 2 ? 'currentColor' : gold} />
        ))}

        <g data-detail="">
          <path fill={leaf} stroke="none" d="M69 108 C63 72 48 50 35 48 C28 47 22 50 15 56
            Q47 36 69 108 M72 108 C78 84 89 69 100 69 C110 69 118 76 124 88
            Q96 51 72 108 M70 108 Q62 40 44 7 Q68 37 70 108"/>
          <path stroke={leaf} d="M69 108 Q62 84 43 71 Q60 77 71 108 M72 108 Q80 87 93 81"/>
          <path stroke={gold} strokeWidth="1.45" d="M72 69 Q78 28 103 62 M76 46 Q78 27 91 20
            M89 28 Q102 31 105 40 M91 27 L97 21 M110 36 Q115 48 116 61 M93 44 L105 56
            M100 29 L104 26 M111 37 L114 33 M116 44 L120 43"/>
          <Kernels />
        </g>

        <g data-detail="" opacity="0">
          <path d="M40 42 Q42 51 54 51 H90 Q102 51 104 42 M26 60 C13 60 13 84 26 84 Z
            M118 60 C131 60 131 84 118 84 Z M21 60 V43 M123 60 V43"/>
          <path stroke={gold} d="M40 42 Q44 46 54 46 H90 Q100 46 104 42 M52 32 Q60 32 60 46 M62 24 Q62 32 72 36
            M82 24 Q82 32 72 36 M92 32 Q84 32 84 46"/>
          <path stroke={gold} strokeWidth="6" d="M21 40h.01 M123 40h.01"/>
        </g>

        <g data-detail="" opacity="0">
          <path stroke={gold} d="M16 50 Q72 42 128 50 Q115 56 97 55 M16 50 Q29 56 47 55
            M25 43 Q72 34 119 43 M72 8 V38 M72 8 L39 41 M72 8 L55 39 M72 8 L89 39 M72 8 L105 41"/>
          <path d="M47 57 C37 50 36 67 49 67 M97 57 C107 50 108 67 95 67
            M55 56 Q60 53 64 55 M80 55 Q85 53 89 56 M72 61 L70 67 H73"/>
          <path fill="currentColor" stroke="none" d="M72 71 C66 66 63 76 57 71 Q61 80 72 74 Q83 80 87 71 C81 76 78 66 72 71"/>
          <path d="M60 82 L60 87 L39 95 Q30 98 28 108 M84 82 L84 87 L105 95 Q114 98 116 108
            M60 87 L72 99 L84 87 M72 99 V110"/>
          <path stroke={leaf} d="M53 90 L49 102 L61 100 L66 109 M91 90 L95 102 L83 100 L78 109"/>
        </g>

        <g data-face="" opacity="0">
          <path d="M65 84 Q72 91 79 84"/>
          <g data-eyes="" fill="currentColor" stroke="none">
            <ellipse cx="52" cy="72" rx="6.5" ry="8"/><ellipse cx="92" cy="72" rx="6.5" ry="8"/>
            <path stroke="#11160f" strokeWidth="3" d="M50 69h.01 M90 69h.01"/>
          </g>
        </g>
        {rice.nodes.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.8" fill={gold} stroke="none" />
        ))}
      </g>
    </svg>
  )
}
