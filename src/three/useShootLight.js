import { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// A small key-light depth pass covers only the four meshes of the main plant.
// Reuse the live vertex shaders so the shadow follows grain fill and leaf flex.
export default function useShootLight(shoot, tier) {
  const pass = useRef(null)

  useLayoutEffect(() => {
    const size = tier === 'low' ? 512 : 1024
    const depth = new THREE.DepthTexture(size, size)
    depth.compareFunction = THREE.LessEqualCompare
    depth.minFilter = depth.magFilter = THREE.LinearFilter
    const target = new THREE.WebGLRenderTarget(size, size, { depthTexture: depth })
    const camera = new THREE.OrthographicCamera(-1.28, 1.28, 1.48, -1.48, 0.5, 5)
    const key = new THREE.Vector3(-0.55, 0.68, 0.54).normalize()
    const centre = new THREE.Vector3(0, 1.35, 0)
    camera.position.copy(centre).addScaledVector(key, 2.8)
    camera.lookAt(centre)
    camera.updateMatrixWorld()
    const keySpace = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    const scene = new THREE.Scene()
    scene.matrixAutoUpdate = false
    for (const source of shoot.current.children) {
      const { uniforms, vertexShader } = source.material
      const caster = new THREE.ShaderMaterial({
        uniforms: { ...uniforms }, vertexShader, colorWrite: false,
        fragmentShader: 'void main() { gl_FragColor = vec4(0.0); }',
        side: THREE.DoubleSide,
      })
      const mesh = source.isInstancedMesh
        ? new THREE.InstancedMesh(source.geometry, caster, source.count)
        : new THREE.Mesh(source.geometry, caster)
      if (source.isInstancedMesh) mesh.instanceMatrix.copy(source.instanceMatrix)
      mesh.frustumCulled = false
      scene.add(mesh)
      uniforms.uKeyLight = { value: key }
      uniforms.uKeySpace = { value: keySpace }
      uniforms.uKeyDepth = { value: depth }
    }
    pass.current = { target, scene, camera }
    return () => {
      pass.current = null
      target.dispose()
      for (const mesh of scene.children) {
        mesh.material.dispose()
        if (mesh.isInstancedMesh) mesh.dispose()
      }
    }
  }, [shoot, tier])

  useFrame(({ gl }) => {
    if (!pass.current || !shoot.current.visible) return
    const { target, scene, camera } = pass.current
    shoot.current.updateWorldMatrix(true, false)
    scene.matrix.copy(shoot.current.matrixWorld)
    scene.matrixWorldNeedsUpdate = true
    const prev = gl.getRenderTarget()
    try {
      gl.setRenderTarget(target)
      gl.render(scene, camera)
    } finally {
      gl.setRenderTarget(prev)
    }
  }, -0.5)
}
