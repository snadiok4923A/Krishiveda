/*
 * Master scroll engine.
 *
 * Lenis provides inertial smooth scrolling, GSAP's ticker drives it, and a
 * single ScrollTrigger reads the whole page as one 0 → 1 timeline. Everything
 * else in the experience (camera, plant, fog, particles, text) is a pure
 * function of `scroll.p`, which makes scrolling back up an exact reversal.
 */

import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { clamp, damp } from './math'
import { sceneProgress, trackProgress } from '../data/timeline'
import { CHAPTERS } from '../data/story'

gsap.registerPlugin(ScrollTrigger)

export const scroll = {
  /** scene progress mapped from page distance (already smoothed by Lenis) */
  target: 0,
  /** cinematically damped progress — the value the 3D scene reads */
  p: 0,
  /** scroll velocity in px/s */
  v: 0,
  /** -1 up, 1 down */
  dir: 1,
  chapter: 0,
  ready: false,
}

const chapterListeners = new Set()
let lenis = null
let masterST = null

export function onChapter(fn) {
  chapterListeners.add(fn)
  return () => chapterListeners.delete(fn)
}

function chapterAt(p) {
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    if (p >= CHAPTERS[i].at) return i
  }
  return 0
}

function tick(time, deltaMS) {
  if (lenis) lenis.raf(time * 1000)
  const dt = Math.min(deltaMS, 60) / 1000
  // Ease once for the whole shot. Limit only large jumps (Home, End or
  // dragging the scrollbar) so they still travel along the camera path.
  const next = damp(scroll.p, scroll.target, 6.5, dt)
  const maxStep = 1.5 * dt
  scroll.p += clamp(next - scroll.p, -maxStep, maxStep)
  const c = chapterAt(scroll.p)
  if (c !== scroll.chapter) {
    scroll.chapter = c
    chapterListeners.forEach((fn) => fn(c))
  }
}

export function initScroll({ reducedMotion = false } = {}) {
  if (lenis) return { lenis, st: masterST }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)

  lenis = new Lenis({
    duration: 1.25,
    lerp: reducedMotion ? 1 : 0.085,
    smoothWheel: !reducedMotion,
    syncTouch: false,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.5,
    gestureOrientation: 'vertical',
    autoRaf: false,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  masterST = ScrollTrigger.create({
    trigger: '#scroll-track',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      scroll.target = sceneProgress(self.progress)
      scroll.v = self.getVelocity()
      scroll.dir = self.direction
    },
  })

  scroll.ready = true
  requestAnimationFrame(() => ScrollTrigger.refresh())

  return { lenis, st: masterST }
}

export function destroyScroll() {
  gsap.ticker.remove(tick)
  if (masterST) masterST.kill()
  if (lenis) lenis.destroy()
  lenis = null
  masterST = null
  scroll.ready = false
}

/** Jump/animate to a normalised position on the master timeline. */
export function scrollToProgress(p, { immediate = false } = {}) {
  if (!lenis) return
  const max = document.documentElement.scrollHeight - window.innerHeight
  lenis.scrollTo(trackProgress(Math.max(0, Math.min(1, p))) * max, {
    immediate,
    duration: immediate ? 0 : 1.6,
  })
}

export function getLenis() {
  return lenis
}
