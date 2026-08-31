import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { buildRiceGrain } from './geometry/grain'
import { addConstAttribute } from './geometry/tube'
import { makeSeedMaterial, PALETTE } from './materials'
import { makeStrandMaterial } from './fx'
import { lines } from './objects'
import { WORLD } from '../data/story'
import { setSpace } from '../lib/anchors'
import { sampleTrack, smootherstep } from '../lib/math'
import { PLANT_ROT } from '../data/camera'
import { scroll } from '../lib/scroll'

/**
 * Section 9 — the seed anatomy plate. Four nested shells (husk, bran,
 * endosperm, embryo) with a longitudinal cutaway that opens as the camera
 * arrives, so the section is revealed rather than pre-modelled.
 *
 * The grain hangs in the plant's space for layout, but cancels the plant's
 * rotation: it is a specimen on its own turntable, and the cut face has to stay
 * turned toward the camera.
 */

const GRAIN_Y = WORLD.grainY

export default function RiceGrain({ profile }) {
  const group = useRef()

  const geo = useMemo(() => {
    const g = buildRiceGrain({ length: 0.5, quality: profile.tier === 'low' ? 'low' : 'high' })
    /* the embryo sphere and the bristles predate the shader contracts they now
       feed, so they get their missing constant attributes here */
    addConstAttribute(g.germ, 'aT', 0.42)
    addConstAttribute(g.bristles, 'aRand', 0.5)
    return g
  }, [profile])

  const mats = useMemo(
    () => ({
      hull: makeSeedMaterial({
        colorA: PALETTE.hullDeep,
        colorB: PALETTE.hull,
        wire: 0.6,
        noise: 1,
      }),
      bran: makeSeedMaterial({
        colorA: PALETTE.branDeep,
        colorB: PALETTE.bran,
        cutStart: 0.082,
        wire: 0.22,
        noise: 0.55,
      }),
      endo: makeSeedMaterial({
        colorA: PALETTE.endoDeep,
        colorB: PALETTE.endo,
        cutStart: 0.074,
        wire: 0.12,
        noise: 0.16,
        translucent: 1,
      }),
      germ: makeSeedMaterial({
        colorA: PALETTE.germDeep,
        colorB: PALETTE.germ,
        cutStart: 0.066,
        noise: 0.2,
        translucent: 0.6,
        glow: 0.3,
      }),
      awn: makeSeedMaterial({
        colorA: PALETTE.hullDeep,
        colorB: PALETTE.spikeTip,
        noise: 0.35,
      }),
      bristle: makeStrandMaterial({
        colorA: PALETTE.spikeTip,
        colorB: PALETTE.hull,
        opacity: 0,
        reveal: 1.3,
        tipBias: 0.85,
        sway: 0,
        life: 0.25,
      }),
    }),
    []
  )

  const bristles = useMemo(() => lines(geo.bristles, mats.bristle), [geo, mats])

  useEffect(() => {
    setSpace('grain', group.current)
    return () => setSpace('grain', null)
  }, [])

  useEffect(
    () => () => {
      for (const g of [geo.hull, geo.bran, geo.endosperm, geo.germ, geo.awn, geo.bristles]) g.dispose()
      for (const m of Object.values(mats)) m.dispose()
    },
    [geo, mats]
  )

  useFrame(() => {
    const p = scroll.p
    const g = group.current

    /* cancel the parent plant's slow turn, then add the specimen's own */
    g.rotation.y = -sampleTrack(PLANT_ROT, p) + 0.3 + smootherstep(0.88, 1, p) * 0.26

    const reveal = smootherstep(0.882, 0.924, p) * (1 - smootherstep(0.968, 0.998, p))
    const cut = smootherstep(0.905, 0.945, p)
    g.visible = reveal > 0.004

    mats.hull.uniforms.uReveal.value = reveal
    mats.hull.uniforms.uCut.value = cut
    for (const key of ['bran', 'endo', 'germ']) {
      mats[key].uniforms.uReveal.value = reveal
      mats[key].uniforms.uCut.value = cut
    }
    /* the awn is never sectioned — a needle sliced in half just reads as broken */
    mats.awn.uniforms.uReveal.value = reveal * 0.85
    mats.bristle.uniforms.uOpacity.value = 0.42 * reveal * (1 - cut * 0.85)
    bristles.visible = reveal > 0.01 && cut < 0.99
  })

  return (
    <group ref={group} position={[0, GRAIN_Y, 0]} scale={0.92} visible={false}>
      <mesh geometry={geo.hull} material={mats.hull} />
      <mesh geometry={geo.bran} material={mats.bran} />
      <mesh geometry={geo.endosperm} material={mats.endo} />
      <mesh geometry={geo.germ} material={mats.germ} />
      <mesh geometry={geo.awn} material={mats.awn} />
      <primitive object={bristles} />
    </group>
  )
}
