import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { TEXT_BLOCKS, NUTRIENTS, LEGEND_WINDOW } from '../data/story'
import { scroll } from '../lib/scroll'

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

export default function Overlay() {
  const outer = useRef([])
  const inner = useRef([])
  const legend = useRef()
  const rows = useRef([])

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

    if (legend.current) {
      const L = LEGEND_WINDOW
      gsap.set(legend.current, { opacity: 0 })
      gsap.set(rows.current, { opacity: 0, y: 14 })
      tl.to(legend.current, { opacity: 1, duration: L.in[1] - L.in[0], ease: 'power1.out' }, L.in[0])
      tl.to(
        rows.current,
        {
          opacity: 1,
          y: 0,
          duration: (L.in[1] - L.in[0]) * 0.8,
          ease: 'power2.out',
          stagger: (L.in[1] - L.in[0]) * 0.12,
        },
        L.in[0]
      )
      tl.to(legend.current, { opacity: 0, duration: L.out[1] - L.out[0], ease: 'power1.in' }, L.out[0])
    }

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
            <h2 className={`block__title${b.titleSm ? ' block__title--sm' : ''}`}>
              {lines(b.title)}
            </h2>
            {b.body ? <p className="block__body">{b.body}</p> : null}
            {b.sub ? <p className="block__sub">{b.sub}</p> : null}
            {b.rule ? <span className="block__rule" /> : null}
            {b.data ? (
              <div className="block__data">
                {b.data.map((d) => (
                  <span key={d.k}>
                    {d.k}
                    <i>{d.v}</i>
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ))}

      <div className="legend" ref={legend}>
        {NUTRIENTS.map((n, i) => (
          <div
            className="legend__row"
            key={n.sym}
            ref={(el) => {
              rows.current[i] = el
            }}
          >
            <span className="legend__sym">{n.sym}</span>
            <div>
              <span className="legend__name">
                <i className="legend__dot" style={{ color: n.color }} />
                {n.name}
              </span>
              <p className="legend__note">{n.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
