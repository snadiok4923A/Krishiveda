import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { makeSkyMaterial, PALETTE } from './materials'
import { makePointsMaterial } from './fx'
import { cloud } from './objects'
import { useDustCloud } from './PaddyPlant'
import { envState, envU } from '../lib/env'
import { scroll } from '../lib/scroll'
import { smootherstep, makeRng } from '../lib/math'

/**
 * Sky and air. The backdrop sphere rides the camera, so it is really a
 * direction-only gradient; the dust is the pollen and chaff hanging in the light
 * above the field, which thins out to nothing once we are below the soil line.
 */
export default function Atmosphere({ profile }) {
  const sky = useRef()

  const skyMat = useMemo(() => makeSkyMaterial(), [])
  const skyGeo = useMemo(() => new THREE.SphereGeometry(62, 32, 20), [])

  const dustAttrs = useDustCloud(profile.dust, makeRng(77))
  const dustMat = useMemo(
    () =>
      makePointsMaterial({
        colorA: PALETTE.bone,
        colorB: '#d5c89d',
        size: profile.isMobile ? 0.014 : 0.011,
        opacity: 0.3,
        drift: 0.11,
        rise: 0.016,
        span: 4.8,
        flicker: 0.55,
        glow: 0.45,
      }),
    [profile]
  )
  const dust = useMemo(() => cloud(dustMat, dustAttrs), [dustMat, dustAttrs])

  useEffect(
    () => () => {
      skyGeo.dispose()
      skyMat.dispose()
      dust.geometry.dispose()
      dustMat.dispose()
    },
    [skyGeo, skyMat, dust, dustMat]
  )

  useFrame(({ camera }) => {
    const p = scroll.p
    sky.current.position.copy(camera.position)
    const reveal = envU.uGroundReveal.value
    sky.current.visible = reveal > 0
    skyMat.uniforms.uHaze.value = 0.15 + envState.atmo * 0.9

    const air = reveal * envState.atmo * (1 - smootherstep(0.515, 0.55, p))
    const dens = Math.min(envState.particleDensity, 1)
    dustMat.uniforms.uOpacity.value = (0.032 + 0.084 * dens) * air
    dust.visible = air > 0.01
  })

  return (
    <group>
      <mesh ref={sky} geometry={skyGeo} material={skyMat} frustumCulled={false} />
      <group position={[0, 1.35, 0]}>
        <primitive object={dust} />
      </group>
    </group>
  )
}
