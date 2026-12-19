import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { WORLD } from '../data/story'
import { smootherstep } from '../lib/math'
import { rigState } from './CameraRig'

// Place the name behind the actual geometry so the turning grain occludes
// the lettering. Leave the space between H and I under the cutaway.
export default function GrainWordmark() {
  const word = useRef()
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 3072
    canvas.height = 512
    const map = new THREE.CanvasTexture(canvas)
    map.colorSpace = THREE.SRGBColorSpace
    return map
  }, [])
  useEffect(() => {
    let live = true
    function paint() {
      if (!live) return
      const ctx = texture.image.getContext('2d')
      ctx.clearRect(0, 0, 3072, 512)
      ctx.font = '300 392px "Inter Tight", Arial, sans-serif'
      ctx.letterSpacing = '23px'
      ctx.textBaseline = 'alphabetic'
      ctx.fillStyle = '#e9e7dd'
      const height = ctx.measureText('H').actualBoundingBoxAscent
      const gap = Math.min(0.36, 0.126 * window.innerHeight / window.innerWidth / 0.86)
      for (const [i, half] of ['KRISH', 'IVEDA'].entries()) {
        const width = 1536 * (1 - gap)
        ctx.save()
        ctx.translate(i ? 3072 - width : 0, 256 + height / 2)
        ctx.scale(width / (ctx.measureText(half).width - 23), 1)
        ctx.fillText(half, 0, 0)
        ctx.restore()
      }
      texture.needsUpdate = true
    }
    paint()
    document.fonts?.ready.then(paint)
    window.addEventListener('resize', paint)
    return () => {
      live = false
      window.removeEventListener('resize', paint)
      texture.dispose()
    }
  }, [texture])

  useFrame(({ camera, size }) => {
    const mesh = word.current
    const a = smootherstep(0.932, 1, rigState.pullback)
    mesh.visible = a > 0.001
    if (!mesh.visible) return
    const height = 2 * (camera.position.z - mesh.position.z) * Math.tan(camera.fov * Math.PI / 360)
    const w = height * Math.min(1.9, 0.86 * size.width / size.height)
    mesh.scale.set(w, w / 6, 1)
    mesh.material.opacity = 0.65 * a
  })
  return (
    <mesh ref={word} position={[0, WORLD.dnaY, -1.5]} visible={false} renderOrder={-2}>
      <planeGeometry />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
