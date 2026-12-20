import { useEffect, useRef } from 'react'
import { trackProgress } from '../data/timeline'
import { CHAPTERS } from '../data/story'
import { scroll } from '../lib/scroll'

export default function Hud({ ready }) {
  const fill = useRef()
  const knob = useRef()
  const ticks = useRef([])
  const chapId = useRef()
  const chapName = useRef()
  const cue = useRef()

  useEffect(() => {
    let raf = 0
    const last = { p: -1, chapter: -1, cue: -1 }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      const p = scroll.p

      if (Math.abs(p - last.p) > 0.0004) {
        last.p = p
        const pct = `${(trackProgress(p) * 100).toFixed(2)}%`
        fill.current.style.height = pct
        knob.current.style.top = pct
      }

      const c = scroll.chapter
      if (c !== last.chapter) {
        last.chapter = c
        chapId.current.textContent = `${String(c + 1).padStart(2, '0')} / ${String(
          CHAPTERS.length
        ).padStart(2, '0')}`
        chapName.current.textContent = CHAPTERS[c].name
        ticks.current.forEach((el, i) => {
          if (el) el.dataset.on = i <= c ? '1' : '0'
        })
      }

      const hide = p > 0.022 ? 1 : 0
      if (hide !== last.cue) {
        last.cue = hide
        cue.current.dataset.hidden = String(hide)
      }
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="hud" data-ready={ready ? '1' : '0'} aria-hidden="true">
      <div className="hud__brand">
        <svg className="hud__mark" viewBox="0 0 20 20" fill="none" stroke="#a9c86b" strokeWidth="1">
          <path d="M10 18V7" />
          <path d="M10 9c0-3.4 2.3-5.9 5.6-6.6C15.2 5.9 13.3 8.6 10 9Z" />
          <path d="M10 12.5C7 12.2 4.8 10.1 4.4 6.6 7.5 7.4 9.6 9.4 10 12.5Z" />
          <circle cx="10" cy="18" r="0.9" fill="#a9c86b" stroke="none" />
        </svg>
        <span className="hud__wordmark">Krishiveda</span>
        <span className="hud__tag">Rice farming tools</span>
      </div>

      <div className="hud__chapter">
        <span className="hud__chapter-id" ref={chapId}>
          01 / {String(CHAPTERS.length).padStart(2, '0')}
        </span>
        <span className="hud__chapter-name" ref={chapName}>
          Paddy Field
        </span>
      </div>

      <div className="hud__rail">
        <span className="hud__rail-line" />
        <span className="hud__rail-fill" ref={fill} />
        {CHAPTERS.map((c, i) => (
          <span
            key={c.id}
            className="hud__tick"
            data-on={i === 0 ? '1' : '0'}
            style={{ top: `${trackProgress(c.at) * 100}%` }}
            ref={(el) => {
              ticks.current[i] = el
            }}
          />
        ))}
        <span className="hud__rail-knob" ref={knob} style={{ top: '0%' }} />
      </div>

      <div className="hud__cue" ref={cue} data-hidden="0">
        <span className="hud__cue-ring">
          <span className="hud__cue-arrow" />
        </span>
        <span className="hud__cue-label">Scroll to explore</span>
      </div>

      <div className="hud__specimen">
        <i>Oryza sativa</i>
        <span>Schematic · not to scale</span>
      </div>
    </div>
  )
}
