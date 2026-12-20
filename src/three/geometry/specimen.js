import * as THREE from 'three'
import { makeRng } from '../../lib/math'
import { buildTaperedTube, mergeGeometries } from './tube'
import { buildRiceBlade } from './riceBlade'
import { buildGrainHeads } from './grainHeads'

const point = (x, y, z) => new THREE.Vector3(x, y, z)

// Two fertile culms share a crown with three shorter vegetative shoots.
// Each row describes a centreline from the soil surface to the last node.
const shoots = [
  [[-0.009, 0], [-0.033, 0.45, -0.025], [-0.041, 1.15, -0.044], [-0.02, 1.53, -0.045]],
  [[0.014, 0.01], [0.031, 0.52, 0.016], [0.009, 1.04, 0.086], [0.034, 1.47, 0.064]],
  [[-0.027, 0.028], [-0.044, 0.21, 0.058], [-0.09, 0.5, 0.11], [-0.135, 0.79, 0.141]],
  [[0.033, -0.026], [0.043, 0.24, -0.088], [0.082, 0.57, -0.112], [0.139, 0.83, -0.15]],
  [[0.006, -0.033], [-0.018, 0.19, -0.085], [-0.049, 0.48, -0.167], [-0.087, 0.72, -0.224]],
]

// Shoot, insertion along the culm, two controls and the tip, half-width,
// initial roll, twist. Each leaf opens out of its sheath at a real node.
const blades = [
  [0, 0.69, [-0.072, 1.73, -0.03], [-0.18, 2.27, -0.092], [-0.347, 2.665, -0.065], 0.030, -0.28, 0.61],
  [0, 0.47, [-0.101, 1.30, -0.063], [-0.25, 1.86, -0.16], [-0.61, 1.765, -0.245], 0.026, 0.13, 1.20],
  [0, 0.25, [-0.041, 0.97, -0.108], [-0.027, 1.37, -0.48], [0.15, 1.53, -0.71], 0.024, 1.14, 1.05],
  [1, 0.63, [0.144, 1.35, -0.028], [0.285, 1.518, -0.09], [0.594, 1.56, -0.122], 0.026, -0.42, -0.80],
  [1, 0.42, [0.137, 1.12, 0.158], [0.215, 1.249, 0.34], [0.328, 1.49, 0.462], 0.021, 0.51, -0.32],
  [1, 0.17, [0.012, 0.65, 0.189], [-0.019, 0.872, 0.47], [-0.253, 1.224, 0.663], 0.019, -0.55, -1.1],
  [2, 1, [-0.219, 1.33, 0.156], [-0.455, 1.73, 0.086], [-0.578, 2.02, 0.02], 0.027, 0.13, -0.77],
  [2, 0.71, [-0.175, 1.237, 0.218], [-0.373, 1.478, 0.384], [-0.853, 1.627, 0.46], 0.021, 1.22, 0.62],
  [2, 0.39, [-0.111, 0.66, 0.17], [-0.24, 1.07, 0.34], [-0.39, 1.35, 0.42], 0.016, 0.16, 1.05],
  [3, 1, [0.269, 1.24, -0.224], [0.645, 1.315, -0.258], [0.952, 1.771, -0.324], 0.021, 0.93, -0.38],
  [3, 0.63, [0.219, 0.96, -0.051], [0.385, 1.093, -0.091], [0.739, 1.234, -0.116], 0.021, 0.12, 1.04],
  [3, 0.32, [0.106, 0.571, 0.057], [0.172, 0.746, 0.135], [0.296, 0.84, 0.14], 0.015, -1, -0.37],
  [4, 1, [-0.179, 1.103, -0.329], [-0.30, 1.346, -0.527], [-0.446, 1.45, -0.752], 0.021, -0.95, 0.67],
  [4, 0.69, [-0.075, 0.91, -0.33], [0.092, 1.051, -0.555], [0.256, 1.13, -0.645], 0.019, 0.64, 0.8],
  [4, 0.33, [-0.042, 0.613, -0.23], [-0.205, 0.798, -0.375], [-0.382, 0.827, -0.534], 0.016, 1.22, 0.9],
  [1, 0.06, [0.052, 0.24, 0.195], [0.044, 0.54, 0.213], [0.013, 0.796, 0.254], 0.021, 0.17, 0.56],
]

function join(parts) {
  const mesh = mergeGeometries(parts)
  parts.forEach(g => g.dispose())
  return mesh
}

export function buildSpecimen({ radial, leafSegments, seed }) {
  const rng = makeRng(seed)
  const stems = shoots.map(([[x, z], a, b, tip]) =>
    new THREE.CubicBezierCurve3(point(x, 0, z), point(...a), point(...b), point(...tip)))
  const culms = stems.map((curve, id) => {
    const nodes = blades.filter(b => b[0] === id).map(b => b[1])
    return buildTaperedTube(curve, {
      samples: 64, radial: radial + 3, capEnd: id > 1,
      radius: t => {
        const node = nodes.some(f => Math.abs(t - f) < 0.013)
        return (0.015 - t * 0.0085) * (id > 1 ? 0.84 : 1) * (node ? 1.17 : 1)
      },
    })
  })
  const leaves = blades.map(([id, at, a, b, tip, width, roll, twist]) => {
    const origin = stems[id].getPointAt(at)
    return buildRiceBlade({
      origin, width, roll, twist, phase: rng() * Math.PI * 2,
      spine: new THREE.CubicBezierCurve3(origin, point(...a), point(...b), point(...tip)),
      segments: leafSegments + 12, age: 1 - at * 0.85,
    })
  })
  const { panicleStems, grains, flowering, maturity } = buildGrainHeads(stems, radial, rng)
  const anchors = {
    germination: stems[1].getPointAt(0.09),
    tillering: stems[2].getPointAt(0.86),
    heading: stems[0].getPointAt(1),
    flowering,
    maturity,
    panicle: flowering,
    culm: stems[1].getPointAt(0.54),
  }

  // Sample a vertex on the selected vein or blade surface. Keep its flex
  // vector to project the exact same wind displacement as the vertex shader.
  const markers = [
    ['blade', 9, 0.68], ['midrib', 2, 0.64], ['veins', 13, 0.61, -2],
    ['flag', 0, 0.72], ['cuticle', 7, 0.68, 2], ['stomata', 8, 0.76, -2],
  ].map(([id, index, t, offset = 0]) => {
    const g = leaves[index].attributes
    const cols = g.position.count / (leafSegments + 13)
    const i = Math.round(t * (leafSegments + 12)) * cols + Math.floor(cols / 2) + offset
    const rest = new THREE.Vector3().fromBufferAttribute(g.position, i)
    const arm = new THREE.Vector3().fromBufferAttribute(g.aFlex, i)
    const phase = g.aPhase.getX(i)
    const give = 0.91 + 0.16 * g.aAge.getX(i) + 0.09 * Math.cos(phase)
    anchors[id] = rest.clone()
    return { point: anchors[id], rest, arm, give, phase }
  })
  return { culms: join(culms), leaves: join(leaves), panicleStems, grains, anchors, markers }
}
