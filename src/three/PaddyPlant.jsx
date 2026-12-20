import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { buildPaddyPlant } from './geometry/plant'
import { buildGrainGeometry } from './geometry/panicle'
import { makeRiceBladeMaterial, makeStemMaterial, makeSpikeletMaterial, PALETTE } from './materials'
import { instanced, randArray } from './objects'
import { PLANT_ROT, PLANT_Y, PLANT_SCALE, PLANT_FADE } from '../data/camera'
import { sampleTrack, fadeWindow, makeRng } from '../lib/math'
import { scroll } from '../lib/scroll'
import { setSpace } from '../lib/anchors'
import useShootLight from './useShootLight'
import { plantU } from './materials'

// One slow, varying breeze for the whole plant. The heavier stalk trails it
// slightly, but there is no delay from one end of a stem to the other.
function breeze(t) {
  const envelope = 0.58 + 0.15 * Math.sin(0.33 * t + 0.6)
  return envelope * Math.sin(0.97 * t) + 0.17 * Math.sin(1.56 * t + 0.28)
}

/**
 * The hero paddy plant, and the space every other part of the organism lives in.
 * `plantSpace` carries the scroll-driven rotation the whole journey is built
 * around; the aerial parts fade out once the camera is deep underground, while
 * children (roots, streams, DNA) stay put in the same coordinate frame.
 */
export default function PaddyPlant({ profile, children }) {
  const space = useRef()
  const aerial = useRef()
  useShootLight(aerial, profile.tier)

  const built = useMemo(
    () =>
      buildPaddyPlant({
        leafSegments: profile.leafSegments,
        radial: profile.tubeRadial,
      }),
    [profile]
  )

  const mats = useMemo(
    () => ({
      leaf: makeRiceBladeMaterial(),
      culm: makeStemMaterial({
        nodes: 5,
        flow: 0,
        flowColor: PALETTE.lime,
        flowSpeed: 0.17,
      }),
      panicle: makeStemMaterial({
        colorA: PALETTE.panicleA,
        colorB: PALETTE.panicleB,
        spec: 0.3,
      }),
      spikelet: makeSpikeletMaterial(),
    }),
    []
  )

  const spikelets = useMemo(() => {
    const geo = buildGrainGeometry({
      segments: profile.tier === 'low' ? 8 : 14,
      rings: profile.tier === 'low' ? 10 : 16,
    })
    return instanced(geo, mats.spikelet, built.grains.instanceMatrix, built.grains.count, {
      aInstRand: built.grains.rand,
      aInstExposure: built.grains.exposure,
    })
  }, [built, mats, profile])

  useEffect(() => {
    aerial.current.userData.anchors = built.anchors
    setSpace('shoot', aerial.current)
    setSpace('plant', space.current)
    return () => {
      setSpace('plant', null)
      setSpace('shoot', null)
    }
  }, [built])

  useEffect(
    () => () => {
      built.culms.dispose()
      built.leaves.dispose()
      built.panicleStems.dispose()
      spikelets.geometry.dispose()
      Object.values(mats).forEach((m) => m.dispose())
    },
    [built, mats, spikelets]
  )

  // Transform the shared space before the field checks camera visibility.
  useFrame(({ clock }) => {
    const p = scroll.p
    const g = space.current
    if (!g) return
    g.rotation.y = sampleTrack(PLANT_ROT, p)
    g.position.y = sampleTrack(PLANT_Y, p)
    const s = sampleTrack(PLANT_SCALE, p)
    g.scale.setScalar(s)

    // Pivot the intact culms and grain heads at the crown. The roots and
    // the field are siblings of this group and stay planted.
    const time = clock.elapsedTime
    const wind = plantU.uWind.value * (profile.reducedMotion ? 0.18 : 1)
    const lean = 0.058 * wind * breeze(time - 0.2)
    const leaf = mats.leaf.uniforms
    aerial.current.quaternion.setFromAxisAngle(leaf.uBendAxis.value, lean)
    leaf.uGust.value = wind * breeze(time)
    leaf.uFlutter.value = 0.105 * wind

    if (p > 0.33 && p < 0.44) {
      for (const { point, rest, arm, give, phase } of built.markers) {
        const bend = give * (leaf.uGust.value + leaf.uFlutter.value * Math.sin(1.74 * time + phase))
        point.crossVectors(leaf.uBendAxis.value, arm).multiplyScalar(bend).add(rest)
      }
    }
    // Extend the upper plant into the maturity close-up, keeping roots fixed.
    aerial.current.scale.y = 1 + 0.082 * plantU.uMature.value
    const fade = sampleTrack(PLANT_FADE, p)
    plantU.uFade.value = fade
    aerial.current.visible = fade > 0.008

    /* sap pulses climb the culm exactly while the uptake chapter is on screen */
    mats.culm.uniforms.uFlow.value = fadeWindow(p, 0.54, 0.74, 0.06, 0.06) * 0.55
  }, -1)

  return (
    <group ref={space}>
      <group ref={aerial}>
        <mesh geometry={built.culms} material={mats.culm} />
        <mesh geometry={built.leaves} material={mats.leaf} />
        <mesh geometry={built.panicleStems} material={mats.panicle} />
        <primitive object={spikelets} />
      </group>
      {children}
    </group>
  )
}

/** Pollen / dust motes that ride the air around the plant. */
export function useDustCloud(count, rng = makeRng(77)) {
  return useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 0.4 + Math.pow(rng(), 0.6) * 7
      const a = rng() * Math.PI * 2
      pos[i * 3 + 0] = Math.cos(a) * r
      pos[i * 3 + 1] = (rng() - 0.2) * 4.2
      pos[i * 3 + 2] = Math.sin(a) * r
    }
    return {
      position: pos,
      aSeed: randArray(count, rng),
      aScale: randArray(count, rng, 1.4, 0.35),
      aTint: randArray(count, rng),
    }
  }, [count])
}

export { THREE }
