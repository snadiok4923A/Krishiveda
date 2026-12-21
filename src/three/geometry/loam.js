import * as THREE from 'three'
import { makeRng } from '../../lib/math'

// Tileable, seeded relief. The same clumps displace the mesh and catch the
// light at close range. Store slopes, height and fine grit in one mip chain.
export function makeLoamTexture() {
  const size = 512
  const wrap = size - 1
  const rng = makeRng(614)
  const heights = new Float32Array(size * size)
  const at = (x, y) => (y & wrap) * size + (x & wrap)

  // Deposit overlapping, irregularly oriented clods, then progressively
  // smaller crumbs. Wrapping the footprint also keeps edge normals seamless.
  function scatter(count, radius, amount) {
    for (let i = 0; i < count; i++) {
      const x = rng() * size, y = rng() * size
      const r = radius * (0.37 + 0.63 * rng())
      const aspect = 1 + 1.6 * rng()
      const angle = Math.PI * rng()
      const c = Math.cos(angle) / r, s = Math.sin(angle) / r
      const rise = amount * (0.36 + 0.64 * rng())
      for (let j = Math.ceil(y - r); j <= y + r; j++) {
        for (let k = Math.ceil(x - r); k <= x + r; k++) {
          const a = (k - x) * c + (j - y) * s
          const b = ((j - y) * c - (k - x) * s) * aspect
          const cap = 1 - a*a - b*b
          if (cap > 0) heights[at(k, j)] += rise * Math.sqrt(cap)
        }
      }
    }
  }
  scatter(210, 46, 0.31)
  scatter(1300, 18, 0.16)
  scatter(6100, 7, 0.088)
  scatter(30000, 3, 0.041)

  const pixels = new Uint8ClampedArray(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = at(x, y)
      const h = heights[i]
      const dx = heights[at(x-1,y)] - heights[at(x+1,y)]
      const dy = heights[at(x,y-1)] - heights[at(x,y+1)]
      pixels[4*i] = 128 + 850 * dx
      pixels[4*i+1] = 128 + 850 * dy
      pixels[4*i+2] = 255 * h
      pixels[4*i+3] = 255 * rng()
    }
  }
  const map = new THREE.DataTexture(new Uint8Array(pixels.buffer), size, size)
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.magFilter = THREE.LinearFilter
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  map.needsUpdate = true
  return map
}
