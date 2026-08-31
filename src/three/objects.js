import * as THREE from 'three'

/* Small imperative constructors. Building three.js objects in a useMemo and
 * mounting them with <primitive> keeps the R3F tree readable and avoids
 * re-creating buffers on every render. */

export function instanced(geometry, material, matrix, count, attrs = {}) {
  const mesh = new THREE.InstancedMesh(geometry, material, count)
  mesh.instanceMatrix = new THREE.InstancedBufferAttribute(matrix, 16)
  mesh.instanceMatrix.needsUpdate = true
  for (const [name, arr] of Object.entries(attrs)) {
    geometry.setAttribute(name, new THREE.InstancedBufferAttribute(arr, arr.itemSize || 1))
  }
  mesh.frustumCulled = false
  return mesh
}

export function cloud(material, attrs) {
  const g = new THREE.BufferGeometry()
  for (const [name, arr] of Object.entries(attrs)) {
    const size = name === 'position' || name === 'aTo' || name === 'aColor' ? 3 : 1
    g.setAttribute(name, new THREE.BufferAttribute(arr, size))
  }
  const p = new THREE.Points(g, material)
  p.frustumCulled = false
  return p
}

export function lines(geometry, material) {
  const l = new THREE.LineSegments(geometry, material)
  l.frustumCulled = false
  return l
}

/** n random floats from a seeded generator. */
export function randArray(n, rng, scale = 1, offset = 0) {
  const a = new Float32Array(n)
  for (let i = 0; i < n; i++) a[i] = offset + rng() * scale
  return a
}

/** Bake a set of curves into one float texture: one row per curve. */
export function bakePaths(curves, cols = 128) {
  const rows = curves.length
  const data = new Float32Array(cols * rows * 4)
  const v = new THREE.Vector3()
  curves.forEach((c, r) => {
    for (let i = 0; i < cols; i++) {
      c.getPointAt(i / (cols - 1), v)
      const o = (r * cols + i) * 4
      data[o] = v.x
      data[o + 1] = v.y
      data[o + 2] = v.z
      data[o + 3] = 1
    }
  })
  const tex = new THREE.DataTexture(data, cols, rows, THREE.RGBAFormat, THREE.FloatType)
  tex.minFilter = THREE.NearestFilter
  tex.magFilter = THREE.NearestFilter
  tex.wrapS = THREE.ClampToEdgeWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  tex.needsUpdate = true
  return { texture: tex, cols, rows }
}
