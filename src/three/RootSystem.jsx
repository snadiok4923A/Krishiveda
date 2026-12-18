import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PALETTE, plantU } from './materials'
import { ROOT_VERT, ROOT_FRAG } from './shaders/rootGlsl'
import { envU } from '../lib/env'
import { rigState } from './CameraRig'
import { makeStrandMaterial } from './fx'
import { lines } from './objects'
import { smootherstep, fadeWindow, lerp } from '../lib/math'
import { scroll } from '../lib/scroll'

/**
 * Sections 5 and 6 — the root system and the uptake it carries.
 *
 * Uptake runs along the surface of the primary roots. It shares the same
 * lighting and depth as the fine hairs that surround them.
 */

export default function RootSystem({ profile, roots }) {
  const tubeRef = useRef()

  const mats = useMemo(
    () => ({
      tube: new THREE.ShaderMaterial({
        uniforms: {
          ...envU,
          uViewH: plantU.uViewH,
          uFade: { value: 0 },
          uFlow: { value: 0 },
          uFocus: { value: 1 },
          uSpeedScale: { value: profile.reducedMotion ? 0.45 : 1 },
        },
        vertexShader: ROOT_VERT,
        fragmentShader: ROOT_FRAG,
        transparent: true,
      }),
      strand: makeStrandMaterial({
        colorA: '#e2c995',
        colorB: '#eadab0',
        life: 0,
        flowColor: PALETTE.amber,
        opacity: 0,
        reveal: 0,
        tipBias: 0.08,
        flow: 0,
        flowSpeed: -0.34,
        sway: 0,
      }),
    }),
    [profile.reducedMotion]
  )

  const strands = useMemo(() => lines(roots.strands, mats.strand), [roots, mats])

  useEffect(
    () => () => {
      roots.strands.dispose()
      mats.tube.dispose()
      mats.strand.dispose()
    },
    [mats, roots]
  )

  useFrame(() => {
    const p = scroll.p

    /* the roots grow in as the camera drops, then dissolve into the morph */
    const grown = smootherstep(0.4, 0.56, p)
    const alive = grown * (1 - smootherstep(0.678, 0.73, p))

    mats.tube.uniforms.uFocus.value = rigState.focus
    mats.tube.uniforms.uFade.value = alive
    tubeRef.current.visible = alive > 0.005

    const flow = fadeWindow(p, 0.552, 0.698, 0.033, 0.024)
    mats.tube.uniforms.uFlow.value = flow
    mats.strand.uniforms.uFlow.value = flow * 0.14

    mats.strand.uniforms.uReveal.value = lerp(-0.2, 1.24, grown)
    mats.strand.uniforms.uOpacity.value = 0.295 * alive
    strands.visible = alive > 0.005
  })

  return (
    <group>
      <mesh ref={tubeRef} geometry={roots.tubes} material={mats.tube} visible={false} />
      <primitive object={strands} />
    </group>
  )
}
