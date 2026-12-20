import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { buildRiceGrain, FLAT, radius } from './geometry/grain'
import { addConstAttribute } from './geometry/tube'
import { makeSeedMaterial } from './materials'
import { makeStrandMaterial } from './fx'
import { lines } from './objects'
import { WORLD } from '../data/story'
import { setSpace } from '../lib/anchors'
import { smootherstep } from '../lib/math'
import { rigState } from './CameraRig'
import GrainWordmark from './GrainWordmark'
import GrainLattice from './GrainLattice'

const PERIOD = 76

// Project all four markers on the same elliptical section as the cutaway.
function surface(point, view, t, width, side) {
  const r = radius(t) * width
  const front = Math.sqrt(1 - side * side)
  point.set(r * (view.x * front + view.y * side), t - 0.5,
    FLAT * r * (view.y * front - view.x * side))
}

export default function RiceGrain({ profile }) {
  const group = useRef()
  const section = useRef()
  const phase = useRef(0)
  const eye = useMemo(() => new THREE.Vector3(), [])
  const anchors = useMemo(() => ({
    hull: new THREE.Vector3(), bran: new THREE.Vector3(),
    endosperm: new THREE.Vector3(), germ: new THREE.Vector3(),
  }), [])

  const low = profile.tier === 'low'
  const geo = useMemo(() => {
    const g = buildRiceGrain(low)
    addConstAttribute(g.bristles, 'aRand', 0.5)
    return g
  }, [low])
  const mats = useMemo(() => ({
    hull: makeSeedMaterial('HULL', low),
    bran: makeSeedMaterial('BRAN', low),
    endo: makeSeedMaterial('ENDOSPERM', low),
    germ: makeSeedMaterial('GERM', low),
    scale: makeSeedMaterial('SCALE', low),
    awn: makeSeedMaterial('AWN', low),
    bristle: makeStrandMaterial({
      colorA: '#cf9d61', colorB: '#fff1c3', opacity: 0, reveal: 1.3,
      tipBias: 0.38, sway: 0, life: 0,
    }),
  }), [low])
  const bristles = useMemo(() => lines(geo.bristles, mats.bristle), [geo, mats])

  useEffect(() => {
    group.current.userData.anchors = anchors
    setSpace('grain', group.current)
    return () => setSpace('grain', null)
  }, [anchors])

  useEffect(() => () => {
    for (const g of Object.values(geo)) g.dispose()
    for (const m of Object.values(mats)) m.dispose()
  }, [geo, mats])

  useFrame(({ camera, size }, dt) => {
    const pull = rigState.pullback
    const g = group.current
    const reveal = smootherstep(0.10, 0.61, pull)
    g.visible = reveal > 0.001
    if (!g.visible) return

    if (!profile.reducedMotion) {
      phase.current += Math.min(dt, 0.1) * (2 * Math.PI / PERIOD) * smootherstep(0.28, 0.88, pull)
    }
    const angle = phase.current
    const tilt = 0.23 + 0.19 * smootherstep(0.52, 1.22, size.width / size.height)
    g.rotation.set(0.024 * Math.sin(3 * angle), angle + 0.14,
      (-tilt + 0.034 * Math.sin(2 * angle)) * smootherstep(0.28, 0.94, pull), 'ZXY')
    g.worldToLocal(eye.copy(camera.position))
    const view = mats.hull.uniforms.uView.value.set(eye.x, eye.z / FLAT).normalize()
    mats.bran.uniforms.uView.value.copy(view)
    mats.endo.uniforms.uView.value.copy(view)
    section.current.rotation.y = Math.atan2(view.x, view.y)
    surface(anchors.hull, view, 0.727, 1, 0.48)
    surface(anchors.bran, view, 0.356, 0.90, 0.54)
    surface(anchors.endosperm, view, 0.214, 0.775, -0.51)
    surface(anchors.germ, view, 0.142, 0.88, 0.04)

    // Let the helix show through as the camera comes out of the grain.
    const cut = smootherstep(0.48, 0.92, pull)
    mats.hull.uniforms.uSection.value = cut
    mats.bran.uniforms.uSection.value = cut
    mats.endo.uniforms.uSection.value = cut
    mats.hull.uniforms.uReveal.value = reveal
    mats.bran.uniforms.uReveal.value = smootherstep(0.16, 0.69, pull)
    mats.endo.uniforms.uReveal.value = 0.12 * smootherstep(0.13, 0.50, pull) + 0.88 * smootherstep(0.46, 0.96, pull)
    mats.germ.uniforms.uReveal.value = smootherstep(0.44, 0.83, pull)
    mats.scale.uniforms.uReveal.value = smootherstep(0.58, 0.92, pull)
    mats.awn.uniforms.uReveal.value = reveal
    mats.bristle.uniforms.uOpacity.value = 0.86 * smootherstep(0.62, 0.95, pull)
    // Once the shell solidifies it also occludes the far side of the lattice.
    mats.hull.depthWrite = pull > 0.75
    mats.endo.depthWrite = pull > 0.95
  })

  return (
    <>
      <GrainWordmark />
      <group ref={group} position={[0, WORLD.dnaY, 0]} scale={WORLD.grainLength} visible={false}>
        <mesh geometry={geo.endosperm} material={mats.endo} renderOrder={1} />
        <mesh geometry={geo.bran} material={mats.bran} renderOrder={3} />
        <mesh geometry={geo.hull} material={mats.hull} renderOrder={4} />
        <mesh geometry={geo.awn} material={mats.awn} renderOrder={5} />
        <group scale={[1, 1, FLAT]}>
          <group ref={section}>
            <mesh geometry={geo.germ} material={mats.germ} renderOrder={2} />
            <mesh geometry={geo.left} material={mats.scale} renderOrder={5} />
            <mesh geometry={geo.right} material={mats.scale} renderOrder={5} />
          </group>
        </group>
        <primitive object={bristles} renderOrder={6} />
        <GrainLattice />
      </group>
    </>
  )
}
