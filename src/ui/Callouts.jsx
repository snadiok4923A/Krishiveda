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

// Match the plant's short angled leaders, leaving room for the dense
// centre of the root fan. Portrait labels sit just above or below the tips.
function nutrientLeader(c, view, ax, ay, width, height) {
  const { w, h } = view
  const { row, side } = c.nutrient
  const left = side === 'left'
  const dir = left ? -1 : 1
  if (w / h <= 0.93) {
    const inset = Math.max(12, 0.045 * w) + (left ? 0 : 16)
    const x = left ? inset : w - inset - width
    const ey = [0.305, 0.49, 0.658][row] * h
    const y = [ey - height - 9, ey - height / 2, ey + 9][row]
    const tx = row === 1 ? (left ? x + width + 6 : x - 6) : (left ? inset : w - inset)
    const ex = row === 1
      ? ax + dir * Math.min(Math.abs(ay - ey), Math.abs(tx - ax) * 0.56)
      : tx - dir * 0.065 * w
    return { x, y, tx, ex, ey }
  }

  // Keep labels outside the fine laterals even as the camera pans across.
  const span = Math.min(w, 1.8 * h)
  const gap = span * (row === 1 ? 0.16 : 0.09)
  const edge = Math.max(width + 18, Math.min(w / 2 - 0.285 * span, (left ? ax : w - ax) - gap))
  const tx = left ? edge : w - edge
  const x = left ? tx - width - 10 : tx + 10
  const dy = Math.min(h * 0.067, 56, Math.abs(tx - ax) * 0.6)
  const ey = clamp(ay + [-1, -0.68, 1][row] * dy, 0.165 * h, 0.8 * h)
  const ex = ax + dir * Math.min(Math.abs(ay - ey), Math.abs(tx - ax) * 0.56)
  return { x, y: ey - height / 2, tx, ex, ey }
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
        if (c.group === 'grain') {
          // Stable per-side rows keep the type clear of the name and button.
          // Only the endpoints follow the rotating section.
          const upper = c.id === 'hull' || c.id === 'endosperm'
          const narrow = view.w / view.h < 0.9
          const radius = Math.min(view.w / 2 - lw - Math.max(14, view.w * 0.06),
            Math.min(0.26 * view.w, 0.52 * view.h))
          tx = view.w / 2 + dir * radius
          ey = view.h * (upper ? (narrow ? 0.215 : 0.24) : (narrow ? 0.703 : 0.68))
          ex = ax + (tx - ax) * 0.56
          lx = dir > 0 ? tx + 9 : tx - 9 - lw
          ly = ey - lh / 2
        } else if (c.group === 'dna') {
          // Keep a clear rail on each side of the helix, below portrait copy.
          const portrait = view.w / view.h < 0.9
          const inset = view.w * (portrait ? 0.08 : 0.065)
          tx = dir < 0 ? Math.max(lw + inset, view.w * (portrait ? 0.26 : 0.447))
            : Math.min(view.w - lw - inset, view.w * (portrait ? 0.74 : 0.81))
          ey = view.h * (portrait ? 0.42 + 0.18 * c.row : 0.21 + 0.28 * c.row)
          ex = ax + (tx - ax) * 0.54
          lx = dir > 0 ? tx + 7 : tx - 7 - lw
          ly = ey - lh / 2
        } else if (c.nutrient) {
          const pos = nutrientLeader(c, view, ax, ay, lw, lh)
          ex = pos.ex
          ey = pos.ey
          tx = pos.tx
          lx = pos.x
          ly = pos.y
        } else if (c.closeup && view.w / view.h < 0.75) {
          // During the portrait panicle close-up the clear space is above the grains.
          const margin = 0.06 * view.w
          lx = dir < 0 ? margin : view.w - margin - lw
          tx = lx + (dir < 0 ? 0.8 : 0.2) * lw
          ex = tx - dir * margin
          ey = view.h * 0.255
          ly = ey - lh - 8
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
        const ds = clamp(2.1 / Math.max(e.depth, 0.35), 0.86, c.nutrient ? 1 : 1.3)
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
            className={`co-g co-g--${c.nutrient ? 'uptake' : c.group}`}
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
          className={`co${c.variant === 'node' ? ' co--node' : ''} co--${c.nutrient ? 'uptake' : c.group}`}
          data-side={c.side}
          data-accent={c.accent}
          style={{ visibility: 'hidden' }}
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

