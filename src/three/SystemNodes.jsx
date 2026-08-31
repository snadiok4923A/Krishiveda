import { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { makeMarkMaterial, makeLinkMaterial } from './fx'
import { PALETTE } from './materials'
import { cloud, lines } from './objects'
import { SYSTEM_NODES } from '../data/annotations'
import { fadeWindow } from '../lib/math'
import { scroll } from '../lib/scroll'

/**
 * Section 4 — the plant as a system. Eight measurement points float around the
 * plant, each with a thin technical line drawn back to the culm. One point cloud
 * plus one LineSegments batch, sequenced through an 8-slot fade array so each
 * node still gets its own reveal window.
 */

const ACCENT = {
  lime: PALETTE.lime,
  bio: PALETTE.bio,
  amber: PALETTE.amber,
  bone: PALETTE.bone,
}

const SEG = 14

/* the in-world fade array has eight slots, and there are exactly eight nodes */
const nodes = SYSTEM_NODES.slice(0, 8)

export default function SystemNodes() {
  const group = useRef()

  const built = useMemo(() => {
    const n = nodes.length
    const position = new Float32Array(n * 3)
    const aIdx = new Float32Array(n)
    const aColor = new Float32Array(n * 3)

    const lp = new Float32Array(n * SEG * 2 * 3)
    const lt = new Float32Array(n * SEG * 2)
    const lIdx = new Float32Array(n * SEG * 2)
    const lc = new Float32Array(n * SEG * 2 * 3)

    const c = new THREE.Color()
    const A = new THREE.Vector3()
    const B = new THREE.Vector3()
    const C = new THREE.Vector3()
    const P = new THREE.Vector3()
    const Q = new THREE.Vector3()
    let w = 0
    let wt = 0

    nodes.forEach((node, i) => {
      const [x, y, z] = node.local
      position[i * 3 + 0] = x
      position[i * 3 + 1] = y
      position[i * 3 + 2] = z
      aIdx[i] = i
      c.set(ACCENT[node.accent] || PALETTE.bone)
      aColor[i * 3 + 0] = c.r
      aColor[i * 3 + 1] = c.g
      aColor[i * 3 + 2] = c.b

      /* a shallow bow so the connector reads as drawn, not as a wireframe edge */
      A.set(0, node.link, 0)
      B.set(x, y, z)
      C.addVectors(A, B).multiplyScalar(0.5)
      C.y += 0.1
      C.x += x * 0.12
      C.z += z * 0.12

      for (let s = 0; s < SEG; s++) {
        const t0 = s / SEG
        const t1 = (s + 1) / SEG
        bezier(A, C, B, t0, P)
        bezier(A, C, B, t1, Q)
        lp[w++] = P.x; lp[w++] = P.y; lp[w++] = P.z
        lp[w++] = Q.x; lp[w++] = Q.y; lp[w++] = Q.z
        lt[wt] = t0; lIdx[wt] = i
        lc[wt * 3 + 0] = c.r; lc[wt * 3 + 1] = c.g; lc[wt * 3 + 2] = c.b
        wt++
        lt[wt] = t1; lIdx[wt] = i
        lc[wt * 3 + 0] = c.r; lc[wt * 3 + 1] = c.g; lc[wt * 3 + 2] = c.b
        wt++
      }
    })

    const linkGeo = new THREE.BufferGeometry()
    linkGeo.setAttribute('position', new THREE.BufferAttribute(lp, 3))
    linkGeo.setAttribute('aT', new THREE.BufferAttribute(lt, 1))
    linkGeo.setAttribute('aIdx', new THREE.BufferAttribute(lIdx, 1))
    linkGeo.setAttribute('aColor', new THREE.BufferAttribute(lc, 3))

    return { marks: { position, aIdx, aColor }, linkGeo }
  }, [])

  const mats = useMemo(() => {
    const mark = makeMarkMaterial({ size: 0.05 })
    const link = makeLinkMaterial()
    /* both read the same fade array, so one write per frame drives everything */
    link.uniforms.uFade.value = mark.uniforms.uFade.value
    return { mark, link }
  }, [])

  const objects = useMemo(
    () => ({
      marks: cloud(mats.mark, built.marks),
      links: lines(built.linkGeo, mats.link),
    }),
    [built, mats]
  )

  useEffect(
    () => () => {
      objects.marks.geometry.dispose()
      built.linkGeo.dispose()
      mats.mark.dispose()
      mats.link.dispose()
    },
    [objects, built, mats]
  )

  useFrame(() => {
    const p = scroll.p
    const fade = mats.mark.uniforms.uFade.value
    let any = 0
    for (let i = 0; i < 8; i++) {
      const node = nodes[i]
      const f = node ? fadeWindow(p, node.win[0], node.win[1], 0.03, 0.035) : 0
      fade[i] = f
      if (f > any) any = f
    }
    group.current.visible = any > 0.002
  })

  return (
    <group ref={group} visible={false}>
      <primitive object={objects.links} />
      <primitive object={objects.marks} />
    </group>
  )
}

function bezier(a, c, b, t, out) {
  const u = 1 - t
  return out.set(
    u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    u * u * a.y + 2 * u * t * c.y + t * t * b.y,
    u * u * a.z + 2 * u * t * c.z + t * t * b.z
  )
}
