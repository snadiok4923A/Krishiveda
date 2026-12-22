import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import HarvestMark from './HarvestMark'

/**
 * The first thing anyone sees. It holds the word while the scene compiles its
 * shaders and builds its geometry, then hands over to the field.
 *
 * The bar tracks real readiness at the end (it snaps to full the moment the
 * canvas has rendered its first frame) with an eased ramp before that, because
 * procedural geometry gives no incremental progress to report.
 */
export default function Preloader({ ready, onDone }) {
  const fill = useRef()
  const value = useRef({ v: 0 })
  const ramp = useRef(null)
  const [done, setDone] = useState(false)

  const paint = () => {
    if (fill.current) fill.current.style.width = `${value.current.v * 100}%`
  }

  useEffect(() => {
    ramp.current = gsap.to(value.current, {
      v: 0.82,
      duration: 2.5,
      ease: 'power1.out',
      onUpdate: paint,
    })
    return () => ramp.current && ramp.current.kill()
  }, [])

  useEffect(() => {
    if (!ready) return undefined
    if (ramp.current) ramp.current.kill()
    const tl = gsap.timeline()
    tl.to(value.current, { v: 1, duration: 0.55, ease: 'power2.out', onUpdate: paint })
      .add(() => { setDone(true); onDone && onDone() }, '+=0.3')
    return () => tl.kill()
  }, [ready, onDone])

  return (
    <div className="preloader" data-done={done ? '1' : '0'} aria-hidden={done}>
      <div className="preloader__inner">
        {!done && <HarvestMark />}
        <p className="preloader__word">KRISHIVEDA</p>
        <div className="preloader__bar">
          <i ref={fill} />
        </div>
        <span className="preloader__sub">
          {ready ? 'Field ready' : 'Growing the field'}
        </span>
      </div>
    </div>
  )
}
