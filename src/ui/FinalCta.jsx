import { useEffect, useRef } from 'react'
import { scroll } from '../lib/scroll'
import { smootherstep } from '../lib/math'
import { enterPlatform, PLATFORM_READY, PLATFORM_URL } from '../lib/navigate'

/**
 * The last screen: the environment has simplified to almost nothing, the word
 * comes back, and the one door in the whole page opens.
 *
 * The layer fades on scroll like everything else, but it only becomes clickable
 * (and reachable by keyboard) once it is actually the thing on screen — a button
 * you cannot see should not be tabbable.
 */

const IN = [0.952, 0.994]

export default function FinalCta() {
  const layer = useRef()
  const inner = useRef()
  const btn = useRef()
  const flash = useRef()

  useEffect(() => {
    let raf = 0
    const last = { a: -1, live: -1 }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      const a = smootherstep(IN[0], IN[1], scroll.p)

      if (Math.abs(a - last.a) > 0.002) {
        last.a = a
        layer.current.style.opacity = a.toFixed(3)
        inner.current.style.transform = `translate3d(0, ${((1 - a) * 26).toFixed(2)}px, 0)`
      }

      const live = a > 0.62 ? 1 : 0
      if (live !== last.live) {
        last.live = live
        layer.current.dataset.live = String(live)
        layer.current.setAttribute('aria-hidden', live ? 'false' : 'true')
        btn.current.tabIndex = live ? 0 : -1
      }
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onEnter = (e) => {
    e.preventDefault()
    enterPlatform(flash.current)
  }

  return (
    <>
      <div className="cta" ref={layer} data-live="0" aria-hidden="true">
        <div className="cta__inner" ref={inner}>
          <p className="cta__word">KRISHIVEDA</p>
          <div className="cta__lines">
            <span>Understand.</span>
            <span>Diagnose.</span>
            <span>Grow.</span>
          </div>
          <a
            className="cta__btn"
            href={PLATFORM_URL}
            ref={btn}
            tabIndex={-1}
            onClick={onEnter}
          >
            <span>Explore Krishiveda</span>
            <svg width="24" height="8" viewBox="0 0 24 8" fill="none" aria-hidden="true">
              <path
                d="M0 4h21M17.4 0.6 21 4l-3.6 3.4"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="square"
              />
            </svg>
          </a>
          <span className="cta__note">
            {PLATFORM_READY
              ? 'Opening the paddy intelligence platform'
              : 'Platform in build · this door opens at launch'}
          </span>
        </div>
      </div>
      <div className="enterflash" ref={flash} />
    </>
  )
}
