import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { buildDnaHelix } from './geometry/dna'
import { PALETTE } from './materials'
import {
  makeMorphMaterial,
  makeDnaMaterial,
  makeDnaNodeMaterial,
  makePointsMaterial,
} from './fx'
import { cloud, instanced, randArray } from './objects'
import { WORLD } from '../data/story'
import { envState } from '../lib/env'
import { setSpace } from '../lib/anchors'
import { makeRng, smootherstep, fadeWindow, lerp, clamp } from '../lib/math'
import { scroll } from '../lib/scroll'

/**
 * Sections 7 and 8 — the roots become a signal, the signal becomes a genome.
 *
 * The morph cloud carries the exact points sampled from the root system the user
 * just watched up into a helix seat, so the transition is one continuous body of
 * matter rather than a crossfade between two effects. The helix itself assembles
 * bottom-up behind the arriving particles.
 */

const DNA_Y = WORLD.dnaY

export default function Genome({ profile, roots }) {
  const dnaRef = useRef()

  const helix = useMemo(
    () =>
      buildDnaHelix({
        height: WORLD.dnaHeight,
        radial: profile.tier === 'low' ? 5 : 6,
        bases: profile.tier === 'low' ? 26 : 34,
      }),
    [profile]
  )

  const mats = useMemo(
    () => ({
      strand: makeDnaMaterial({ height: WORLD.dnaHeight }),
      rung: makeDnaNodeMaterial({ height: WORLD.dnaHeight, colorA: '#3d8f80', colorB: PALETTE.bio }),
      node: makeDnaNodeMaterial({ height: WORLD.dnaHeight, colorA: PALETTE.bio, colorB: PALETTE.lime }),
    }),
    []
  )

  const parts = useMemo(() => {
    mats.rung.uniforms.uPulse.value = 0.35
    return {
      rungs: instanced(helix.rung, mats.rung, helix.rungMatrix, helix.rungCount, {
        aInstRand: helix.rungRand,
      }),
      nodes: instanced(helix.node, mats.node, helix.nodeMatrix, helix.nodeCount, {
        aInstRand: helix.nodeRand,
      }),
    }
  }, [helix, mats])

  /* ---- roots → particles → helix ---- */
  const morph = useMemo(() => {
    const rng = makeRng(401)
    const n = profile.morph
    const to = helix.samplePoints(n)
    for (let i = 0; i < n; i++) to[i * 3 + 1] += DNA_Y
    const mat = makeMorphMaterial({ size: profile.isMobile ? 0.017 : 0.013 })
    return {
      mat,
      object: cloud(mat, {
        position: roots.samplePoints(n),
        aTo: to,
        aSeed: randArray(n, rng),
        aScale: randArray(n, rng, 1.6, 0.5),
      }),
    }
  }, [helix, roots, profile])

  /* ---- bio specks suspended around the genome ---- */
  const specks = useMemo(() => {
    const rng = makeRng(433)
    const n = profile.dnaAmbient
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 0.35 + Math.pow(rng(), 0.7) * 2.5
      const a = rng() * Math.PI * 2
      pos[i * 3 + 0] = Math.cos(a) * r
      pos[i * 3 + 1] = (rng() - 0.5) * 3.8
      pos[i * 3 + 2] = Math.sin(a) * r
    }
    const mat = makePointsMaterial({
      colorA: PALETTE.bio,
      colorB: PALETTE.bone,
      size: 0.0075,
      opacity: 0,
      drift: 0.075,
      rise: 0.008,
      span: 3.9,
      flicker: 0.62,
      glow: 0.5,
    })
    return {
      mat,
      object: cloud(mat, {
        position: pos,
        aSeed: randArray(n, rng),
        aScale: randArray(n, rng, 1.4, 0.35),
        aTint: randArray(n, rng),
      }),
    }
  }, [profile])

  useEffect(() => {
    setSpace('dna', dnaRef.current)
    return () => setSpace('dna', null)
  }, [])

  useEffect(
    () => () => {
      helix.strands.dispose()
      helix.rung.dispose()
      helix.node.dispose()
      mats.strand.dispose()
      mats.rung.dispose()
      mats.node.dispose()
      morph.object.geometry.dispose()
      morph.mat.dispose()
      specks.object.geometry.dispose()
      specks.mat.dispose()
    },
    [helix, mats, morph, specks]
  )

  useFrame(() => {
    const p = scroll.p

    morph.mat.uniforms.uMorph.value = smootherstep(0.655, 0.8, p)
    const flight = fadeWindow(p, 0.655, 0.9, 0.04, 0.055)
    morph.mat.uniforms.uOpacity.value = 0.85 * flight
    morph.object.visible = flight > 0.008

    /* the helix assembles bottom-up just behind the arriving particles */
    const asm = smootherstep(0.715, 0.83, p)
    const reveal = lerp(-0.25, 1.25, asm)
    const glow = 0.45 + 0.75 * envState.bio
    mats.strand.uniforms.uReveal.value = reveal
    mats.strand.uniforms.uGlow.value = glow
    mats.rung.uniforms.uReveal.value = reveal
    mats.rung.uniforms.uGlow.value = glow * 0.85
    mats.node.uniforms.uReveal.value = reveal
    mats.node.uniforms.uGlow.value = glow
    dnaRef.current.visible = asm > 0.004 && p < 0.955

    const dens = clamp(envState.particleDensity, 0, 1.3)
    const air = fadeWindow(p, 0.66, 0.95, 0.05, 0.05)
    specks.mat.uniforms.uOpacity.value = 0.46 * air * (0.45 + 0.55 * dens)
    specks.object.visible = air > 0.01
  })

  return (
    <group>
      <primitive object={morph.object} />
      <group ref={dnaRef} position={[0, DNA_Y, 0]} visible={false}>
        <mesh geometry={helix.strands} material={mats.strand} />
        <primitive object={parts.rungs} />
        <primitive object={parts.nodes} />
      </group>
      <group position={[0, DNA_Y, 0]}>
        <primitive object={specks.object} />
      </group>
    </group>
  )
}
