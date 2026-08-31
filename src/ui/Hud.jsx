import { useEffect, useRef } from 'react'
import { CHAPTERS } from '../data/story'
import { CAM_TARGET } from '../data/camera'
import { envState } from '../lib/env'
import { scroll } from '../lib/scroll'
import { sampleVecTrack } from '../lib/math'

/**
 * The instrument frame that stays with you for the whole descent: wordmark,
 * chapter readout, progress rail and a little honest telemetry (the numbers are
 * the real camera depth and the real light values driving the scene).
 *
 * It runs its own rAF loop and writes to the DOM directly — a HUD that re-rendered
 * React sixty times a second would be the one thing in this page dropping frames.
 */

const focus = {
  x: 0,
  y: 0,
  z: 0,
  set(x, y, z) {
    this.x = x
    this.y = y
    this.z = z
    return this
  },
}

export default function Hud({ ready }) {
  const fill = useRef()
  const knob = useRef()
  const ticks = useRef([])
  const chapId = useRef()
  const chapName = useRef()
  const cue = useRef()
  const depth = useRef()
  const light = useRef()
  const signal = useRef()

  useEffect(() => {
    let raf = 0
    const last = { p: -1, chapter: -1, cue: -1, depth: '', light: '', signal: '' }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      const p = scroll.p

      if (Math.abs(p - last.p) > 0.0004) {
        last.p = p
        const pct = `${(p * 100).toFixed(2)}%`
        fill.current.style.height = pct
        knob.current.style.top = pct

        sampleVecTrack(CAM_TARGET, p, focus)
        const d = `${focus.y >= 0 ? '+' : '−'}${Math.abs(focus.y).toFixed(2)} M`
        if (d !== last.depth) {
          last.depth = d
          depth.current.textContent = d
        }
        const l = `${Math.round(envState.sun * 100)}%`
        if (l !== last.light) {
          last.light = l
          light.current.textContent = l
        }
        const s = envState.bio.toFixed(2)
        if (s !== last.signal) {
          last.signal = s
          signal.current.textContent = s
        }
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
        <span className="hud__tag">Farmer doctor · Paddy intelligence</span>
      </div>

      <div className="hud__chapter">
        <span className="hud__chapter-id" ref={chapId}>
          01 / 09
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
            style={{ top: `${c.at * 100}%` }}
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
        <span className="hud__cue-label">Scroll to descend</span>
      </div>

      <div className="hud__telemetry">
        <span>
          Depth <b ref={depth}>+1.22 M</b>
        </span>
        <span>
          Sunlight <b ref={light}>100%</b>
        </span>
        <span>
          Bio signal <b ref={signal}>0.00</b>
        </span>
      </div>
    </div>
  )
}
