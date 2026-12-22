import gsap from 'gsap'
import { botVoice } from './botVoice'

const clamp = (v, min, max) => Math.max(min, Math.min(v, max))
const ease = t => t * t * (3 - 2 * t)
const arc = t => 4 * t * (1 - t)
const reactions = new Set(['joy', 'watch', 'ouch', 'cry'])
const hiding = new Set(['run', 'duck', 'hide', 'peek'])

export function animateBot(stage, title) {
  const bot = stage.querySelector('button')
  const body = bot.querySelector('.bot-body')
  const eyes = bot.querySelector('.bot-eyes')
  const gaze = bot.querySelector('.bot-gaze')
  const aerials = bot.querySelector('.bot-aerials')
  const brand = document.querySelector('.hud__brand')
  const hero = title.closest('.block--hero')
  const overlay = title.closest('.overlay')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const voice = botVoice()
  const events = new AbortController()
  const listen = (node, type, action) => node.addEventListener(type, action, { signal: events.signal })

  let size, rise, clearance, left, floor, letters
  let dock, docked = false, travel = 0
  let index = 0, direction = 1
  let x = 0, y = 0, fromX = 0, fromY = 0
  let angle = 0, fromAngle = 0, lookX = 0, lookY = 0
  let state, elapsed, duration, active = false
  let cursor = null, contact = null, press = null
  let hits = 0, lastHit = 0, distressed = false, leaving = false
  let dragged = false

  // Read the actual glyph advances once per layout, including webfont changes.
  function measure() {
    const box = title.getBoundingClientRect()
    const font = parseFloat(getComputedStyle(title).fontSize)
    const ledge = (box.height - font) / 2 + font * .115
    left = box.left
    // The hero's inner wrapper moves up as it fades. Its parent stays put.
    floor = (hero?.getBoundingClientRect().top ?? box.top) + ledge
    const range = document.createRange()
    const oldWidth = letters?.at(-1)
    letters = Array.from(title.textContent, (_, i) => {
      range.setStart(title.firstChild, i)
      range.setEnd(title.firstChild, i + 1)
      const r = range.getBoundingClientRect()
      return r.left + r.width / 2 - left
    })
    const header = document.querySelector('.hud__chapter')?.getBoundingClientRect().bottom || 0
    const room = Math.max(26, floor - header - 3)
    const oldSize = size
    size = Math.min(Math.max(34, font * .91), room * .94, 128)
    clearance = room - size * .83
    rise = Math.min(size * .53, clearance)
    stage.style.setProperty('--size', size + 'px')
    if (brand) {
      const bounds = brand.getBoundingClientRect()
      const width = Math.min(size * .7, clamp(Math.min(innerWidth * .032, innerHeight * .05), 23, 44))
      // Allow for the rotating antennae and the rising music notes, too.
      dock = {
        left: bounds.left + width / 2,
        span: Math.min(bounds.width, Math.max(130, width * 4.5)) - width,
        floor: bounds.bottom + width * 1.43 + 5,
        scale: width / size,
      }
      overlay.style.setProperty('--bot-clearance', Math.ceil(dock.floor + 12) + 'px')
    }
    if (!oldWidth || !state) {
      x = letters[index]
    } else {
      const scale = letters.at(-1) / oldWidth
      x *= scale
      fromX *= scale
      y *= size / oldSize
      fromY *= size / oldSize
      if (contact) contact.lift *= size / oldSize
      if (motion.matches) paint(0)
    }
  }

  function enter(next, seconds = Infinity) {
    state = next
    elapsed = 0
    duration = seconds
    fromX = x
    fromY = y
    fromAngle = angle % 360
    if (Math.abs(fromAngle) > 180) fromAngle -= Math.sign(fromAngle) * 360
    bot.dataset.action = state
    bot.dataset.mood = state
    bot.toggleAttribute('data-left', x > letters.at(-1) / 2)
    if (['ouch', 'laugh', 'sing'].includes(state)) voice.play(state)
  }

  function nearest() {
    return letters.reduce((best, center, i) =>
      Math.abs(center - x) < Math.abs(letters[best] - x) ? i : best, 0)
  }

  function nextHop() {
    if (index === 0) direction = 1
    if (index === letters.length - 1) direction = -1
    const flip = direction > 0 ? index === 3 : index === letters.length - 4
    index += direction * (flip ? 2 : 1)
    enter(flip ? 'flip' : 'hop', flip ? .88 : .58)
  }

  function resume() {
    contact = null
    distressed = leaving = false
    hits = 0
    index = nearest()
    if (motion.matches) enter('rest')
    else enter('return', .46)
  }

  function advance() {
    switch (state) {
      case 'hop':
      case 'flip':
        if (index === 0 || index === letters.length - 1) enter('laugh', 1.32)
        else if (index === (direction > 0 ? 2 : letters.length - 3)) enter('sing', 2.05)
        else enter('rest', .14)
        break
      case 'joy':
      case 'ouch':
      case 'cry':
        if (distressed && !motion.matches) {
          const step = x > letters.at(-1) / 2 ? -2 : 2
          index = clamp(nearest() + step, 0, letters.length - 1)
          enter('run', .52)
        } else if (leaving) resume()
        else enter('watch')
        break
      case 'run': enter('duck', .31); break
      case 'duck': enter('hide', .69); break
      case 'hide': enter('peek', 1.45); break
      case 'peek':
        if (leaving) resume()
        else enter('hide', 1.2 + Math.random() * 1.65)
        break
      case 'return': enter('rest', .45); break
      default: nextHop()
    }
  }

  function paint(dt) {
    const t = Math.min(1, elapsed / duration)
    let squash = 0
    angle = 0
    y = 0
    if (state === 'hop' || state === 'flip' || state === 'return' || state === 'run') {
      const running = state === 'run'
      const u = running ? t * 2 % 1 : t
      const air = clamp((u - .09) / .82, 0, 1)
      const flip = state === 'flip'
      x = fromX + (letters[index] - fromX) * (running ? ease(t) : ease(air))
      y = Math.min(clearance, fromY * (1 - ease(t)) + rise * arc(air) * (flip ? 1 : running ? .52 : .68))
      angle = direction * (flip ? 360 * ease(air) : 9 * Math.sin(air * Math.PI * 2))
      if (running) angle = 15 * Math.sign(x - fromX) * arc(t)
      squash = .1 * (Math.sin(Math.PI * clamp(u / .14, 0, 1)) + Math.sin(Math.PI * clamp((u - .86) / .14, 0, 1)))
    } else if (state === 'laugh' || state === 'sing') {
      const song = state === 'sing'
      const beat = Math.sin(t * Math.PI * (song ? 6 : 4))
      y = rise * (song ? .16 : .31) * beat * beat
      angle = (song ? 9 : 4) * beat
      squash = .06 * beat
    } else if (reactions.has(state)) {
      const settle = 1 - ease(Math.min(1, elapsed * 5))
      const cry = state === 'cry'
      const jump = cry ? Math.abs(Math.sin(t * Math.PI * 3)) : arc(Math.min(1, t * 1.6))
      // Keep the bot under the pointer even if it was caught mid-flip.
      const lift = contact?.lift ?? 0
      y = Math.min(clearance, lift + (fromY - lift) * settle + jump * rise * (cry ? .64 : .44))
      angle = fromAngle * settle + (cry ? 9 * Math.sin(t * 32) : -7 * jump)
    } else if (hiding.has(state)) {
      const depth = size * .9
      y = -depth
      if (state === 'duck') y *= ease(t)
      if (state === 'peek') {
        const peek = ease(Math.min(1, Math.min(t, 1 - t) * 4.6))
        y += size * .69 * peek
        angle = (index > 4 ? -8 : 8) * peek
      }
    }
    if (motion.matches) {
      y = angle = squash = 0
      x = letters[0]
    }

    const dx = cursor ? cursor.x - left - x : 0
    const dy = cursor ? cursor.y - floor + y + size * .32 : 0
    const length = Math.hypot(dx, dy, size * .75)
    const follow = motion.matches ? 0 : 1 - Math.exp(-14 * dt)
    lookX += (7 * dx / length - lookX) * follow
    lookY += (5 * dy / length - lookY) * follow
    gaze.setAttribute('transform', `translate(${lookX} ${lookY})`)
    const blink = motion.matches ? 1 : clamp(Math.abs(performance.now() % 3650 - 1850) / 105, .09, 1)
    eyes.style.transform = `scaleY(${blink})`
    aerials.style.transform = `scaleY(${1 - squash * 1.5})`
    body.style.transform = `rotate(${angle}deg) scale(${1 + squash},${1 - squash})`
    // Remap the same hop to a shorter path below the brand. Keep its phase
    // through the move, even if the user reverses direction halfway through.
    let center = left + x
    let baseline = floor
    let scale = 1
    let lift = y
    if (dock && travel > 0) {
      const mix = ease(travel)
      const fraction = (x - letters[0]) / (letters.at(-1) - letters[0])
      center += (dock.left + dock.span * fraction - center) * mix
      baseline += (dock.floor - baseline) * mix
      scale += (dock.scale - 1) * mix
      lift *= 1 - .4 * mix
    }
    stage.style.transform = `translate3d(${center - size / 2}px,${baseline - size}px,0) scale(${scale})`
    bot.style.transform = `translateY(${-lift}px)`
  }

  function tick(_, delta) {
    const dt = Math.min(.15, delta / 1000)
    // Home can reach scrollY=0 before the smooth-scrolling title reappears.
    const moving = travel !== Number(docked) && (docked || hero?.style.opacity !== '0')
    if (moving) {
      travel = motion.matches ? Number(docked) : clamp(travel + (docked ? 1 : -1) * dt / .56, 0, 1)
      if (!travel) stage.inert = false
    }
    if (motion.matches && duration === Infinity && !moving) return
    elapsed += dt
    paint(dt)
    if (elapsed >= duration) advance()
  }

  function greet(event) {
    if (stage.inert || hiding.has(state) || reactions.has(state)) return
    voice.stop()
    contact = { x: event.clientX, y: event.clientY, lift: Math.max(0, y) }
    leaving = false
    enter('joy', .75)
  }

  function point(event) {
    if (stage.inert || !event.isPrimary) return
    const px = event.clientX, py = event.clientY
    cursor = { x: px, y: py }
    const near = Math.hypot(px - left - x, py - floor + y + size * .42) < size * .68
    if (near && !contact) greet(event)
    if (!contact) return
    if (!hiding.has(state) && (event.buttons & 1)) {
      if (!press && near) press = { x: px, y: py, distance: 0 }
      if (press) {
        press.distance += Math.hypot(px - press.x, py - press.y)
        press.x = px
        press.y = py
        if (press.distance > 6) {
          dragged = true
          if (state !== 'cry') enter('cry', 1.06)
          if (press.distance > size * 2.15) distressed = true
        }
      }
    }
    leaving = Math.hypot(px - contact.x, py - contact.y) > Math.max(76, size * 1.65) && !near
    if (leaving && (state === 'watch' || state === 'hide' || state === 'peek') && !press) resume()
  }

  function down(event) {
    if (stage.inert || !event.isPrimary || event.button !== 0 || hiding.has(state)) return
    greet(event)
    dragged = false
    press = { id: event.pointerId, x: event.clientX, y: event.clientY, distance: 0 }
    bot.setPointerCapture(event.pointerId)
  }

  function release(event) {
    if (stage.inert || !event.isPrimary) return
    press = null
    if (event.pointerType !== 'mouse' || event.type === 'pointercancel') {
      cursor = null
      leaving = true
    }
    if (state === 'watch' && leaving) resume()
  }

  function click(event) {
    if (stage.inert || hiding.has(state) || state === 'cry' || (dragged && event.detail)) return
    voice.unlock()
    if (!contact) contact = { x: left + x, y: floor - size * .4, lift: y }
    if (event.detail === 0) leaving = true
    const now = performance.now()
    hits = now - lastHit < 1800 ? hits + 1 : 1
    lastHit = now
    if (hits >= 3) {
      distressed = true
      enter('cry', 1.06)
    } else {
      if (state === 'ouch') {
        for (const animation of bot.querySelector('.bot-bubble').getAnimations()) animation.currentTime = 0
      }
      enter('ouch', .9)
    }
  }

  function sync() {
    const visible = !document.hidden
    const away = Boolean(dock && window.scrollY > 1)
    if (visible === active && away === docked) return
    docked = away
    if (!active) travel = Number(docked)
    stage.inert = !visible || docked || travel > 0
    if (stage.inert) {
      if (press?.id != null && bot.hasPointerCapture(press.id)) bot.releasePointerCapture(press.id)
      press = cursor = null
      lookX = lookY = 0
      if (contact) {
        voice.stop()
        resume()
      }
    }
    if (visible === active) return
    active = visible
    if (active) {
      measure()
      paint(0)
      gsap.ticker.add(tick)
    } else {
      gsap.ticker.remove(tick)
      voice.stop()
    }
  }

  function reset() {
    voice.stop()
    contact = press = cursor = null
    hits = index = lookX = lookY = angle = y = 0
    distressed = leaving = dragged = false
    direction = 1
    travel = Number(docked)
    stage.inert = docked || document.hidden
    x = letters[0]
    enter('rest', motion.matches ? Infinity : 1)
    paint(0)
  }

  measure()
  reset()
  listen(motion, 'change', reset)
  listen(bot, 'pointerenter', greet)
  listen(bot, 'pointerdown', down)
  listen(bot, 'click', click)
  listen(window, 'pointermove', point)
  listen(window, 'pointerup', release)
  listen(window, 'pointercancel', release)
  listen(document.documentElement, 'pointerleave', () => {
    if (stage.inert) return
    cursor = null
    leaving = true
    if (state === 'watch' || state === 'hide') resume()
  })
  listen(window, 'scroll', sync)
  listen(document, 'visibilitychange', sync)
  listen(window, 'resize', measure)
  const observer = new ResizeObserver(measure)
  observer.observe(title)
  if (hero) observer.observe(hero)
  if (brand) observer.observe(brand)
  sync()
  return () => {
    events.abort()
    observer.disconnect()
    overlay?.style.removeProperty('--bot-clearance')
    gsap.ticker.remove(tick)
    voice.dispose()
  }
}
