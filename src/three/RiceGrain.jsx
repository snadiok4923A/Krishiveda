import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { buildRiceGrain } from './geometry/grain'
import { addConstAttribute } from './geometry/tube'
import { makeSeedMaterial, PALETTE } from './materials'
import { makeStrandMaterial } from './fx'
import { lines } from './objects'
import { WORLD } from '../data/story'
import { setSpace } from '../lib/anchors'
import { smootherstep } from '../lib/math'
import { rigState } from './CameraRig'
import GrainWordmark from './GrainWordmark'

const LENGTH = 0.5
const PERIOD = 76

// Project the cut surface and its four markers using the same elliptical
// cross-section. The labels never have to pass through the back of the husk.
function surface(point, view, height, width, side) {
  const radius = 0.132 * LENGTH * width * Math.sqrt(Math.sin(Math.PI * (height + 0.5) ** 0.9))
  const front = Math.sqrt(1 - side * side)
  point.set(radius * (view.x * front + view.y * side), height * LENGTH,
    0.74 * radius * (view.y * front - view.x * side))
}

export default function RiceGrain({ profile }) {
  const group = useRef()
  const phase = useRef(0)
  const eye = useMemo(() => new THREE.Vector3(), [])
  const anchors = useMemo(() => ({
    hull: new THREE.Vector3(), bran: new THREE.Vector3(), endosperm: new THREE.Vector3(),
    germ: new THREE.Vector3(0.012 * LENGTH, -0.335 * LENGTH, 0),
  }), [])

  const geo = useMemo(() => {
    const g = buildRiceGrain({ length: LENGTH, quality: profile.tier === 'low' ? 'low' : 'high' })
    addConstAttribute(g.germ, 'aT', 0.42)
    addConstAttribute(g.bristles, 'aRand', 0.5)
    return g
  }, [profile])

  const mats = useMemo(() => ({
    hull: makeSeedMaterial({ colorA: '#916130', colorB: '#eca959', aperture: 0.82 }),
    bran: makeSeedMaterial({ colorA: '#bc7a39', colorB: '#f4c87f', aperture: 0.78, noise: 0.67 }),
    endo: makeSeedMaterial({
      colorA: PALETTE.endoDeep, colorB: PALETTE.endo, noise: 0.24, translucent: 1,
    }),
    germ: makeSeedMaterial({
      colorA: PALETTE.germDeep, colorB: PALETTE.germ, noise: 0.3, translucent: 0.5, glow: 0.24,
    }),
    awn: makeSeedMaterial({ colorA: PALETTE.hull, colorB: PALETTE.spikeTip, noise: 0.42 }),
    bristle: makeStrandMaterial({
      colorA: PALETTE.spikeTip, colorB: PALETTE.hull, opacity: 0, reveal: 1.3,
      tipBias: 0.85, sway: 0, life: 0,
    }),
  }), [])
  const bristles = useMemo(() => lines(geo.bristles, mats.bristle), [geo, mats])

  useEffect(() => {
    group.current.userData.anchors = anchors
    setSpace('grain', group.current)
    return () => setSpace('grain', null)
  }, [anchors])

  useEffect(() => () => {
    for (const g of [geo.hull, geo.bran, geo.endosperm, geo.germ, geo.awn, geo.bristles]) g.dispose()
    for (const m of Object.values(mats)) m.dispose()
  }, [geo, mats])

  useFrame(({ camera }, dt) => {
    const pull = rigState.pullback
    const g = group.current
    const reveal = smootherstep(0.10, 0.61, pull)
    g.visible = reveal > 0.001
    if (!g.visible) return

    // Stop advancing when off screen or when motion reduction is requested.
    if (!profile.reducedMotion) {
      phase.current += Math.min(dt, 0.1) * (2 * Math.PI / PERIOD) * smootherstep(0.28, 0.88, pull)
    }
    const angle = phase.current
    g.rotation.set(0.026 * Math.sin(3 * angle), angle + 0.14, 0.049 * Math.sin(4 * angle), 'ZXY')
    g.worldToLocal(eye.copy(camera.position))
    const view = mats.hull.uniforms.uView.value.set(eye.x, eye.z / 0.74).normalize()
    mats.bran.uniforms.uView.value.copy(view)
    surface(anchors.hull, view, 0.295, 1, 0.919)
    surface(anchors.bran, view, -0.23, 0.9, 0.84)
    surface(anchors.endosperm, view, 0.189, 0.79, -0.50)

    mats.hull.uniforms.uReveal.value = reveal
    mats.bran.uniforms.uReveal.value = smootherstep(0.16, 0.69, pull)
    mats.endo.uniforms.uReveal.value = 0.12 * smootherstep(0.13, 0.50, pull) + 0.88 * smootherstep(0.46, 0.96, pull)
    mats.germ.uniforms.uReveal.value = smootherstep(0.44, 0.83, pull)
    mats.awn.uniforms.uReveal.value = reveal
    mats.bristle.uniforms.uOpacity.value = 0.22 * smootherstep(0.62, 0.95, pull)
  })

  return (
    <>
      <GrainWordmark />
      <group ref={group} position={[0, WORLD.dnaY, 0]} scale={WORLD.grainLength / LENGTH} visible={false}>
        <mesh geometry={geo.endosperm} material={mats.endo} renderOrder={1} />
        <mesh geometry={geo.germ} material={mats.germ} renderOrder={2} />
        <mesh geometry={geo.bran} material={mats.bran} renderOrder={3} />
        <mesh geometry={geo.hull} material={mats.hull} renderOrder={4} />
        <mesh geometry={geo.awn} material={mats.awn} renderOrder={5} />
        <primitive object={bristles} renderOrder={6} />
      </group>
    </>
  )
}
