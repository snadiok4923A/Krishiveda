import * as THREE from 'three'
import { PAIRS } from '../../data/helix'

// Two vertices per sample give each 3D curve a soft subpixel edge. The rest
// positions come directly from the living rootlets, not a particle cloud.
export function buildDnaHelix(roots, low) {
  const { hairs, focus } = roots
  const positions = [], next = [], paths = [], lanes = [], indices = []
  const steps = low ? 156 : 240
  const crossSteps = low ? 22 : 36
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
      ribbon(pair * 2, t, crossSteps, k - (bonds - 1) / 2)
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
