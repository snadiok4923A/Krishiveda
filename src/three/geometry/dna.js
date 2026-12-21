import * as THREE from 'three'
import { PAIRS } from '../../data/helix'
import { makeRng, TAU } from '../../lib/math'

// Two vertices per sample give each 3D curve a soft subpixel edge. The rest
// positions come directly from the living rootlets, not a particle cloud.
export function buildDnaHelix(roots, low) {
  const { hairs, focus } = roots
  const positions = [], next = [], paths = [], lanes = [], indices = []
  const steps = low ? 156 : 240
  function ribbon(id, crossAt, samples, lane = 0) {
    const start = positions.length / 3
    const hair = hairs[id]
    for (let k = 0; k <= samples; k++) {
      const u = k / samples
      const a = hair.getPointAt(crossAt < 0 ? u : crossAt).sub(focus)
      const b = hair.getPointAt(crossAt < 0 ? (k === samples ? k - 1 : k + 1) / samples : crossAt).sub(focus)
      if (k === samples) b.lerp(a, 2) // extrapolate the final tangent
      for (const edge of [-1, 1]) {
        positions.push(a.x, a.y, a.z)
        next.push(b.x, b.y, b.z)
        paths.push(u, id, crossAt, edge)
        lanes.push(lane)
      }
      if (k > 0) {
        const i = start + 2*k
        indices.push(i-2, i-1, i, i, i-1, i+1)
      }
    }
  }
  hairs.forEach((_, i) => ribbon(i, -1, steps))

  // Each pair meets at two (A–T) or three (G–C) fine parallel bonds.
  PAIRS.forEach(({ t, bonds }, i) => {
    const pair = i % (hairs.length / 2)
    for (let k = 0; k < bonds; k++) {
      ribbon(pair * 2, t, 6, k - (bonds - 1) / 2)
    }
  })
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aNext', new THREE.Float32BufferAttribute(next, 3))
  geometry.setAttribute('aPath', new THREE.Float32BufferAttribute(paths, 4))
  geometry.setAttribute('aLane', new THREE.Float32BufferAttribute(lanes, 1))
  geometry.setIndex(indices)
  return geometry
}

// Surface samples stay in helix coordinates so they can follow the fibres as
// they twist. One static buffer also holds the much sparser drifting motes.
export function buildDnaSurface(tier) {
  const rng = makeRng(762)
  const density = tier === 'low' ? 0.4 : tier === 'mid' ? 0.75 : 1
  const backbone = Math.round(36000 * density)
  const base = Math.round(720 * density)
  const sparks = tier === 'low' ? 64 : 112
  const count = backbone + PAIRS.length * 2 * base + sparks
  const coords = new Float32Array(count * 3)
  const grains = new Float32Array(count * 4)
  let i = 0
  function sample(t, side, across, diameter) {
    const phi = rng() * TAU
    const r = across < 0 ? 0.78 + 0.34 * rng() : Math.sqrt(0.0001 + rng())
    coords[3*i] = t
    coords[3*i+1] = side
    coords[3*i+2] = across
    grains[4*i] = r * Math.cos(phi)
    grains[4*i+1] = r * Math.sin(phi)
    grains[4*i+2] = rng()
    grains[4*i+3] = diameter
    i++
  }
  const size = () => (0.0028 + 0.0076 * rng()) / Math.sqrt(density)
  for (let j = 0; j < backbone; j++) sample(rng(), j % 2, -1, size())
  for (const { t } of PAIRS) {
    for (let j = 0; j < 2 * base; j++) sample(t, j % 2, rng(), size() * 0.97)
  }
  for (let j = 0; j < sparks; j++) {
    sample(0.04 + rng() * 0.92, j % 2, -2, 0.010 + 0.029 * rng() ** 2)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(coords, 3))
  geometry.setAttribute('aGrain', new THREE.BufferAttribute(grains, 4))
  return geometry
}
