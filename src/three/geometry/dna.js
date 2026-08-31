import * as THREE from 'three'
import { buildTaperedTube, mergeGeometries, curveFrom } from './tube'
import { makeRng } from '../../lib/math'

/**
 * The DNA-inspired structure for section 8. Two tapered backbones, instanced
 * base-pair rungs and nodes, plus a point sampler the ROOTS → DNA morph
 * particles interpolate toward. Local space is centred on the origin so the
 * group can simply sit at WORLD.dnaY.
 */
export function buildDnaHelix({
  height = 1.7,
  radius = 0.34,
  turns = 3.15,
  bases = 34,
  radial = 6,
  seed = 7,
} = {}) {
  const rng = makeRng(seed)

  /* radius envelope — slightly pinched at both ends so the helix reads as an
     object rather than an endless extrusion */
  const env = (t) => 0.78 + 0.22 * Math.pow(Math.sin(Math.PI * t), 0.6)
  const strandPoint = (t, s, out = new THREE.Vector3()) => {
    const a = t * turns * Math.PI * 2 + s * Math.PI
    const r = radius * env(t)
    return out.set(Math.cos(a) * r, (t - 0.5) * height, Math.sin(a) * r)
  }

  const curves = [0, 1].map((s) => {
    const pts = []
    for (let i = 0; i <= 72; i++) {
      const t = i / 72
      const p = strandPoint(t, s)
      pts.push([p.x, p.y, p.z])
    }
    return curveFrom(pts, 0.5)
  })

  const strands = mergeGeometries(
    curves.map((c) =>
      buildTaperedTube(c, {
        samples: 150,
        radial,
        radius: (t) => 0.0135 * (0.72 + 0.28 * Math.sin(Math.PI * t)),
      })
    )
  )

  /* ---- base-pair rungs + end nodes as instances ---- */
  const rungMatrix = new Float32Array(bases * 16)
  const rungRand = new Float32Array(bases)
  const nodeMatrix = new Float32Array(bases * 2 * 16)
  const nodeRand = new Float32Array(bases * 2)

  const a = new THREE.Vector3()
  const b = new THREE.Vector3()
  const mid = new THREE.Vector3()
  const dir = new THREE.Vector3()
  const up = new THREE.Vector3(0, 1, 0)
  const q = new THREE.Quaternion()
  const s3 = new THREE.Vector3()
  const m = new THREE.Matrix4()

  for (let i = 0; i < bases; i++) {
    const t = 0.035 + (i / (bases - 1)) * 0.93
    strandPoint(t, 0, a)
    strandPoint(t, 1, b)
    mid.addVectors(a, b).multiplyScalar(0.5)
    dir.subVectors(b, a)
    const len = dir.length()
    q.setFromUnitVectors(up, dir.normalize())
    const thin = 0.0055 * (0.7 + rng() * 0.6)
    m.compose(mid, q, s3.set(thin, len * 0.92, thin)).toArray(rungMatrix, i * 16)
    rungRand[i] = rng()

    for (let k = 0; k < 2; k++) {
      const p = k === 0 ? a : b
      const ns = 0.019 * (0.7 + rng() * 0.7)
      m.compose(p, q, s3.set(ns, ns, ns)).toArray(nodeMatrix, (i * 2 + k) * 16)
      nodeRand[i * 2 + k] = rng()
    }
  }

  return {
    strands,
    rung: new THREE.CylinderGeometry(1, 1, 1, 5, 1, true),
    rungMatrix,
    rungRand,
    rungCount: bases,
    node: new THREE.IcosahedronGeometry(1, 0),
    nodeMatrix,
    nodeRand,
    nodeCount: bases * 2,
    height,
    radius,
    /** Morph destination cloud: mostly on the backbones, some on the rungs. */
    samplePoints(n) {
      const out = new Float32Array(n * 3)
      const r2 = makeRng(seed + 3)
      const v = new THREE.Vector3()
      for (let i = 0; i < n; i++) {
        const t = r2()
        if (r2() < 0.62) {
          strandPoint(t, r2() < 0.5 ? 0 : 1, v)
          v.x += (r2() - 0.5) * 0.035
          v.y += (r2() - 0.5) * 0.02
          v.z += (r2() - 0.5) * 0.035
        } else {
          strandPoint(t, 0, a)
          strandPoint(t, 1, b)
          v.lerpVectors(a, b, r2())
          v.x += (r2() - 0.5) * 0.05
          v.y += (r2() - 0.5) * 0.05
          v.z += (r2() - 0.5) * 0.05
        }
        out[i * 3 + 0] = v.x
        out[i * 3 + 1] = v.y
        out[i * 3 + 2] = v.z
      }
      return out
    },
  }
}
