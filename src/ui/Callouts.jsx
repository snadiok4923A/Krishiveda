import { useEffect, useRef } from 'react'
import { addAfterEffect } from '@react-three/fiber'
import { CALLOUTS } from '../data/annotations'
import { readAnchor } from '../lib/anchors'
import { clamp } from '../lib/math'

/**
 * The annotation layer: a thin leader line drawn from a point on the 3D object
 * out to a small technical label.
 *
 * The projector inside the canvas writes CSS-pixel coordinates into the shared
 * `anchorScreen` map. Just after the same frame renders, this layer writes
 * transforms and attributes straight to the DOM — so annotations tracking a
 * moving camera cost exactly zero React renders.
 *
 * Leader lines are declared with `pathLength="1"`, which normalises the dash
 * pattern: one dashoffset value draws any line in, whatever its real length.
 */

const EDGE = 8 /* px kept between a label and the edge of the viewport */

// Anchor the annotations in two quiet columns. On portrait screens put
// the outer labels above and below the root fan to leave room for the fibres.
function nutrientLeader(c, view, ax, ay, width, height) {
  const { w, h } = view
  const { row, side } = c.nutrient
  const left = side === 'left'
  const dir = left ? -1 : 1
  const portrait = w / h <= 0.93
  const rowY = (portrait ? [0.272, 0.49, 0.716] : [0.234, 0.473, 0.747])[row] * h
  const edge = portrait ? Math.max(12, 0.045*w) : Math.min(0.184*w, 290)
  let tx = left ? edge : w - edge
  let x = left ? tx - width - 10 : tx + 10
  let y = rowY - height/2
  if (portrait) {
    const inset = left ? edge : edge + 16
    x = left ? inset : w - inset - width
    if (row !== 1) {
      tx = left ? inset : w - inset
      y = row === 0 ? rowY - height - 9 : rowY + 9
    } else {
      tx = left ? x + width + 6 : x - 6
    }
  }
  const elbow = portrait && row !== 1
    ? tx - dir * 0.095*w
    : ax + dir * Math.min(Math.abs(ay - rowY), Math.abs(tx - ax)*0.62)
  return { x, y, tx, ex: elbow, ey: rowY }
}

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

    // A separate rAF can paint the previous camera position during a zoom.
    const unsubscribe = addAfterEffect((now) => {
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
        const ax = e.x
        const ay = e.y
        const lw = cell.w || 200
        const lh = cell.h || 40
        let ex, ey, tx, lx, ly
        if (c.nutrient) {
          const pos = nutrientLeader(c, view, ax, ay, lw, lh)
          ex = pos.ex
          ey = pos.ey
          tx = pos.tx
          lx = pos.x
          ly = pos.y
        } else {
          const dx = Math.abs(c.lead[0]) * view.s
          const dy = c.lead[1] * view.s
          ex = ax + dir * dx * 0.56
          ey = ay + dy
          tx = ax + dir * dx
          lx = dir > 0 ? tx + 10 : tx - 10 - lw
          ly = dy < 0 ? ey - 9 - lh : ey + 9
        }

        cell.path.setAttribute(
          'd',
          `M${ax.toFixed(1)} ${ay.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${tx.toFixed(
            1
          )} ${ey.toFixed(1)}`
        )
        cell.path.style.strokeDashoffset = (1 - clamp(fade * 1.7, 0, 1)).toFixed(3)
        cell.g.style.opacity = fade.toFixed(3)

        /* dots shrink with distance, so a far anchor reads as far away */
        const ds = c.nutrient ? (view.w < 700 ? 1.34 : 1.72) : clamp(2.1 / Math.max(e.depth, 0.35), 0.86, 1.3)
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
        lx += (1 - clamp(fade * 1.2, 0, 1)) * dir * -7
        lx = clamp(lx, EDGE, Math.max(EDGE, view.w - lw - EDGE))
        ly = clamp(ly, EDGE, Math.max(EDGE, view.h - lh - EDGE))
        cell.label.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`
        cell.label.style.opacity = fade.toFixed(3)
      }
    })

    return () => {
      unsubscribe()
      window.removeEventListener('resize', invalidate)
    }
  }, [])
  return (
    <div className="callouts" aria-hidden="true">
      <svg className="callouts__svg">
        {CALLOUTS.map((c, i) => (
          <g
            key={c.id}
            className={c.nutrient ? 'co-g co-g--uptake' : 'co-g'}
            data-accent={c.accent}
            style={{ opacity: 0, visibility: 'hidden', '--flow': c.nutrient?.color }}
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
          className={`co${c.variant === 'node' ? ' co--node' : ''}${c.nutrient ? ' co--uptake' : ''}`}
          data-side={c.side}
          data-accent={c.accent}
          style={{ visibility: 'hidden', '--flow': c.nutrient?.color }}
          ref={put(i, 'label')}
        >
          {c.code ? <span className="co__code">{c.code}</span> : null}
          <span className="co__label">
            {c.nutrient && <span className="co__symbol">{c.nutrient.sym}</span>}
            {c.label}
          </span>
          {c.text ? <span className="co__text">{c.text}</span> : null}
          {c.meta ? <span className="co__meta">{c.meta}</span> : null}
        </div>
      ))}
    </div>
  )
}

