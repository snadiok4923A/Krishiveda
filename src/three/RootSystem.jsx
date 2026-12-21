import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { plantU } from './materials'
import { ROOT_VERT, ROOT_FRAG, ION_VERT, ION_FRAG } from './shaders/rootGlsl'
import { envU } from '../lib/env'
import { rigState } from './CameraRig'
import { makeStrandMaterial } from './fx'
import { cloud, lines } from './objects'
import { smootherstep, fadeWindow, lerp } from '../lib/math'
import { scroll } from '../lib/scroll'

// A single batch of soft pinpoints rides the leading edges of the pulses.
// Use the same arc lengths as the tube shader and the six leader lines.
function makeIons({ routes, primaries }, uniforms) {
  const count = routes.reduce((sum, route) => sum + route.count, 0)
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader: ION_VERT, fragmentShader: ION_FRAG,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  })
  const points = cloud(material, {
    position: new Float32Array(count * 3),
    aColor: new Float32Array(count * 3),
    aT: new Float32Array(count),
  })
  points.renderOrder = 1
  const { position, aColor, aT } = points.geometry.attributes
  position.setUsage(THREE.DynamicDrawUsage)
  aT.setUsage(THREE.DynamicDrawUsage)
  let k = 0
  for (const { count, color, gain } of routes) {
    for (let j = 0; j < count; j++) {
      aColor.setXYZ(k++, color.r * gain, color.g * gain, color.b * gain)
    }
  }
  const p = new THREE.Vector3()
  function update() {
    points.visible = uniforms.uFlow.value > 0.001
    if (!points.visible) return
    const time = uniforms.uTime.value * uniforms.uSpeedScale.value
    let k = 0
    for (let i = 0; i < routes.length; i++) {
      const { count, phase, speed } = routes[i]
      const offset = (phase + speed * time) % 1
      for (let j = 1; j <= count; j++) {
        const t = (j - offset) / count
        primaries[i].getPointAt(t, p)
        position.setXYZ(k, p.x, p.y, p.z)
        aT.setX(k++, t)
      }
    }
    position.needsUpdate = aT.needsUpdate = true
  }
  return { points, update }
}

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
        opacity: 0,
        reveal: 0,
        tipBias: 0.08,
        sway: 0,
      }),
    }),
    [profile.reducedMotion]
  )

  const strands = useMemo(() => lines(roots.strands, mats.strand), [roots, mats])
  const ions = useMemo(() => makeIons(roots, mats.tube.uniforms), [roots, mats])

  useEffect(
    () => () => {
      roots.strands.dispose()
      mats.tube.dispose()
      mats.strand.dispose()
      ions.points.geometry.dispose()
      ions.points.material.dispose()
    },
    [mats, roots, ions]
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
    ions.update()

    mats.strand.uniforms.uReveal.value = lerp(-0.2, 1.24, grown)
    mats.strand.uniforms.uOpacity.value = 0.295 * alive
    strands.visible = alive > 0.005
  })

  return (
    <group>
      <mesh ref={tubeRef} geometry={roots.tubes} material={mats.tube} visible={false} />
      <primitive object={strands} />
      <primitive object={ions.points} />
    </group>
  )
}
