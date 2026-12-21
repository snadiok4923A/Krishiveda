import { useMemo, useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { buildField } from './geometry/field'
import { makeLoamTexture } from './geometry/loam'
import { makeFieldMaterial, makeGroundMaterial } from './materials'
import { scroll } from '../lib/scroll'

// Submit only visible hills. Cull the ones directly behind the lens or in the
// narrow camera corridor, so the viewer never passes through an upright stem.
function makeField(profile) {
  const { ground, batches } = buildField(profile)
  const loam = makeLoamTexture()
  const soil = makeGroundMaterial(loam)
  const rice = makeFieldMaterial()
  const rows = batches.map(({ geometry, plants }) => {
    const mesh = new THREE.InstancedMesh(geometry, rice, plants.length)
    const tint = new THREE.InstancedBufferAttribute(new Float32Array(plants.length), 1)
    geometry.setAttribute('aTint', tint)
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    tint.setUsage(THREE.DynamicDrawUsage)
    mesh.frustumCulled = false
    return { mesh, plants, tint }
  })
  const cameraLocal = new THREE.Vector3()
  const vp = new THREE.Matrix4()
  const frustum = new THREE.Frustum()

  function update(camera, group) {
    group.updateWorldMatrix(true, false)
    camera.updateMatrixWorld()
    cameraLocal.copy(camera.position).applyMatrix4(vp.copy(group.matrixWorld).invert())
    vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(group.matrixWorld)
    frustum.setFromProjectionMatrix(vp)
    const { x, y, z } = cameraLocal
    const radius = Math.hypot(x, z)
    for (const { mesh, plants, tint } of rows) {
      mesh.visible = y > -0.08
      if (!mesh.visible) continue
      let n = 0
      for (const plant of plants) {
        const p = plant.center
        if (x * p.x + z * p.z > 0.63 * radius * plant.r) continue
        if (!frustum.intersectsBox(plant.bounds)) continue
        mesh.setMatrixAt(n, plant.matrix)
        tint.setX(n, plant.tint)
        n++
      }
      mesh.count = n
      mesh.instanceMatrix.needsUpdate = true
      tint.needsUpdate = true
    }
  }

  function dispose() {
    for (const { mesh } of rows) {
      mesh.dispose()
      mesh.geometry.dispose()
    }
    ground.dispose()
    loam.dispose()
    soil.dispose()
    rice.dispose()
  }
  return { ground, soil, rows, update, dispose }
}

// A child of the plant space, sharing the crown's origin, yaw and scale.
export default function FieldBackdrop({ profile }) {
  const field = useMemo(() => makeField(profile), [profile])
  const group = useRef()
  const ground = useRef()
  useEffect(() => field.dispose, [field])
  useFrame(({ camera }) => {
    group.current.visible = scroll.p < 0.88
    if (!group.current.visible) return
    field.update(camera, group.current)
    // Fine root hairs and DNA don't write depth. Draw the underside behind
    // them, switching order while the surface is faded out at ground level.
    ground.current.renderOrder = camera.position.y < 0 ? -1 : 1
  })
  return (
    <group ref={group}>
      <mesh ref={ground} geometry={field.ground} material={field.soil} />
      {field.rows.map(({ mesh }) => <primitive key={mesh.uuid} object={mesh} />)}
    </group>
  )
}
