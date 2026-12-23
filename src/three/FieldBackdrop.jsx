import { useMemo, useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { buildGround } from './geometry/field'
import { makeLoamTexture } from './geometry/loam'
import { makeGroundMaterial } from './materials'
import { envU } from '../lib/env'

// The ground shares the specimen's origin, yaw and scale.
export default function FieldBackdrop({ profile }) {
  const ground = useRef()
  const geometry = useMemo(() => buildGround(profile), [profile])
  const loam = useMemo(() => makeLoamTexture(), [])
  const soil = useMemo(() => makeGroundMaterial(loam), [loam])
  useEffect(() => () => loam.dispose(), [loam])

  useFrame(({ camera }) => {
    ground.current.visible = envU.uProgress.value < 0.88
    // Fine root hairs and DNA don't write depth. Draw the underside behind
    // them, switching order while the surface is faded out at ground level.
    ground.current.renderOrder = camera.position.y < 0 ? -1 : 1
  })
  return <mesh ref={ground} geometry={geometry} material={soil} />
}
