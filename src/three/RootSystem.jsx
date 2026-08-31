import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { makeStemMaterial, PALETTE, C } from './materials'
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
      tube: makeStemMaterial({
        colorA: PALETTE.rootA,
        colorB: PALETTE.rootB,
        sway: 0,
        spec: 0.1,
        flow: 0,
        flowColor: PALETTE.amber,
        /* negative, so the sap pulse climbs from the tips back toward the crown */
        flowSpeed: -0.26,
        fadeU: { value: 0 },
      }),
      strand: makeStrandMaterial({
        colorA: PALETTE.rootA,
        colorB: PALETTE.rootB,
        flowColor: PALETTE.amber,
        opacity: 0,
        reveal: 0,
        tipBias: 0.62,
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
      size: profile.isMobile ? 0.026 : 0.021,
    })
    return {
      mat,
      texture: baked.texture,
      object: cloud(mat, { position, aPath, aOffset, aSpeed, aScale, aColor }),
    }
  }, [roots, profile])

  useEffect(
    () => () => {
      mats.tube.dispose()
      mats.strand.dispose()
      streams.object.geometry.dispose()
      streams.mat.dispose()
      streams.texture.dispose()
    },
    [mats, streams]
  )

  useFrame(() => {
    const p = scroll.p

    /* the roots grow in as the camera drops, then dissolve into the morph */
    const grown = smootherstep(0.4, 0.56, p)
    const alive = grown * (1 - smootherstep(0.7, 0.79, p))

    mats.tube.uniforms.uFade.value = alive
    tubeRef.current.visible = alive > 0.005

    const flow = fadeWindow(p, 0.55, 0.75, 0.05, 0.07)
    mats.tube.uniforms.uFlow.value = flow * 0.5
    mats.strand.uniforms.uFlow.value = flow * 0.85

    mats.strand.uniforms.uReveal.value = lerp(-0.2, 1.24, grown)
    mats.strand.uniforms.uOpacity.value = 0.6 * alive
    strands.visible = alive > 0.005

    streams.mat.uniforms.uOpacity.value = 0.9 * flow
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
