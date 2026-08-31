import gsap from 'gsap'

/**
 * The one outward-facing action in the whole intro.
 *
 * The main Krishiveda platform does not exist yet, so the destination is a
 * single build-time variable: set `VITE_APP_URL` and the button leaves for the
 * real app, otherwise it heads for the `/app` route this site will later own.
 * `PLATFORM_READY` is false in the second case so the UI can say so honestly
 * instead of pretending the door is already open.
 */

export const PLATFORM_URL = import.meta.env.VITE_APP_URL || '/app'
export const PLATFORM_READY = Boolean(import.meta.env.VITE_APP_URL)

export function enterPlatform(flashEl) {
  const go = () => {
    window.location.href = PLATFORM_URL
  }

  if (!flashEl) {
    go()
    return
  }

  /* a short bloom of daylight — the field opening up as the platform loads */
  gsap
    .timeline()
    .to(flashEl, { opacity: 1, duration: 0.44, ease: 'power2.in' })
    .add(go)
    /* only ever seen if the navigation is blocked or slow */
    .to(flashEl, { opacity: 0, duration: 1.1, ease: 'power2.out' }, '+=0.35')
}
