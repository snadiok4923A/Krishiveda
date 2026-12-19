import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { buildTaperedTube, curveFrom } from './geometry/tube'
import { makeSoilMaterial, PALETTE } from './materials'
import { makePointsMaterial, makeMicroMaterial } from './fx'
import { cloud, instanced, randArray } from './objects'
import { WORLD } from '../data/story'
import { envState } from '../lib/env'
import { makeRng, clamp, smootherstep } from '../lib/math'
import { scroll } from '../lib/scroll'

/**
 * Sections 5 and 7's environment: the soil volume the camera drops into, the
 * mineral grit hanging in it, and the microorganisms that make the deep space
 * feel inhabited rather than empty. Everything here is environment — the roots
 * themselves belong to the plant.
 */

const TOP = -0.05
const FLOOR = WORLD.soilFloor

export default function SoilWorld({ profile }) {
  const shell = useRef()

  const soilGeo = useMemo(() => {
    const h = TOP - FLOOR
    const g = new THREE.CylinderGeometry(4.4, 3.5, h, profile.tier === 'low' ? 28 : 44, 1, true)
    g.translate(0, TOP - h / 2, 0)
    return g
  }, [profile])

  const soilMat = useMemo(() => makeSoilMaterial({ floor: FLOOR }), [])

  /* ---- mineral motes drifting in the soil ---- */
  const motes = useMemo(() => {
    const rng = makeRng(131)
    const n = profile.soilMotes
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 0.12 + Math.pow(rng(), 0.55) * 3.3
      const a = rng() * Math.PI * 2
      pos[i * 3 + 0] = Math.cos(a) * r
      pos[i * 3 + 1] = (rng() - 0.5) * 3.1
      pos[i * 3 + 2] = Math.sin(a) * r
    }
    const mat = makePointsMaterial({
      colorA: PALETTE.amber,
      colorB: PALETTE.rootB,
      size: 0.0095,
      opacity: 0,
      drift: 0.055,
      rise: -0.012,
      span: 3.2,
      flicker: 0.4,
      glow: 0.35,
    })
    return {
      mat,
      object: cloud(mat, {
        position: pos,
        aSeed: randArray(n, rng),
        aScale: randArray(n, rng, 1.5, 0.4),
        aTint: randArray(n, rng),
      }),
    }
  }, [profile])

  /* ---- microorganisms ---- */
  const micro = useMemo(() => {
    const rng = makeRng(311)
    const geo = buildTaperedTube(
      curveFrom([
        [0, -0.15, 0],
        [0.012, -0.05, 0.01],
        [-0.008, 0.05, -0.006],
        [0.006, 0.15, 0.004],
      ]),
      { samples: 14, radial: 4, radius: (t) => 0.0072 * Math.sin(Math.PI * t) + 0.0009 }
    )
    const n = profile.micro
    const matrix = new Float32Array(n * 16)
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const p = new THREE.Vector3()
    const s = new THREE.Vector3()
    for (let i = 0; i < n; i++) {
      const deep = i % 5 >= 3 /* two in five drift in the space below the soil */
      const r = deep ? 0.6 + rng() * 2.1 : 0.7 + rng() * 2.9
      const a = rng() * Math.PI * 2
      p.set(
        Math.cos(a) * r,
        deep ? -4.1 - rng() * 2.6 : -0.3 - rng() * 2.7,
        Math.sin(a) * r
      )
      e.set(rng() * Math.PI, rng() * Math.PI * 2, rng() * Math.PI, 'YXZ')
      q.setFromEuler(e)
      const k = 0.7 + rng() * 1.6
      s.set(k, k * (0.8 + rng() * 0.9), k)
      m.compose(p, q, s).toArray(matrix, i * 16)
    }
    const mat = makeMicroMaterial({ opacity: 0 })
    return { geo, mat, object: instanced(geo, mat, matrix, n, { aInstRand: randArray(n, rng) }) }
  }, [profile])

  useEffect(
    () => () => {
      soilGeo.dispose()
      soilMat.dispose()
      motes.object.geometry.dispose()
      motes.mat.dispose()
      micro.geo.dispose()
      micro.mat.dispose()
    },
    [soilGeo, soilMat, motes, micro]
  )

  useFrame(() => {
    const p = scroll.p
    const dens = clamp(envState.particleDensity, 0, 1.2)

    shell.current.visible = p > 0.53 && p < 0.782

    const soilVis = envState.soil * (1 - smootherstep(0.49, 0.553, p))
    motes.mat.uniforms.uOpacity.value = 0.42 * soilVis * (0.5 + 0.5 * dens)
    motes.object.visible = soilVis > 0.01

    const life = envState.bio * smootherstep(0.86, 0.89, p) * (1 - smootherstep(0.898, 0.922, p)) * 0.45
    micro.mat.uniforms.uOpacity.value = 0.4 * life
    micro.object.visible = life > 0.015
  })

  return (
    <group>
      <mesh ref={shell} geometry={soilGeo} material={soilMat} visible={false} />
      <group position={[0, -1.7, 0]}>
        <primitive object={motes.object} />
      </group>
      <primitive object={micro.object} />
    </group>
  )
}
