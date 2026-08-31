import * as THREE from 'three'
import { buildTaperedTube, mergeGeometries, curveFrom } from './tube'
import { makeRng } from '../../lib/math'

function rootCurve(rng, angle, depth, spread, steps = 5) {
  const pts = [[Math.cos(angle) * 0.035, 0.04, Math.sin(angle) * 0.035]]
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const r = spread * Math.pow(t, 0.72)
    const wob = (rng() - 0.5) * 0.55 * t
    pts.push([
      Math.cos(angle + wob) * r + (rng() - 0.5) * 0.03,
      -depth * Math.pow(t, 0.9),
      Math.sin(angle + wob) * r + (rng() - 0.5) * 0.03,
    ])
  }
  return curveFrom(pts)
}

/**
 * A fibrous rice root system: thick primaries as tapered tubes, plus thousands
 * of hair-root line segments that read as the glowing filament bundle from the
 * reference frames. The same curves later feed the nutrient stream paths and
 * the root → DNA particle morph.
 */
export function buildRootSystem({
  tubes = 46,
  strands = 210,
  depth = 1.95,
  radial = 5,
  seed = 23,
} = {}) {
  const rng = makeRng(seed)
  const primaries = []
  const tubeGeoms = []

  for (let i = 0; i < tubes; i++) {
    const angle = (i / tubes) * Math.PI * 2 + rng() * 0.6
    const d = depth * (0.35 + rng() * 0.65)
    const spread = 0.16 + rng() * 0.52
    const c = rootCurve(rng, angle, d, spread)
    primaries.push(c)
    tubeGeoms.push(
      buildTaperedTube(c, {
        samples: 14,
        radial,
        radius: (t) => (0.011 - 0.0085 * t) * (0.6 + rng() * 0.7) + 0.0012,
      })
    )
  }

  const tubeGeom = mergeGeometries(tubeGeoms)
  tubeGeoms.forEach((g) => g.dispose())

  /* ---- hair roots as line segments ---- */
  const samples = 22
  const segCount = strands * (samples - 1)
  const positions = new Float32Array(segCount * 2 * 3)
  const aT = new Float32Array(segCount * 2)
  const aRand = new Float32Array(segCount * 2)
  const P = new THREE.Vector3()
  let w = 0
  let wt = 0

  for (let s = 0; s < strands; s++) {
    const parent = primaries[Math.floor(rng() * primaries.length)]
    const startT = rng() * 0.45
    const angle = rng() * Math.PI * 2
    const drift = 0.1 + rng() * 0.5
    const dDepth = 0.25 + rng() * 1.35
    const r = rng()
    let prev = null
    for (let i = 0; i < samples; i++) {
      const t = i / (samples - 1)
      parent.getPointAt(Math.min(startT + t * (1 - startT), 1), P)
      const k = Math.pow(t, 1.35)
      const x = P.x + Math.cos(angle + t * 2.6) * drift * k
      const y = P.y - dDepth * k * 0.55
      const z = P.z + Math.sin(angle + t * 2.6) * drift * k
      if (prev) {
        positions[w++] = prev[0]; positions[w++] = prev[1]; positions[w++] = prev[2]
        positions[w++] = x; positions[w++] = y; positions[w++] = z
        aT[wt] = (i - 1) / (samples - 1); aRand[wt++] = r
        aT[wt] = t; aRand[wt++] = r
      }
      prev = [x, y, z]
    }
  }

  const strandGeom = new THREE.BufferGeometry()
  strandGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  strandGeom.setAttribute('aT', new THREE.BufferAttribute(aT, 1))
  strandGeom.setAttribute('aRand', new THREE.BufferAttribute(aRand, 1))

  /**
   * Uptake paths: soil → root → crown → culm → leaf.
   * One per nutrient, each starting from a different quadrant of the root ball.
   */
  const makePath = (i, total) => {
    const base = primaries[Math.floor((i / total) * primaries.length)]
    const pts = []
    for (let k = 6; k >= 0; k--) {
      base.getPointAt(k / 6, P)
      pts.push([P.x, P.y, P.z])
    }
    const a = (i / total) * Math.PI * 2
    pts.push([0.01, 0.2, 0])
    pts.push([0.02, 0.7, 0.005])
    pts.push([0.04, 1.2, 0.0])
    pts.push([0.055, 1.62, -0.01])
    pts.push([0.06 + Math.cos(a) * 0.18, 1.9 + Math.sin(a) * 0.1, Math.sin(a) * 0.18])
    pts.push([0.06 + Math.cos(a) * 0.42, 2.02 + Math.sin(a) * 0.14, Math.sin(a) * 0.42])
    return curveFrom(pts, 0.4)
  }

  return {
    tubes: tubeGeom,
    strands: strandGeom,
    primaries,
    paths: (n) => Array.from({ length: n }, (_, i) => makePath(i, n)),
    /** Sample n points across the whole root system (morph source cloud). */
    samplePoints(n) {
      const out = new Float32Array(n * 3)
      const r2 = makeRng(seed + 1)
      const v = new THREE.Vector3()
      for (let i = 0; i < n; i++) {
        const c = primaries[Math.floor(r2() * primaries.length)]
        c.getPointAt(r2(), v)
        out[i * 3 + 0] = v.x + (r2() - 0.5) * 0.09
        out[i * 3 + 1] = v.y + (r2() - 0.5) * 0.09
        out[i * 3 + 2] = v.z + (r2() - 0.5) * 0.09
      }
      return out
    },
  }
}
