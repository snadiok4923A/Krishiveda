import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { NUTRIENTS, TEXT_BLOCKS } from '../data/story'
import { scroll } from '../lib/scroll'
import BotTitle from './BotTitle'

/**
 * The editorial layer. Every text block is placed on one paused GSAP timeline of
 * duration 1, so `tl.progress(scroll.p)` is the only thing driving it — the same
 * pure-function-of-scroll rule the 3D scene follows, which is why the words
 * un-write themselves exactly when the page is scrolled back up.
 *
 * Opacity animates on the positioned element, movement on an inner wrapper: the
 * layout variants centre themselves with CSS transforms and GSAP would overwrite
 * them.
 */

const lines = (text) =>
  text.split('\n').map((line, i, all) => (
    <span key={i}>
      {line}
      {i < all.length - 1 ? <br /> : null}
    </span>
  ))

const FEATURES = [
  ['01 / Crop intelligence', 'Identify rice diseases from photos, compare rice varieties and ask AI Doctor.'],
  ['02 / Farm planning', 'Explore local weather forecasts and estimate fertilizer needs.'],
  ['03 / Market insight', 'Follow crop market prices to make informed farming decisions.'],
]

function HeroSummary({ entered }) {
  const panel = useRef(null)
  useEffect(() => {
    const el = panel.current
    let raf
    let x = -10000, y = -10000
    let previous = ''
    function move(event) {
      if (event.pointerType === 'touch') return
      x = event.clientX
      y = event.clientY
    }
    function leave() { x = y = -10000 }
    function tick() {
      const active = entered && scroll.target < 0.003 && scroll.p < 0.003 && window.scrollY < 8
      const rect = el.getBoundingClientRect()
      const inside = active && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
      const key = [active, inside, x, y, rect.width, rect.height].join(',')
      if (key !== previous) {
        el.dataset.active = String(active)
        el.dataset.reveal = String(inside)
        el.style.setProperty('--spot-x', (x - rect.left) + 'px')
        el.style.setProperty('--spot-y', (y - rect.top) + 'px')
        previous = key
      }
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true, capture: true })
    window.addEventListener('blur', leave)
    document.documentElement.addEventListener('pointerleave', leave)
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move, true)
      window.removeEventListener('blur', leave)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [entered])
  const content = () => FEATURES.map(([title, body]) => (
    <div className="hero-summary__item" key={title}>
      <h3>{title}</h3><p>{body}</p>
    </div>
  ))
  return (
    <aside className="hero-summary" ref={panel} data-active="false" aria-label="Explore Krishiveda features">
      <div className="hero-summary__reveal">{content()}</div>
    </aside>
  )
}

export default function Overlay({ entered }) {
  const outer = useRef([])
  const inner = useRef([])

  useEffect(() => {
    const tl = gsap.timeline({ paused: true })
    tl.to({}, { duration: 1 }, 0) /* spine: fixes the timeline length at 1 */

    TEXT_BLOCKS.forEach((b, i) => {
      const o = outer.current[i]
      const n = inner.current[i]
      if (!o || !n) return

      if (b.in) {
        gsap.set(o, { opacity: 0 })
        gsap.set(n, { y: 30 })
        tl.to(o, { opacity: 1, duration: b.in[1] - b.in[0], ease: 'power1.out' }, b.in[0])
        tl.to(n, { y: 0, duration: b.in[1] - b.in[0], ease: 'power2.out' }, b.in[0])
      } else {
        /* the hero is already on screen when the preloader lifts */
        gsap.set(o, { opacity: 1 })
        gsap.set(n, { y: 0 })
      }

      tl.to(o, { opacity: 0, duration: b.out[1] - b.out[0], ease: 'power1.in' }, b.out[0])
      tl.to(n, { y: -26, duration: b.out[1] - b.out[0], ease: 'power1.in' }, b.out[0])
    })

    let raf = requestAnimationFrame(function loop() {
      raf = requestAnimationFrame(loop)
      tl.progress(scroll.p)
    })

    return () => {
      cancelAnimationFrame(raf)
      tl.kill()
    }
  }, [])

  return (
    <div className="overlay">
      <HeroSummary entered={entered} />
      {TEXT_BLOCKS.map((b, i) => (
        <div
          key={b.id}
          data-scene={b.id}
          className={`block block--${b.layout}`}
          ref={(el) => {
            outer.current[i] = el
          }}
        >
          <div
            ref={(el) => {
              inner.current[i] = el
            }}
          >
            {b.kicker ? (
              <p className="block__kicker">
                <span>{b.kicker}</span>
              </p>
            ) : null}
            {b.id === 'hero' ? (
              <BotTitle active={entered}>{b.title}</BotTitle>
            ) : (
              <h2 className={`block__title${b.titleSm ? ' block__title--sm' : ''}`}>
                {lines(b.title)}
              </h2>
            )}
            {b.body ? <p className="block__body">{b.body}</p> : null}
            {b.id === 'roots' && (
              <ul className="uptake-description" aria-label="Water and nutrients moving from root tips to the plant">
                {NUTRIENTS.map(n => <li key={n.sym}>{n.name} ({n.sym}) — {n.note}</li>)}
              </ul>
            )}
            {b.sub ? <p className="block__sub">{b.sub}</p> : null}
            {b.rule ? <span className="block__rule" /> : null}
          </div>
        </div>
      ))}
    </div>
  )
}
