import * as THREE from 'three'
import { buildTaperedTube, mergeGeometries } from './tube'

// Branch insertion on the rachis, tip relative to the neck (x,y,z),
// and tangent at the last spikelet. The oldest outer branches hang lowest.
const upper = [
  [0.036, -0.062, 0.49, 0.018, -0.18, 0.98],
  [0.081, 0.092, 0.653, -0.086, 0.19, 0.94],
  [0.135, 0.232, 0.739, 0.064, 0.67, 0.79],
  [0.191, 0.411, 0.693, -0.099, 0.96, 0.24],
  [0.235, 0.335, 0.547, -0.115, 0.88, 0.32],
  [0.26, 0.459, 0.572, 0.092, 0.96, -0.18],
  [0.287, 0.421, 0.464, -0.047, 0.94, -0.23],
  [0.302, 0.467, 0.523, 0.036, 0.86, -0.27],
  [0.323, 0.556, 0.474, -0.134, 0.88, -0.44],
  [0.367, 0.485, 0.405, 0.164, 0.88, -0.49],
  [0.392, 0.518, 0.316, 0.025, 0.51, -0.78],
  [0.473, 0.598, 0.24, 0.125, 0.31, -0.9],
  [0.575, 0.638, 0.182, -0.061, 0.24, -0.95],
  [0.687, 0.556, 0.165, -0.141, 0.17, -0.98],
  [0.775, 0.673, 0.133, 0.054, 0.105, -1],
]
const lower = [
  [0.034, 0.226, 0.297, 0.037, 0.84, 0.51],
  [0.094, 0.291, 0.398, 0.11, 0.99, 0.08],
  [0.147, 0.349, 0.501, -0.056, 0.89, -0.16],
  [0.213, 0.391, 0.39, 0.046, 0.78, -0.57],
  [0.305, 0.408, 0.263, 0.127, 0.59, -0.74],
  [0.406, 0.44, 0.173, -0.091, 0.37, -0.94],
  [0.52, 0.481, 0.128, 0.069, 0.28, -0.96],
  [0.67, 0.509, 0.169, -0.035, 0.18, -1],
]

const up = new THREE.Vector3(0, 1, 0)
const v = (x, y, z) => new THREE.Vector3(x, y, z)

// Bake ambient occlusion from adjacent husks in the entire pair of heads.
function exposure(centres) {
  return Float32Array.from(centres, p => {
    let occlusion = 0
    for (const other of centres) {
      if (p === other) continue
      const d2 = p.distanceToSquared(other)
      if (d2 < 0.0049) occlusion += (1 - d2 / 0.0049) ** 2 * (other.y > p.y ? 1 : 0.33)
    }
    return 0.41 + 0.59 / (1 + 0.59 * occlusion)
  })
}

export function buildGrainHeads(stems, radial, rng) {
  const tubes = [], matrix = [], rand = [], centres = []
  const tilt = new THREE.Quaternion(), spin = new THREE.Quaternion()
  const pose = new THREE.Matrix4()

  function stalk(curve, samples, sides, base, end) {
    curve.arcLengthDivisions = Math.max(6, samples * 3)
    tubes.push(buildTaperedTube(curve, {
      samples, radial: sides, capEnd: false, radius: t => base + (end - base) * t,
    }))
    return curve
  }

  // Place each husk on a short pedicel, alternating sides of its branch.
  // Point along the tangent at the branch tip so the terminal grain caps it.
  function spikelets(curve, from, phase) {
    const length = curve.getLength() * (1 - from)
    const count = Math.max(2, 1 + Math.round(length / 0.040))
    const lateral = v(Math.cos(phase), 0, Math.sin(phase))
    for (let j = 0; j < count; j++) {
      const last = j === count - 1
      const t = last ? 1 : from + (1 - from) * (j + 0.18 * rng()) / (count - 1)
      const base = curve.getPointAt(t)
      const dir = curve.getTangentAt(t)
      const splay = last ? 0 : (j % 2 ? 1 : -1) * (0.094 + 0.21 * rng())
      const pedicel = dir.clone().addScaledVector(lateral, splay * 1.8).normalize()
      const heel = base.clone().addScaledVector(pedicel, last ? 0.002 : 0.007 + 0.005 * rng())
      stalk(new THREE.LineCurve3(base, heel), 1, 3, 0.00115, 0.00083)
      dir.addScaledVector(lateral, splay).addScaledVector(up, -0.075 - 0.125 * rng()).normalize()
      const size = 0.049 + 0.011 * rng()
      const width = size * (0.93 + 0.15 * rng())
      tilt.setFromUnitVectors(up, dir).multiply(spin.setFromAxisAngle(up, Math.PI * rng()))
      pose.compose(heel, tilt, v(width, size, width)).toArray(matrix, matrix.length)
      centres.push(heel.clone().addScaledVector(dir, size * 0.46))
      rand.push(rng())
    }
  }

  function head(stem, reach, arch, depth, rows) {
    const neck = stem.getPointAt(1)
    const axis = stalk(new THREE.CubicBezierCurve3(
      neck, neck.clone().addScaledVector(stem.getTangentAt(1), arch),
      neck.clone().add(v(reach * 0.89, arch * 1.04, depth)),
      neck.clone().add(v(reach, 0.046, depth * 1.09)),
    ), 52, radial + 1, 0.0065, 0.0013)
    rows.forEach(([u, x, y, z, dx, dy], index) => {
      const start = axis.getPoint(u)
      const end = neck.clone().add(v(x, y, z))
      const span = start.distanceTo(end)
      const bend = axis.getTangent(u).add(v(0.08, 0, (index % 2 ? 1 : -1) * 0.25)).normalize()
      const tip = v(dx, dy, z * 1.22).normalize()
      const branch = stalk(new THREE.CubicBezierCurve3(
        start, start.clone().addScaledVector(bend, span * 0.48),
        end.clone().addScaledVector(tip, -span * 0.39), end,
      ), 20, 4, 0.00295, 0.00135)
      spikelets(branch, 0.13 + 0.115 * rng(), 0.66 + 1.71 * index)
    })
    spikelets(axis, 0.63, 0.72)
    return axis
  }

  const axis = head(stems[0], 0.63, 0.812, -0.003, upper)
  head(stems[1], 0.43, 0.622, 0.116, lower)
  const panicleStems = mergeGeometries(tubes)
  tubes.forEach(g => g.dispose())
  const grains = {
    count: rand.length,
    instanceMatrix: new Float32Array(matrix),
    rand: new Float32Array(rand),
    exposure: exposure(centres),
  }
  // Mark a branch junction on the main axis and a real grain on the near side.
  const panicle = axis.getPoint(upper[4][0])
  const target = v(0.56, 1.98, -0.17)
  const paddy = centres.reduce((a, b) =>
    b.distanceToSquared(target) < a.distanceToSquared(target) ? b : a)
  return { panicleStems, grains, panicle, paddy }
}
