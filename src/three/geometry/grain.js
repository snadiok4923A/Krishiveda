import * as THREE from 'three'
import { buildTaperedTube, curveFrom } from './tube'
import { makeRng } from '../../lib/math'

// Coordinates are in grain lengths. The basal end has a short neck and
// the longer, tapered tip carries the awn. All layers share this outline.
export const FLAT = 0.81
const tau = 2 * Math.PI
export function radius(t) {
  const spindle = Math.sin(Math.PI * t ** 0.93) ** 0.62
  return 0.142 * spindle * (1.075 - 0.20 * t) + 0.014 * Math.exp(-((t / 0.018) ** 2))
}

function nerve(t, a) {
  const phase = a + 0.036 * Math.sin(8 * t + a) + 0.017 * Math.sin(16 * t - 3 * a)
  return 1 + Math.sin(Math.PI * t) * (0.052 * Math.cos(9 * phase)
    + 0.015 * Math.cos(18 * phase) + 0.005 * Math.sin(27 * phase + t * 4))
}

// Parametric sheets for both the enclosing shells and the curved surfaces
// exposed in the basal window. u follows the width and t runs up the grain.
function sheet(rows, columns, sample) {
  const positions = [], uv = [], index = []
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= columns; j++) {
      const u = j / columns, t = i / rows
      positions.push(...sample(u, t))
      uv.push(u, t)
      if (i < rows && j < columns) {
        const a = i * (columns + 1) + j, b = a + columns + 1
        index.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

function shell(rows, columns, scale, relief) {
  const g = sheet(rows, columns, (u, t) => {
    const a = tau * u
    const r = radius(t) * scale * (1 + (nerve(t, a) - 1) * relief)
    return [r * Math.cos(a), t - 0.5, r * Math.sin(a) * FLAT]
  })
  // Average the normals of the coincident seam as it rotates into the light.
  const n = g.attributes.normal
  const v = new THREE.Vector3(), other = v.clone()
  for (let i = 0; i <= rows; i++) {
    const j = i * (columns + 1)
    v.fromBufferAttribute(n, j).add(other.fromBufferAttribute(n, j + columns)).normalize()
    n.setXYZ(j, v.x, v.y, v.z)
    n.setXYZ(j + columns, v.x, v.y, v.z)
  }
  return g
}

function bristles(count) {
  const rng = makeRng(9)
  const pos = [], progress = []
  for (let i = 0; i < count; i++) {
    const t = 0.28 + rng() * 0.69, a = rng() * tau
    const r = radius(t) * nerve(t, a)
    const x = r * Math.cos(a), z = r * Math.sin(a) * FLAT
    const len = 0.007 + rng() ** 2 * 0.023
    pos.push(x, t - 0.5, z, x + len * (0.37 * Math.cos(a) + 0.13 * rng()),
      t - 0.5 + len, z + 0.36 * len * Math.sin(a))
    progress.push(0, 1)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('aT', new THREE.Float32BufferAttribute(progress, 1))
  return g
}

// A folded, shield-shaped embryo, fitted to the curve of the endosperm.
// The enclosing group supplies the same flattening as the outer shells.
function embryoPoint(u, v) {
  const t = 0.057 + 0.195 * v
  const x = 1 - u * 2
  const arch = Math.sin(Math.PI * v) ** 0.55
  const a = x * (0.72 - 0.31 * v) * arch + 0.17 * Math.sin(5 * v)
  const fold = Math.exp(-((x * 3.9 + 0.55 * Math.sin(7 * v)) ** 2))
  const r = radius(t) * (0.77 + arch * (1 - x * x) * (0.145 - 0.091 * fold))
  return [r * Math.sin(a), t - 0.5, r * Math.cos(a)]
}

// The helix and label share this vertex at either mesh resolution.
export const EMBRYO_FOCUS = new THREE.Vector3(...embryoPoint(0.5, 0.5))

// Two papery scales flare away from the base of the husk.
function scaleLeaf(side) {
  return sheet(32, 14, (u, v) => {
    const t = 0.004 + v * (side === 1 ? 0.255 : 0.354)
    const angle = side * (1.28 - 0.18 * v) + (0.5 - u) * 0.9 * (1 - v ** 3)
    const r = radius(t) * (1.02 + 0.16 * v + 0.045 * Math.cos(6 * (u - 0.5)))
    return [r * Math.sin(angle), t - 0.5, r * Math.cos(angle)]
  })
}

export function buildRiceGrain(low) {
  const germRows = low ? 28 : 48
  const rows = low ? 56 : 94, cols = low ? 90 : 162
  return {
    hull: shell(rows, cols, 1, 1),
    bran: shell(rows, 72, 0.90, 0.16),
    endosperm: shell(rows, 72, 0.775, 0),
    germ: sheet(germRows, germRows, embryoPoint),
    left: scaleLeaf(-1), right: scaleLeaf(1),
    awn: buildTaperedTube(curveFrom([
      [0, 0.48, 0], [0.002, 0.50, 0], [0.007, 0.517, 0.001], [0.015, 0.535, 0.005],
    ]), { samples: 12, radial: 6, radius: t => 0.007 * (1 - 0.99 * t) }),
    bristles: bristles(low ? 180 : 335),
  }
}
