import { useCallback, useEffect, useMemo, useState } from 'react'
import { TRACK_HEIGHT } from './data/timeline'
import Experience from './three/Experience'
import Preloader from './ui/Preloader'
import Hud from './ui/Hud'
import Overlay from './ui/Overlay'
import HarvestMark from './ui/HarvestMark'
import Callouts from './ui/Callouts'
import FinalCta from './ui/FinalCta'
import { detectQuality, supportsWebGL } from './lib/device'
import { initScroll, destroyScroll, getLenis } from './lib/scroll'
import { PLATFORM_URL } from './lib/navigate'

/**
 * The shell.
 *
 * Everything visible is a fixed layer; the only thing with height is
 * `#scroll-track`, which defines the travel distance for the
 * master ScrollTrigger to read. Scrolling is held until the preloader lifts so
 * the journey can never start half-way through.
 */

function Fallback() {
  return (
    <div className="fallback">
      <div>
        <h1><HarvestMark interactive />KRISHIVEDA</h1>
        <p>Rice crop health and farm planning</p>
        <a className="cta__btn" href={PLATFORM_URL}>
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
  )
}

export default function App() {
  const capable = useMemo(() => supportsWebGL(), [])
  const profile = useMemo(() => (capable ? detectQuality() : null), [capable])
  const [painted, setPainted] = useState(false)
  const [entered, setEntered] = useState(false)

  const onReady = useCallback(() => setPainted(true), [])
  const onDone = useCallback(() => setEntered(true), [])

  useEffect(() => {
    if (!capable) return undefined
    initScroll({ reducedMotion: Boolean(profile.reducedMotion) })
    const lenis = getLenis()
    if (lenis) lenis.stop()
    return () => destroyScroll()
  }, [capable, profile])

  useEffect(() => {
    if (!entered) return
    const lenis = getLenis()
    if (lenis) lenis.start()
  }, [entered])

  if (!capable) return <Fallback />

  return (
    <>
      <div className="kv-stage">
        <Experience profile={profile} onReady={onReady} />
      </div>

      <div id="scroll-track" style={{ height: TRACK_HEIGHT }} />

      <Overlay entered={entered} />
      <Callouts />
      <Hud ready={entered} />

      <div className="kv-vignette" />
      <FinalCta />

      <Preloader ready={painted} onDone={onDone} />
    </>
  )
}
