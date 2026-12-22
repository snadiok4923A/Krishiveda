import { useEffect, useRef } from 'react'
import { addAfterEffect } from '@react-three/fiber'
import { CALLOUTS } from '../data/annotations'
import { readAnchor } from '../lib/anchors'
import { clamp } from '../lib/math'

// Keep text in stable columns. Only the two segments and their small end
// ring follow the projected point on the moving plant.
const grainHeight = { hull: 0.24, endosperm: 0.577, bran: 0.64, germ: 0.72 }
const smallGrainHeight = { hull: 0.175, endosperm: 0.566, bran: 0.653, germ: 0.715 }
const shootHeight = { culm: 0.68, tiller: 0.52, panicle: 0.58, paddy: 0.39, flag: 0.43 }

function layout(c, view, ax, ay, width, height, cell) {
  const { w, h } = view
  const left = c.side === 'left'
  const portrait = w / h <= (c.group === 'dna' ? 1.2 : 0.93)
  const shoot = c.group === 'shoot'
  const inset = Math.max(13, (portrait ? 0.04 : 0.055) * w) + (left ? 0 : 12)
  let x, y, tx, ey
  if (portrait && c.group === 'grain') {
    // Lead from the outside edges so the text stays clear of the lattice.
    x = left ? inset : w - inset - width
    ey = h * smallGrainHeight[c.id]
    // Reserve room for the chapter, wordmark and button on short phones.
    if (c.id === 'hull') ey = Math.max(ey, 67 + height)
    if (c.id === 'endosperm') ey = Math.max(ey, 0.494 * h + 6 + height)
    if (c.id === 'germ') ey = Math.min(ey, 0.81 * h - 6 - height)
    const below = c.id === 'germ' || c.id === 'bran'
    y = below ? ey + 6 : ey - height - 6
    tx = left ? x : x + width
  } else if (shoot && portrait) {
    // The lower shoot is in view during the last two steps. During the
    // close-up of the panicle the empty space is above it instead.
    const lower = c.id === 'culm' || c.id === 'tiller'
    x = left ? inset : w - inset - width
    ey = h * (lower ? 0.78 : 0.255)
    y = lower ? ey + 9 : ey - height - 9
    tx = left ? x : x + width
  } else if (portrait && (c.nutrient || (c.group === 'dna' && c.row !== 1))) {
    // On phones, run the line along the outside of the text. This leaves
    // room for the note even when the plant fills the width of the screen.
    const upper = c.row < 2
    x = left ? inset : w - inset - width
    if (c.nutrient) ey = h * [0.30, 0.503, 0.693][c.row]
    else ey = h * (upper ? 0.40 : 0.81)
    tx = left ? x : x + width
    y = upper ? ey - height - 7 : ey + 7
  } else {
    let edge = 0.285
    if (c.group === 'grain') {
      edge = Math.max(0.255, 0.5 - 0.51 * h / w)
      // The section is on the basal end of the tilted grain.
      ey = h * grainHeight[c.id]
    } else if (c.group === 'dna') {
      edge = portrait ? 0.29 : (left ? 0.448 : 0.187)
      ey = h * (portrait ? 0.605 : 0.19 + 0.305 * c.row)
    } else if (c.nutrient) {
      edge = Math.max(0.23, 0.5 - 0.5 * h / w)
      ey = h * (0.226 + 0.247 * c.row)
      // Short landscape phones need space below the bot and between wrapped notes.
      if (left && h <= 500) ey = Math.max(ey, 80 + 66 * c.row + height / 2)
    } else {
      edge = c.id === 'flag' ? 0.225 : 0.275
      ey = h * shootHeight[c.id]
    }
    const gap = portrait ? 6 : 11
    const lineEnd = Math.max(width + inset + gap, w * edge)
    tx = left ? lineEnd : w - lineEnd
    x = left ? tx - gap - width : tx + gap
    y = ey - height / 2
  }
  const bend = Math.min(Math.abs(ay - ey), Math.abs(tx - ax) * 0.67)
  const ex = ax + Math.sign(tx - ax) * bend
  cell.path.setAttribute('d', `M${ax.toFixed(1)} ${ay.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}H${tx.toFixed(1)}`)
  cell.pin.setAttribute('transform', `translate(${ax.toFixed(1)} ${ay.toFixed(1)})`)
  cell.label.style.transform = `translate3d(${x.toFixed(1)}px,${clamp(y, 8, h - height - 8).toFixed(1)}px,0)`
}

export default function Callouts() {
  const cells = useRef([])
  const put = (i, key) => (el) => {
    const c = cells.current[i] || (cells.current[i] = {})
    c[key] = el
  }

  useEffect(() => {
    const view = { w: window.innerWidth, h: window.innerHeight }
    let stale = true
    const invalidate = () => { stale = true }
    window.addEventListener('resize', invalidate)
    document.fonts?.ready.then(invalidate)

    // Read dimensions after resize or a font swap, never in the animation loop.
    const unsubscribe = addAfterEffect(() => {
      if (stale) {
        view.w = window.innerWidth
        view.h = window.innerHeight
        for (const cell of cells.current) {
          cell.w = cell.label.offsetWidth
          cell.h = cell.label.offsetHeight
        }
        stale = false
      }
      CALLOUTS.forEach((c, i) => {
        const cell = cells.current[i]
        const e = readAnchor(c.id)
        const fade = e?.front ? e.fade : 0
        const live = fade > 0.0025
        if (cell.live !== live) {
          cell.live = live
          cell.g.style.visibility = cell.label.style.visibility = live ? 'visible' : 'hidden'
          if (!live) cell.g.style.opacity = cell.label.style.opacity = '0'
        }
        if (!live) return
        layout(c, view, e.x, e.y, cell.w, cell.h, cell)
        cell.path.style.strokeDashoffset = Math.max(0, 1 - fade * 1.8).toFixed(3)
        cell.g.style.opacity = fade.toFixed(3)
        cell.label.style.opacity = Math.min(1, fade * 1.6).toFixed(3)
      })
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
          <g key={c.id} data-tone={c.tone} className={`co-g co-g--${c.nutrient ? 'uptake' : c.group}`} ref={put(i, 'g')}>
            <path pathLength="1" strokeDasharray="1" ref={put(i, 'path')} />
            <g ref={put(i, 'pin')}>
              <circle className="co-anchor" r="3.2" />
              <circle className="co-core" r="0.95" />
            </g>
          </g>
        ))}
      </svg>
      {CALLOUTS.map((c, i) => (
        <div
          key={c.id}
          className={`co co--${c.nutrient ? 'uptake' : c.group}`}
          data-part={c.id}
          data-side={c.side}
          data-row={c.row}
          ref={put(i, 'label')}
        >
          {c.code && <span className="co__code">{c.code}</span>}
          <span className="co__label">
            {c.nutrient && <span className="co__symbol">{c.nutrient.sym}</span>}
            {c.label}
          </span>
          <span className="co__text">{c.text}</span>
        </div>
      ))}
    </div>
  )
}
