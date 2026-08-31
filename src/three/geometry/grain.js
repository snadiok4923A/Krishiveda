import * as THREE from 'three'
import { buildTaperedTube, curveFrom } from './tube'
import { makeRng } from '../../lib/math'

/**
 * One concentric layer of a paddy grain. Built ring-by-ring (rather than with
 * LatheGeometry) so the husk can carry longitudinal nerves and a lens-shaped
 * cross-section, and so every vertex knows its `aT` for the cutaway shader.
 */
export function buildGrainLayer({
  length = 0.5,
  widthScale = 1,
  rings = 26,
  segments = 44,
  ridge = 0.03,
  flatten = 0.74,
  nerves = 7,
} = {}) {
  const halfW = 0.132 * length * widthScale
  const positions = []
  const uvs = []
  const aT = []

  for (let i = 0; i <= rings; i++) {
    const t = i / rings
    const y = (t - 0.5) * length
    const base = halfW * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.9)), 0.5)
    for (let j = 0; j <= segments; j++) {
      const a = (j / segments) * Math.PI * 2
      const nerve = 1 + ridge * Math.sin(a * nerves) * Math.sin(Math.PI * t)
      const r = base * nerve
      positions.push(r * Math.cos(a), y, r * Math.sin(a) * flatten)
      uvs.push(j / segments, t)
      aT.push(t)
    }
  }

  const indices = []
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segments; j++) {
      const a = (segments + 1) * i + j
      const b = (segments + 1) * (i + 1) + j
      const c = (segments + 1) * (i + 1) + j + 1
      const d = (segments + 1) * i + j + 1
      indices.push(a, b, d, b, c, d)
    }
  }

  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  g.setAttribute('aT', new THREE.Float32BufferAttribute(aT, 1))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}

/** Husk bristles — short hairs along the upper half of the grain. */
function buildBristles({ length, count = 130, seed = 9 }) {
  const rng = makeRng(seed)
  const pos = new Float32Array(count * 2 * 3)
  const aT = new Float32Array(count * 2)
  const halfW = 0.132 * length
  let w = 0
  let wt = 0
  for (let i = 0; i < count; i++) {
    const t = 0.28 + rng() * 0.68
    const a = rng() * Math.PI * 2
    const base = halfW * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.9)), 0.5)
    const y = (t - 0.5) * length
    const x = base * Math.cos(a)
    const z = base * Math.sin(a) * 0.74
    const len = length * (0.03 + rng() * 0.07)
    pos[w++] = x; pos[w++] = y; pos[w++] = z
    pos[w++] = x + Math.cos(a) * len * 0.5
    pos[w++] = y + len * (0.8 + rng() * 0.5)
    pos[w++] = z + Math.sin(a) * len * 0.5
    aT[wt++] = 0
    aT[wt++] = 1
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('aT', new THREE.BufferAttribute(aT, 1))
  return g
}

/**
 * The full seed-anatomy model: husk, bran, endosperm, embryo, awn and bristles.
 * `hull` is rendered with a scroll-driven cutaway so the inner layers reveal.
 */
export function buildRiceGrain({ length = 0.5, quality = 'high' } = {}) {
  const hi = quality === 'high'
  const segments = hi ? 48 : 30
  const rings = hi ? 28 : 18

  const hull = buildGrainLayer({ length, widthScale: 1, rings, segments, ridge: 0.045, nerves: 8 })
  const bran = buildGrainLayer({ length, widthScale: 0.9, rings: rings - 6, segments: segments - 8, ridge: 0.012, nerves: 5 })
  const endosperm = buildGrainLayer({ length, widthScale: 0.79, rings: rings - 8, segments: segments - 10, ridge: 0 })

  const germ = new THREE.SphereGeometry(0.055 * length, hi ? 16 : 10, hi ? 12 : 8)
  germ.scale(1, 1.55, 0.78)
  germ.translate(0.012 * length, -0.335 * length, 0)

  const awn = buildTaperedTube(
    curveFrom([
      [0, 0.49 * length, 0],
      [0.012 * length, 0.63 * length, 0.004 * length],
      [0.03 * length, 0.76 * length, 0.01 * length],
      [0.062 * length, 0.86 * length, 0.016 * length],
    ]),
    { samples: 12, radial: 5, radius: (t) => 0.0055 * length * (1 - 0.85 * t) + 0.0004 }
  )

  return { hull, bran, endosperm, germ, awn, bristles: buildBristles({ length, count: hi ? 150 : 70 }), length }
}
