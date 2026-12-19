import { useEffect, useRef } from 'react'
import { rigState } from '../three/CameraRig'
import { scroll } from '../lib/scroll'
import { smootherstep } from '../lib/math'
import { enterPlatform, PLATFORM_URL } from '../lib/navigate'

// The visible wordmark is behind the grain in WebGL. Keep a text
// equivalent here alongside the keyboard-accessible action.
const IN = [0.956, 0.986]

export default function FinalCta() {
  const layer = useRef()
  const btn = useRef()
  const flash = useRef()

  useEffect(() => {
    let raf = 0
    const last = { a: -1, live: -1 }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      const a = smootherstep(IN[0], IN[1], scroll.p) * smootherstep(0.925, 0.993, rigState.pullback)

      if (Math.abs(a - last.a) > 0.002) {
        last.a = a
        layer.current.style.opacity = a.toFixed(3)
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
        <div className="cta__inner">
          <p className="cta__word">KRISHIVEDA</p>
          <a
            className="cta__btn"
            href={PLATFORM_URL}
            ref={btn}
            tabIndex={-1}
            onClick={onEnter}
          >
            <span>Explore Now</span>
            <svg width="24" height="8" viewBox="0 0 24 8" fill="none" aria-hidden="true">
              <path
                d="M0 4h21M17.4 0.6 21 4l-3.6 3.4"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="square"
              />
            </svg>
          </a>
        </div>
      </div>
      <div className="enterflash" ref={flash} />
    </>
  )
}
