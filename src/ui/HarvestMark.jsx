import { useLayoutEffect, useRef, useState } from 'react'
import HarvestPicker from './HarvestPicker'
import { rice, makeMotion, followPointer } from './harvestMotion'

const gold = '#edc680'
const leaf = '#c4d797'

function Panicle() {
  return (
    <g data-detail="rice">
      <path fill={leaf} stroke="none" d="M70 116 Q65 37 51 3 Q72 38 70 116"/>
      <path stroke={gold} strokeWidth="1.35" d="M73 69 Q76 24 88 15 M77 37 Q96 16 111 51
        M76 42 Q94 27 101 55 M72 64 Q78 37 94 50 M88 22 L96 16 M98 22 L106 21
        M108 29 L116 29 M112 37 L120 39 M101 29 L104 34 M112 47 L112 54"/>
      <g fill={gold} stroke="none">
        {[[76, 31, 15], [86, 15, 38], [102, 20, 81], [114, 29, 112], [120, 40, 143],
          [119, 54, 162], [112, 55, 179], [98, 28, 115], [81, 37, 40], [90, 35, 85],
          [96, 41, 131], [101, 52, 164], [92, 49, 123], [82, 46, 71]].map(([x, y, r]) => (
          <path key={x + '-' + y} transform={`translate(${x} ${y}) rotate(${r})`}
            d="M0 5 Q-4.4 1 0-5 Q4.4 1 0 5"/>
        ))}
      </g>
    </g>
  )
}

export default function HarvestMark({ interactive = false }) {
  const mark = useRef(null)
  const last = useRef('rice')
  const animation = useRef(null)
  const [mode, setMode] = useState(null)
  const [away, setAway] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useLayoutEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => setReduced(media.matches)
    const sync = () => setAway(window.scrollY > 1 || document.hidden)
    sync()
    media.addEventListener('change', preference)
    window.addEventListener('scroll', sync, { passive: true })
    document.addEventListener('visibilitychange', sync)
    return () => {
      media.removeEventListener('change', preference)
      window.removeEventListener('scroll', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  useLayoutEffect(() => {
    const timeline = makeMotion(mark.current, mode, last.current, reduced)
    animation.current = timeline
    if (mode) last.current = mode
    return () => { timeline.kill() }
  }, [mode, reduced])

  useLayoutEffect(() => {
    animation.current.paused(away || reduced)
    if (away || reduced || !mode) return
    return followPointer(mark.current, mode)
  }, [mode, reduced, away])

  return (
    <>
      {interactive && <HarvestPicker mode={mode} onChange={setMode} away={away} />}
      <svg ref={mark} className="harvest-mark" viewBox="0 0 144 120" aria-hidden="true"
        data-away={away ? '' : undefined} fill="none" stroke="currentColor" strokeWidth="2.45"
        strokeLinecap="round" strokeLinejoin="round">
        <g data-ink="">
          <g data-blades="">
            <path data-contour="" d={rice.outline[0]} />
            <path data-contour="" d={rice.outline[1]} />
            <g data-detail="rice" fill={leaf} stroke="none">
              <path d="M70 116 C66 80 56 54 44 48 C37 44 30 46 23 51 Q53 35 70 116
                M72 116 C77 83 88 68 98 67 C106 66 114 73 119 83 Q95 47 72 116"/>
              <path d="M70 116 Q64 83 35 67 Q56 72 70 116 M72 116 Q75 82 99 56 Q80 83 72 116
                M72 116 Q81 93 97 86 Q81 99 72 116"/>
            </g>
          </g>

          <g data-detail="bot" opacity="0">
            <path d="M40 42 Q42 51 54 51 H90 Q102 51 104 42 M26 60 C13 60 13 84 26 84 Z
              M118 60 C131 60 131 84 118 84 Z M21 60 V43 M123 60 V43"/>
            <path stroke={gold} d="M40 42 Q44 46 54 46 H90 Q100 46 104 42 M52 32 Q60 32 60 46 M62 24 Q62 32 72 36
              M82 24 Q82 32 72 36 M92 32 Q84 32 84 46"/>
            <path stroke={gold} strokeWidth="6" d="M21 40h.01 M123 40h.01"/>
          </g>

          <g data-detail="farmer" opacity="0">
            <path d="M47 57 C37 50 36 67 49 67 M97 57 C107 50 108 67 95 67
              M55 56 Q60 53 64 55 M80 55 Q85 53 89 56 M72 61 L70 67 H73"/>
            <path fill="currentColor" stroke="none" d="M72 71 C66 66 63 76 57 71 Q61 80 72 74 Q83 80 87 71 C81 76 78 66 72 71"/>
            <path d="M60 82 L60 87 L39 95 Q30 98 28 108 M84 82 L84 87 L105 95 Q114 98 116 108
              M60 87 L72 99 L84 87 M72 99 V110"/>
            <path stroke={leaf} d="M53 90 L49 102 L61 100 L66 109 M91 90 L95 102 L83 100 L78 109"/>
          </g>

          <g data-face="" opacity="0">
            <path d="M65 86 Q72 93 79 86"/>
            <g data-gaze="">
              <g data-eyes="" fill="currentColor" stroke="none">
                <ellipse cx="52" cy="72" rx="6.5" ry="8"/><ellipse cx="92" cy="72" rx="6.5" ry="8"/>
                <path stroke="#11160f" strokeWidth="3" d="M50 69h.01 M90 69h.01"/>
              </g>
            </g>
          </g>

          <g data-crown="">
            <g data-brim="" stroke={gold}>
              <path data-contour="" d={rice.outline[2]} />
              <path data-contour="" d={rice.outline[3]} />
              <Panicle />
              <g data-detail="farmer" opacity="0">
                <path fill="#080a07" d="M16 50 L72 8 L128 50 Q72 42 16 50Z"/>
                <path d="M128 50 Q115 56 97 55 M16 50 Q29 56 47 55 M25 43 Q72 34 119 43
                  M72 8 V38 M72 8 L39 41 M72 8 L55 39 M72 8 L89 39 M72 8 L105 41"/>
              </g>
              {rice.nodes.map(([cx, cy], i) => (
                <circle key={i} data-grain="" cx={cx} cy={cy} r="2.65" fill={gold} stroke="none" />
              ))}
            </g>
          </g>
        </g>
      </svg>
    </>
  )
}
