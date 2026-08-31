/* Small math / interpolation kit shared by the 3D scene and the DOM overlay. */

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)

export const lerp = (a, b, t) => a + (b - a) * t

export const invlerp = (a, b, v) => clamp((v - a) / (b - a || 1e-6))

export const smoothstep = (a, b, v) => {
  const t = invlerp(a, b, v)
  return t * t * (3 - 2 * t)
}

export const smootherstep = (a, b, v) => {
  const t = invlerp(a, b, v)
  return t * t * t * (t * (t * 6 - 15) + 10)
}

/** Frame-rate independent exponential approach. */
export const damp = (current, target, lambda, dt) =>
  lerp(current, target, 1 - Math.exp(-lambda * Math.min(dt, 0.1)))

export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Sample a keyframe track of [position, value] pairs with smooth easing
 * between stops. Tracks must be sorted by position.
 */
export function sampleTrack(track, p) {
  const n = track.length
  if (!n) return 0
  if (p <= track[0][0]) return track[0][1]
  if (p >= track[n - 1][0]) return track[n - 1][1]
  for (let i = 0; i < n - 1; i++) {
    const [p0, v0] = track[i]
    const [p1, v1] = track[i + 1]
    if (p <= p1) {
      const t = smootherstep(p0, p1, p)
      return lerp(v0, v1, t)
    }
  }
  return track[n - 1][1]
}

/** Same as sampleTrack but for [position, [x,y,z]] triples, writing into `out`. */
export function sampleVecTrack(track, p, out) {
  const n = track.length
  if (p <= track[0][0]) {
    out.set(track[0][1][0], track[0][1][1], track[0][1][2])
    return out
  }
  if (p >= track[n - 1][0]) {
    const v = track[n - 1][1]
    out.set(v[0], v[1], v[2])
    return out
  }
  for (let i = 0; i < n - 1; i++) {
    const [p0, a] = track[i]
    const [p1, b] = track[i + 1]
    if (p <= p1) {
      const t = smootherstep(p0, p1, p)
      out.set(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t))
      return out
    }
  }
  return out
}

/** Sample a [position, THREE.Color] track into `out` (a THREE.Color). */
export function sampleColorTrack(track, p, out) {
  const n = track.length
  if (p <= track[0][0]) return out.copy(track[0][1])
  if (p >= track[n - 1][0]) return out.copy(track[n - 1][1])
  for (let i = 0; i < n - 1; i++) {
    const [p0, a] = track[i]
    const [p1, b] = track[i + 1]
    if (p <= p1) {
      out.copy(a).lerp(b, smootherstep(p0, p1, p))
      return out
    }
  }
  return out
}

/**
 * A 0 → 1 → 0 window. Rises across `fin` before `a`..`a+fin`, holds until
 * `b-fout`, falls to zero at `b`. Perfectly symmetric so scrolling back up
 * reverses the reveal.
 */
export function fadeWindow(p, a, b, fin = 0.025, fout = 0.025) {
  if (p <= a || p >= b) return 0
  return Math.min(smootherstep(a, a + fin, p), 1 - smootherstep(b - fout, b, p))
}

/** Deterministic PRNG so every reload builds the identical plant. */
export function makeRng(seed = 1) {
  let s = seed >>> 0
  return function rng() {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const TAU = Math.PI * 2
