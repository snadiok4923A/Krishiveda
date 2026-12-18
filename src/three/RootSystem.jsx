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
import { makeRng, smootherstep, fadeWindow, lerp } from '../lib/math'
import { scroll } from '../lib/scroll'

/**
 * Sections 5 and 6 — the root system and the uptake it carries.
 *
 * Three layers: the tapered primary roots, the hair-root filament bundle that
 * gives the reference frames their amber glow, and the nutrient streams that
 * travel soil → root → crown → culm → leaf along baked paths. A child of the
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
    const rng = makeRng(59)
    const baked = bakePaths(roots.paths(PATHS), 128)
    const per = Math.max(20, Math.round(profile.nutrient / PATHS))
    const n = per * PATHS

    const position = new Float32Array(n * 3)
    const aPath = new Float32Array(n)
    const aOffset = new Float32Array(n)
    const aSpeed = new Float32Array(n)
    const aScale = new Float32Array(n)
    const aColor = new Float32Array(n * 3)

    let i = 0
    NUTRIENTS.forEach((nut, row) => {
      const col = C(nut.color)
      for (let k = 0; k < per; k++, i++) {
        /* a thin sheath of jitter around the vessel, biased tight to the line */
        const rad = 0.004 + Math.pow(rng(), 1.6) * 0.026
        const a = rng() * Math.PI * 2
        const b = Math.acos(2 * rng() - 1)
        position[i * 3 + 0] = Math.sin(b) * Math.cos(a) * rad
        position[i * 3 + 1] = Math.cos(b) * rad * 0.7
        position[i * 3 + 2] = Math.sin(b) * Math.sin(a) * rad
        aPath[i] = row
        aOffset[i] = rng()
        aSpeed[i] = nut.speed * (0.86 + rng() * 0.3)
        aScale[i] = 0.65 + Math.pow(rng(), 2) * 1.5
        aColor[i * 3 + 0] = col.r
        aColor[i * 3 + 1] = col.g
        aColor[i * 3 + 2] = col.b
      }
    })

    const mat = makeStreamMaterial({
      texture: baked.texture,
      cols: baked.cols,
      rows: baked.rows,
      size: profile.isMobile ? 0.007 : 0.006,
    })
    return {
      mat,
      texture: baked.texture,
      object: cloud(mat, { position, aPath, aOffset, aSpeed, aScale, aColor }),
    }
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

    const flow = fadeWindow(p, 0.58, 0.695, 0.035, 0.028)
    mats.tube.uniforms.uFlow.value = flow * 0.5
    mats.strand.uniforms.uFlow.value = flow * 0.14

    mats.strand.uniforms.uReveal.value = lerp(-0.2, 1.24, grown)
    mats.strand.uniforms.uOpacity.value = 0.235 * alive
    strands.visible = alive > 0.005

    streams.mat.uniforms.uOpacity.value = 0.36 * flow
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
