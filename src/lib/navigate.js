import gsap from 'gsap'

// Allow other builds to override the public farming platform.
export const PLATFORM_URL = import.meta.env.VITE_APP_URL || 'https://snadiok4923a.github.io/Agri_Dr/'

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
