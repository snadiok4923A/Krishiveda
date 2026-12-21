import * as THREE from 'three'
import { makeRng } from '../../lib/math'
import { buildPaddyPlant } from './plant'
import { mergeGeometries, addConstAttribute } from './tube'

// Field clumps have their own lighter shoots and panicle curves.
// Use a pointed, six-vertex hull once individual ridges are subpixel.
function hullGeometry() {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0,  0.19, 0.44, 0,  0, 0.44, 0.15,
    -0.19, 0.44, 0,  0, 0.44, -0.15,  0, 1, 0,
  ], 3))
  g.setIndex([0,1,2, 0,2,3, 0,3,4, 0,4,1, 5,2,1, 5,3,2, 5,4,3, 5,1,4])
  g.computeVertexNormals()
  return g
}

function buildHill(seed, near, mobile) {
  const full = near && !mobile
  const field = {
    shoots: near ? [0, 1, 2, 3, 4, 5, 6, 7, 9] : [0, 1, 2, 3, 5, 7],
    heads: full ? [0, 1, 2, 3, 5] : near ? [0, 1, 3, 5] : [0, 1, 3],
    branches: full ? 7 : near ? 5 : 3,
    kernels: full ? 7 : near ? 6 : 4,
  }
  const plant = buildPaddyPlant({
    seed, radial: 3, leafSegments: full ? 10 : near ? 7 : 5, field,
  })
  const parts = []
  function add(g, part, shade = 1) {
    for (const key of Object.keys(g.attributes)) {
      if (key !== 'position' && key !== 'normal') g.deleteAttribute(key)
    }
    addConstAttribute(g, 'aPart', part)
    addConstAttribute(g, 'aShade', shade)
    parts.push(g)
  }
  add(plant.leaves, 0)
  add(plant.culms, 1)
  add(plant.panicleStems, 2)
  const { count, instanceMatrix, exposure, rand } = plant.grains
  const hull = hullGeometry()
  const m = new THREE.Matrix4()
  for (let i = 0; i < count; i++) {
    m.fromArray(instanceMatrix, i * 16)
    add(hull.clone().applyMatrix4(m), 3, exposure[i] * (0.8 + 0.4 * rand[i]))
  }
  const hill = mergeGeometries(parts)
  hull.dispose()
  parts.forEach(g => g.dispose())
  return hill
}

// The field and hero share one continuous surface, including contact shadows.
export function buildField(profile) {
  const rng = makeRng(2027)
  const mobile = profile.tier === 'low'
  const { fieldSpacing: spacing, fieldRadius: outer } = profile
  const extent = Math.ceil(outer / spacing)
  const batches = [true, true, false, false].map((near, i) => ({
    geometry: buildHill(59 + 83 * i, near, mobile), plants: [],
  }))
  const directions = new THREE.Quaternion()
  const up = new THREE.Vector3(0, 1, 0)
  const size = new THREE.Vector3()
  // Concentrate vertices in the visible patch around the crown. Keep the
  // distant rows coarse and the whole grid within 16-bit index limits.
  const cell = 32 / (mobile ? 96 : 128)
  const inner = mobile ? 4 : 5
  const extra = mobile ? 36 : 55
  const steps = 32 / cell + 2 * extra
  const fine = cell * inner / (inner + extra)
  function coordinate(index) {
    const d = index - steps / 2
    return Math.abs(d) <= inner + extra ? d * fine : (d - Math.sign(d) * extra) * cell
  }
  function gridIndex(value) {
    const d = Math.abs(value) <= inner * cell ? value / fine : value / cell + Math.sign(value) * extra
    return Math.round(d + steps / 2)
  }

  const ground = new THREE.PlaneGeometry(32, 32, steps, steps)
  // The shader reads slope and material coordinates from the relief map.
  ground.deleteAttribute('normal')
  ground.deleteAttribute('uv')
  const vertices = ground.attributes.position
  const contact = new Float32Array(vertices.count)
  for (let i = 0; i < vertices.count; i++) {
    const x = coordinate(i % (steps + 1)), z = coordinate(Math.floor(i / (steps + 1)))
    vertices.setXYZ(i, x, 0, z)
    contact[i] = Math.exp(-48 * (x*x + z*z))
  }
  function shadow(x, z) {
    // Use a world-space footprint even where one axis has finer spacing.
    const left = gridIndex(x - 0.6), right = gridIndex(x + 0.6)
    const top = gridIndex(z - 0.6), bottom = gridIndex(z + 0.6)
    for (let j = top; j <= bottom; j++) {
      for (let k = left; k <= right; k++) {
        const i = j * (steps + 1) + k
        const d2 = (vertices.getX(i) - x) ** 2 + (vertices.getZ(i) - z) ** 2
        contact[i] = Math.max(contact[i], Math.exp(-15 * d2))
      }
    }
  }
  for (let j = -extent; j <= extent; j++) {
    for (let i = -extent; i <= extent; i++) {
      const x = (i + (j & 1) * 0.5 + (rng() - 0.5) * 0.46) * spacing
      const z = (j + (rng() - 0.5) * 0.46) * spacing
      const r = Math.hypot(x, z)
      if (r < 2.2 || r > outer) continue
      const center = new THREE.Vector3(x, -0.022, z)
      const batch = batches[(r < 4.8 ? 0 : 2) + (rng() < 0.5 ? 0 : 1)]
      const wide = 0.8 + 0.23 * rng()
      size.set(wide, 0.93 + 0.25 * rng(), wide)
      directions.setFromAxisAngle(up, rng() * Math.PI * 2)
      const matrix = new THREE.Matrix4().compose(center, directions, size)
      // Precompute the full extent, including maturity and the wind envelope.
      const bounds = new THREE.Box3(
        new THREE.Vector3(x - 1.45, -0.05, z - 1.45),
        new THREE.Vector3(x + 1.45, 3.50, z + 1.45),
      )
      batch.plants.push({ matrix, center, r, bounds, tint: 0.72 + rng() * 0.45 })
      shadow(x, z)
    }
  }
  ground.setAttribute('aContact', new THREE.BufferAttribute(contact, 1))
  return { ground, batches }
}
