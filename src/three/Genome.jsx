import { useMemo, useRef, useEffect } from 'react'
import { Vector3 } from 'three'
import { useFrame } from '@react-three/fiber'
import { buildDnaHelix, buildDnaSurface } from './geometry/dna'
import { makeDnaMaterial, makeDnaSurfaceMaterial, makePointsMaterial } from './fx'
import { cloud, randArray } from './objects'
import { WORLD } from '../data/story'
import { FOLLOW_START } from '../data/camera'
import { setSpace } from '../lib/anchors'
import { makeRng, smootherstep, fadeWindow, lerp, invlerp } from '../lib/math'
import { rigState } from './CameraRig'
import { envU } from '../lib/env'

export default function Genome({ profile, roots, embryo }) {
  const bundle = useRef()
  const rollAxis = useMemo(() => new Vector3(), [])
  const fibres = useMemo(() => buildDnaHelix(roots, profile.tier === 'low'), [profile, roots])
  const material = useMemo(() => makeDnaMaterial(WORLD.dnaHeight), [])

  const surface = useRef()
  const grains = useMemo(() => buildDnaSurface(profile.tier), [profile.tier])
  const grainMaterial = useMemo(
    () => makeDnaSurfaceMaterial(material, profile.reducedMotion),
    [material, profile.reducedMotion]
  )

  const specks = useMemo(() => {
    const rng = makeRng(433)
    const n = Math.round(profile.dnaAmbient * 0.20)
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 0.30 + Math.pow(rng(), 1.2) * 1.42
      const a = rng() * Math.PI * 2
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = (rng() - 0.5) * 2.8
      pos[i * 3 + 2] = Math.sin(a) * r
    }
    const mat = makePointsMaterial({
      colorA: '#8ba3ac', colorB: '#d5c7ad', size: 0.006,
      opacity: 0, drift: 0.032, rise: 0.009, span: 2.8, flicker: 0.56, glow: 0.3,
    })
    return cloud(mat, {
      position: pos, aSeed: randArray(n, rng), aScale: randArray(n, rng, 1.3, 0.3), aTint: randArray(n, rng),
    })
  }, [profile])

  useEffect(() => {
    setSpace('dna', bundle.current)
    return () => setSpace('dna', null)
  }, [])

  useEffect(() => () => {
    grains.dispose()
    grainMaterial.dispose()
    fibres.dispose()
    material.dispose()
    specks.geometry.dispose()
    specks.material.dispose()
  }, [fibres, material, grains, grainMaterial, specks])

  useFrame(() => {
    const p = envU.uProgress.value
    const u = material.uniforms
    const pull = rigState.pullback
    const opacity = smootherstep(0.53, 0.572, p) * (1 - smootherstep(0.60, 0.82, pull))
    const group = bundle.current
    group.visible = opacity > 0.001
    if (!group.visible) return

    // Track the same cluster at the lens depth in both directions.
    const a = roots.focus
    const travel = invlerp(a.y - 0.005, WORLD.dnaY, rigState.position.y)
    if (embryo.active) {
      // DNA starts in the rotating plant's space. Follow the same point on
      // the grain in world space without swapping meshes or resetting time.
      group.parent.worldToLocal(group.position.copy(embryo.centre))
      group.quaternion.copy(group.parent.quaternion).invert()
      rollAxis.set(0, 0, 1).applyQuaternion(group.quaternion)
      group.quaternion.setFromAxisAngle(rollAxis, embryo.tilt)
      group.scale.setScalar(embryo.scale)
    } else {
      group.position.set(a.x, lerp(a.y, WORLD.dnaY, travel), a.z * (1 - travel))
      group.quaternion.identity()
      group.scale.setScalar(1)
    }
    u.uFocus.value = rigState.focus
    // Keep the fibres gathered while the lens is below the root tips.
    const collected = smootherstep(0, 0.16, travel)
    u.uHeat.value = Math.max(smootherstep(0.685, 0.756, p), collected)
    u.uGather.value = Math.max(smootherstep(FOLLOW_START, 0.756, p), collected)
    u.uTwist.value = Math.max(smootherstep(0.739, 0.811, p), smootherstep(0.16, 0.94, travel))
    // Keep the dwindling filaments from piling up into a white spot.
    u.uOpacity.value = opacity * (1 + 1.7 * pull) * group.scale.x
    surface.current.visible = u.uTwist.value > 0.2
    grainMaterial.uniforms.uEmission.value = 1 - smootherstep(0, 0.58, pull)
    specks.material.uniforms.uOpacity.value = 0.14 * fadeWindow(p, 0.756, 0.909, 0.056, 0.03)
    specks.visible = specks.material.uniforms.uOpacity.value > 0.001
  })

  return (
    <group ref={bundle} visible={false}>
      <mesh geometry={fibres} material={material} frustumCulled={false} />
      <points ref={surface} geometry={grains} material={grainMaterial} frustumCulled={false} />
      <primitive object={specks} />
    </group>
  )
}
