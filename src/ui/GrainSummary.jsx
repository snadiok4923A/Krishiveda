import { useEffect, useRef } from 'react'
import { scroll } from '../lib/scroll'

const ITEMS = [
  {
    index: '01',
    title: 'Crop Intelligence',
    text: 'Identify rice diseases from images, compare rice varieties, and receive AI-powered farming guidance.',
  },
  {
    index: '02',
    title: 'Smarter Cultivation',
    text: 'Access local weather forecasts, calculate fertilizer requirements, and make informed cultivation decisions.',
  },
  {
    index: '03',
    title: 'Market Intelligence',
    text: 'Explore agricultural market prices and make better decisions for your harvest.',
  },
]

/**
 * Cursor-lit editorial summary above the opening wordmark.
 *
 * Pointer events are read from window, never from the summary itself: the
 * overlay layer is pointer-events: none and the WebGL canvas sits behind it,
 * so an element-level listener never fires. The reveal is a CSS radial mask
 * driven by two custom properties; nothing re-renders React while the cursor
 * moves.
 */
export default function GrainSummary({ entered }) {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el || !entered) return undefined

    const box = { left: 0, top: 0, right: 0, bottom: 0 }
    const pointer = { x: 0, y: 0, present: false }
    const cur = { x: 0, y: 0, live: false, away: false }
    let dirty = true
    let raf = 0
    let last = 0

    const measure = () => {
      const r = el.getBoundingClientRect()
      box.left = r.left
      box.top = r.top
      box.right = r.right
      box.bottom = r.bottom
      dirty = false
    }

    /* Keep the copy inside the clear sky above the bot's highest hop. */
    const fit = () => {
      el.style.removeProperty('font-size')
      const natural = parseFloat(getComputedStyle(el).fontSize) || 13.5
      const title = document.querySelector('.block--hero .block__title')
      const hero = title?.closest('.block--hero')
      const header = document.querySelector('.hud__chapter')
      if (!title || !hero) {
        el.dataset.fit = 'ok'
        return
      }
      const boxRect = title.getBoundingClientRect()
      const font = parseFloat(getComputedStyle(title).fontSize)
      const ledge = (boxRect.height - font) / 2 + font * 0.115
      const floor = hero.getBoundingClientRect().top + ledge
      const headerBottom = header ? header.getBoundingClientRect().bottom : 0
      const room = Math.max(26, floor - headerBottom - 3)
      const size = Math.min(Math.max(34, font * 0.91), room * 0.94, 128)
      const clearance = room - size * 0.83
      const rise = Math.min(size * 0.53, clearance)
      const botTop = floor - size * (5 / 6) - rise
      const available = botTop - size * 0.12 - 24 - el.getBoundingClientRect().top
      const MIN = 9
      if (el.offsetHeight <= available) {
        el.dataset.fit = 'ok'
        return
      }
      el.style.fontSize = `${MIN}px`
      if (available <= 0 || el.offsetHeight > available) {
        el.dataset.fit = 'off'
        return
      }
      /* Shrink only as far as the clear space needs, and never below MIN. */
      let lo = MIN
      let hi = natural
      for (let i = 0; i < 8; i++) {
        const mid = (lo + hi) / 2
        el.style.fontSize = `${mid}px`
        if (el.offsetHeight <= available) lo = mid
        else hi = mid
      }
      el.style.fontSize = `${lo.toFixed(2)}px`
      el.dataset.fit = 'ok'
    }
    const invalidate = () => {
      dirty = true
    }

    const track = (e) => {
      if (e.pointerType === 'touch') return
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.present = true
    }
    const leaveWindow = () => {
      pointer.present = false
    }

    fit()
    measure()
    window.addEventListener('pointermove', track, { passive: true })
    window.addEventListener('pointerdown', track, { passive: true })
    document.documentElement.addEventListener('pointerleave', leaveWindow)
    document.documentElement.addEventListener('pointerenter', track)
    window.addEventListener('blur', leaveWindow)
    window.addEventListener('resize', invalidate)

    let observer
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(invalidate)
      observer.observe(el)
      if (el.parentElement) observer.observe(el.parentElement)
    }
    document.fonts?.ready.then(invalidate)

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.06, last ? (now - last) / 1000 : 0.016)
      last = now

      if (dirty) {
        fit()
        measure()
      }

      /* Leave the landing position: switch the effect off in the same frame. */
      const away =
        window.scrollY > 0.5 ||
        scroll.target > 0.0001 ||
        document.hidden

      const inside =
        !away &&
        pointer.present &&
        pointer.x >= box.left &&
        pointer.x <= box.right &&
        pointer.y >= box.top &&
        pointer.y <= box.bottom

      if (away !== cur.away) {
        cur.away = away
        el.dataset.away = away ? '1' : '0'
      }

      if (inside !== cur.live) {
        cur.live = inside
        el.dataset.live = inside ? '1' : '0'
        if (inside) {
          /* Start under the cursor so the light never sweeps in from an old spot. */
          cur.x = pointer.x
          cur.y = pointer.y
        }
      }

      if (away || !inside) return

      const follow = 1 - Math.exp(-26 * dt)
      cur.x += (pointer.x - cur.x) * follow
      cur.y += (pointer.y - cur.y) * follow
      el.style.setProperty('--mx', `${(cur.x - box.left).toFixed(1)}px`)
      el.style.setProperty('--my', `${(cur.y - box.top).toFixed(1)}px`)
    }

    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', track)
      window.removeEventListener('pointerdown', track)
      document.documentElement.removeEventListener('pointerleave', leaveWindow)
      document.documentElement.removeEventListener('pointerenter', track)
      window.removeEventListener('blur', leaveWindow)
      window.removeEventListener('resize', invalidate)
      observer?.disconnect()
    }
  }, [entered])

  return (
    <div ref={root} className="grain-summary" data-live="0" data-away="0" data-fit="ok">
      <p className="grain-summary__lead">Intelligence for Every Grain</p>
      <div className="grain-summary__grid">
        {ITEMS.map((item) => (
          <div className="grain-summary__item" key={item.index}>
            <p className="grain-summary__head">
              <span className="grain-summary__index">{item.index}</span>
              <span className="grain-summary__dash" aria-hidden="true">—</span>
              <span>{item.title}</span>
            </p>
            <p className="grain-summary__text">{item.text}</p>
          </div>
        ))}
      </div>
      <p className="grain-summary__close">
        From seed to harvest, Krishiveda brings science, technology and agriculture together.
      </p>
    </div>
  )
}
