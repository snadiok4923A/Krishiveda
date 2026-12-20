import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { WORLD } from '../data/story'
import { smootherstep } from '../lib/math'
import { rigState } from './CameraRig'

// Place the name behind the actual geometry so the turning grain occludes
// the lettering. Leave the space between H and I under the cutaway.
function widthRatio(aspect) {
  const span = 0.565 + 0.29 * (1 - smootherstep(0.65, 1.48, aspect))
  return Math.min(1.19, span * aspect)
}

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
      ctx.letterSpacing = '49px'
      ctx.textBaseline = 'alphabetic'
      const ink = ctx.createLinearGradient(0, 92, 0, 420)
      ink.addColorStop(0, '#fff2cd')
      ink.addColorStop(1, '#c6b892')
      ctx.fillStyle = ink
      const height = ctx.measureText('H').actualBoundingBoxAscent
      const aspect = window.innerWidth / window.innerHeight
      const gap = Math.min(0.374, 0.182 / widthRatio(aspect))
      for (const [i, half] of ['KRISH', 'IVEDA'].entries()) {
        const width = 1536 * (1 - gap)
        ctx.save()
        ctx.translate(i ? 3072 - width : 0, 256 + height / 2)
        ctx.scale(width / (ctx.measureText(half).width - 49), 1)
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
    const aspect = size.width / size.height
    const w = height * widthRatio(aspect)
    mesh.scale.set(w, w / 7.6, 1)
    mesh.material.opacity = 0.61 * a
  })
  return (
    <mesh ref={word} position={[0, WORLD.dnaY, -1.5]} visible={false} renderOrder={-2}>
      <planeGeometry />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
