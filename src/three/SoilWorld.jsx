import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { makeSoilMaterial, PALETTE } from './materials'
import { makePointsMaterial } from './fx'
import { cloud, randArray } from './objects'
import { WORLD } from '../data/story'
import { envState } from '../lib/env'
import { makeRng, clamp, smootherstep } from '../lib/math'
import { scroll } from '../lib/scroll'

// Subsurface soil and the suspended mineral particles around the roots.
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

  useEffect(
    () => () => {
      soilGeo.dispose()
      soilMat.dispose()
      motes.object.geometry.dispose()
      motes.mat.dispose()
    },
    [soilGeo, soilMat, motes]
  )

  useFrame(() => {
    const p = scroll.p
    const dens = clamp(envState.particleDensity, 0, 1.2)

    shell.current.visible = p > 0.53 && p < 0.782

    const soilVis = envState.soil * (1 - smootherstep(0.49, 0.553, p))
    motes.mat.uniforms.uOpacity.value = 0.42 * soilVis * (0.5 + 0.5 * dens)
    motes.object.visible = soilVis > 0.01
  })

  return (
    <group>
      <mesh ref={shell} geometry={soilGeo} material={soilMat} visible={false} />
      <group position={[0, -1.7, 0]}>
        <primitive object={motes.object} />
      </group>
    </group>
  )
}
