import { useMemo, useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import fieldUrl from '../assets/paddy-field.webp'
import { buildGroundPlane } from './geometry/field'
import { fieldU, makeGroundMaterial } from './materials'
import { smoothstep } from '../lib/math'
import { scroll } from '../lib/scroll'

/**
 * Sky and ground use the same screen-space crop of the field. Only the near
 * soil becomes three-dimensional as we descend past the base of the plant.
 */
export default function FieldBackdrop({ profile }) {
  const groundRef = useRef()
  const ground = useMemo(
    () => buildGroundPlane({ radius: 32, divisions: profile.tier === 'low' ? 56 : 80 }),
    [profile]
  )
  const material = useMemo(() => makeGroundMaterial(), [])

  useEffect(() => {
    const texture = new THREE.TextureLoader().load(fieldUrl)
    texture.colorSpace = THREE.SRGBColorSpace
    fieldU.uField.value = texture
    return () => {
      fieldU.uField.value = null
      fieldU.uFieldUv.value.set(0, 0, 0, 0)
      texture.dispose()
    }
  }, [])

  useEffect(() => () => {
    ground.dispose()
    material.dispose()
  }, [ground, material])

  useFrame(({ gl }) => {
    groundRef.current.visible = scroll.p < 0.88
    const image = fieldU.uField.value?.image
    if (!image) return

    // Equivalent to background-size: cover, in drawing-buffer pixels.
    const { width, height } = gl.domElement
    const scale = Math.max(width / image.width, height / image.height)
    if (!scale) return
    const x = 1 / (image.width * scale)
    const y = 1 / (image.height * scale)
    // The left cluster keeps two drooping panicles in the portrait crop.
    const anchor = 0.115 + 0.385 * smoothstep(0.5, 1.1, width / height)
    fieldU.uFieldUv.value.set(x, y, (1 - width * x) * anchor, (1 - height * y) / 2)
  })

  return <mesh ref={groundRef} geometry={ground} material={material} />
}
