import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PALETTE, C, plantU } from './materials'
import { ROOT_VERT, ROOT_FRAG } from './shaders/rootGlsl'
import { envU } from '../lib/env'
import { rigState } from './CameraRig'
import { makeStrandMaterial, makeStreamMaterial } from './fx'
import { cloud, lines, bakePaths } from './objects'
import { NUTRIENTS } from '../data/story'
import { smootherstep, fadeWindow, lerp } from '../lib/math'
import { scroll } from '../lib/scroll'

/**
 * Sections 5 and 6 — the root system and the uptake it carries.
 *
 * Three layers: the tapered primary roots, the hair-root filament bundle that
 * gives the reference frames their amber glow, and the nutrient streams that
 * follow the root from the tip to the crown. A child of the
 * plant group, so the roots turn with the plant they belong to.
 */

const PATHS = NUTRIENTS.length

export default function RootSystem({ profile, roots }) {
  const tubeRef = useRef()

  const mats = useMemo(
    () => ({
      tube: new THREE.ShaderMaterial({
        uniforms: { ...envU, uViewH: plantU.uViewH, uFade: { value: 0 }, uFlow: { value: 0 }, uFocus: { value: 1 } },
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
    []
  )

  const strands = useMemo(() => lines(roots.strands, mats.strand), [roots, mats])

  /* ---- nutrient streams ---- */
  const streams = useMemo(() => {
    const baked = bakePaths(roots.uptake, 128)
    const pulses = 3
    const samples = Math.max(16, Math.round(profile.nutrient / (PATHS * pulses)))
    const n = samples * pulses * PATHS
    const position = new Float32Array(n * 3)
    const aPath = new Float32Array(n)
    const aOffset = new Float32Array(n)
    const aSpeed = new Float32Array(n)
    const aTail = new Float32Array(n)
    const aColor = new Float32Array(n * 3)

    // Each pulse has a bright leading point and a continuous tapered tail.
    // Draw the tails first so they never cover the moving heads.
    let i = 0
    NUTRIENTS.forEach((nut, row) => {
      const col = C(nut.color)
      for (let k = 0; k < pulses; k++) {
        for (let j = samples - 1; j >= 0; j--, i++) {
          aPath[i] = row
          aOffset[i] = k / pulses + row * 0.137
          aSpeed[i] = nut.speed
          aTail[i] = j / (samples - 1)
          col.toArray(aColor, i * 3)
        }
      }
    })
    const mat = makeStreamMaterial({ ...baked, speedScale: profile.reducedMotion ? 0.45 : 1 })
    const object = cloud(mat, { position, aPath, aOffset, aSpeed, aTail, aColor })
    object.renderOrder = 5
    return { mat, texture: baked.texture, object }
  }, [roots, profile])

  useEffect(
    () => () => {
      roots.strands.dispose()
      mats.tube.dispose()
      mats.strand.dispose()
      streams.object.geometry.dispose()
      streams.mat.dispose()
      streams.texture.dispose()
    },
    [mats, streams, roots]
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

    streams.mat.uniforms.uOpacity.value = flow
    streams.object.visible = flow > 0.008
  })

  return (
    <group>
      <mesh ref={tubeRef} geometry={roots.tubes} material={mats.tube} visible={false} />
      <primitive object={strands} />
      <primitive object={streams.object} />
    </group>
  )
}
