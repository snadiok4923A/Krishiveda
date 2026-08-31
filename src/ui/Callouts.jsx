import { useEffect, useRef } from 'react'
import { CALLOUTS } from '../data/annotations'
import { readAnchor } from '../lib/anchors'
import { clamp } from '../lib/math'

/**
 * The annotation layer: a thin leader line drawn from a point on the 3D object
 * out to a small technical label.
 *
 * The projector inside the canvas writes CSS-pixel coordinates into the shared
 * `anchorScreen` map; this layer reads them in its own rAF loop and writes
 * transforms and attributes straight to the DOM — so 27 annotations tracking a
 * moving camera cost exactly zero React renders.
 *
 * Leader lines are declared with `pathLength="1"`, which normalises the dash
 * pattern: one dashoffset value draws any line in, whatever its real length.
 */

const EDGE = 8 /* px kept between a label and the edge of the viewport */

export default function Callouts() {
  const cells = useRef([])

  const put = (i, key) => (el) => {
    const c = cells.current[i] || (cells.current[i] = {})
    c[key] = el
  }

  useEffect(() => {
    const view = { w: window.innerWidth, h: window.innerHeight, s: 1 }
    let stale = true

    /* label boxes are static apart from resize and webfont swap */
    const measure = () => {
      view.w = window.innerWidth
      view.h = window.innerHeight
      view.s = view.w < 760 ? 0.6 : view.w < 1180 ? 0.82 : 1
      for (const c of cells.current) {
        if (!c || !c.label) continue
        c.w = c.label.offsetWidth
        c.h = c.label.offsetHeight
      }
      stale = false
    }

    const invalidate = () => {
      stale = true
    }
    window.addEventListener('resize', invalidate)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(invalidate)

    let raf = requestAnimationFrame(function loop(now) {
      raf = requestAnimationFrame(loop)
      if (stale) measure()
      const t = now * 0.001

      for (let i = 0; i < CALLOUTS.length; i++) {
        const c = CALLOUTS[i]
        const cell = cells.current[i]
        const e = readAnchor(c.id)
        if (!cell || !cell.label || !e) continue

        const fade = e.front ? e.fade : 0
        if (fade < 0.0025) {
          if (cell.live !== false) {
            cell.live = false
            cell.g.style.visibility = 'hidden'
            cell.label.style.visibility = 'hidden'
            cell.label.style.opacity = '0'
          }
          continue
        }
        if (!cell.live) {
          cell.live = true
          cell.g.style.visibility = 'visible'
          cell.label.style.visibility = 'visible'
        }

        /* anchor → elbow → horizontal run, the line ending where the text starts */
        const dir = c.side === 'left' ? -1 : 1
        const dx = Math.abs(c.lead[0]) * view.s
        const dy = c.lead[1] * view.s
        const ax = e.x
        const ay = e.y
        const ex = ax + dir * dx * 0.56
        const ey = ay + dy
        const tx = ax + dir * dx

        cell.path.setAttribute(
          'd',
          `M${ax.toFixed(1)} ${ay.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${tx.toFixed(
            1
          )} ${ey.toFixed(1)}`
        )
        cell.path.style.strokeDashoffset = (1 - clamp(fade * 1.7, 0, 1)).toFixed(3)
        cell.g.style.opacity = fade.toFixed(3)

        /* dots shrink with distance, so a far anchor reads as far away */
        const ds = clamp(2.1 / Math.max(e.depth, 0.35), 0.72, 1.3)
        const cx = ax.toFixed(1)
        const cy = ay.toFixed(1)
        cell.core.setAttribute('cx', cx)
        cell.core.setAttribute('cy', cy)
        cell.core.setAttribute('r', (1.5 * ds).toFixed(2))
        cell.ring.setAttribute('cx', cx)
        cell.ring.setAttribute('cy', cy)
        cell.ring.setAttribute('r', (3.7 * ds).toFixed(2))

        /* one slow ping per anchor — the only motion the HUD adds on its own */
        const pulse = (t * 0.4 + i * 0.137) % 1
        cell.halo.setAttribute('cx', cx)
        cell.halo.setAttribute('cy', cy)
        cell.halo.setAttribute('r', ((4.2 + 7 * pulse) * ds).toFixed(2))
        cell.halo.style.opacity = (0.6 * (1 - pulse) * (1 - pulse)).toFixed(3)
        /* the label sits just past the end of the run, above or below it */
        const lw = cell.w || 200
        const lh = cell.h || 40
        let lx = dir > 0 ? tx + 10 : tx - 10 - lw
        lx += (1 - clamp(fade * 1.2, 0, 1)) * dir * -7
        let ly = dy < 0 ? ey - 9 - lh : ey + 9
        lx = clamp(lx, EDGE, Math.max(EDGE, view.w - lw - EDGE))
        ly = clamp(ly, EDGE, Math.max(EDGE, view.h - lh - EDGE))
        cell.label.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`
        cell.label.style.opacity = fade.toFixed(3)
      }
    })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', invalidate)
    }
  }, [])
  return (
    <div className="callouts" aria-hidden="true">
      <svg className="callouts__svg">
        {CALLOUTS.map((c, i) => (
          <g
            key={c.id}
            className="co-g"
            data-accent={c.accent}
            style={{ opacity: 0, visibility: 'hidden' }}
            ref={put(i, 'g')}
          >
            <path pathLength="1" strokeDasharray="1" style={{ strokeDashoffset: 1 }} ref={put(i, 'path')} />
            <circle className="co-halo" r="6" ref={put(i, 'halo')} />
            <circle className="co-anchor" r="3.6" ref={put(i, 'ring')} />
            <circle className="co-core" r="1.5" ref={put(i, 'core')} />
          </g>
        ))}
      </svg>

      {CALLOUTS.map((c, i) => (
        <div
          key={c.id}
          className={`co${c.variant === 'node' ? ' co--node' : ''}`}
          data-side={c.side}
          data-accent={c.accent}
          style={{ visibility: 'hidden' }}
          ref={put(i, 'label')}
        >
          {c.code ? <span className="co__code">{c.code}</span> : null}
          <span className="co__label">{c.label}</span>
          {c.text ? <span className="co__text">{c.text}</span> : null}
          {c.meta ? <span className="co__meta">{c.meta}</span> : null}
        </div>
      ))}
    </div>
  )
}

