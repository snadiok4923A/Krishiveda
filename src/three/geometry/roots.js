import * as THREE from 'three'
import { buildTaperedTube, mergeGeometries, curveFrom, addConstAttribute } from './tube'
import { makeRng, TAU } from '../../lib/math'
import { NUTRIENTS } from '../../data/story'
import { ROOT_FOCUS } from '../../data/camera'

// Build a sinuous lateral in the parent's frame. Both ends are exact, so a
// tiny branch remains attached even in the macro shot.
function lateral(origin, delta, rng, steps, kink) {
  const axis = delta.clone().normalize()
  const side = new THREE.Vector3(-axis.y, axis.x, 0).normalize()
  const back = new THREE.Vector3().crossVectors(axis, side)
  const phase = TAU * rng()
  const points = [origin.clone()]
  for (let i = 1; i < steps; i++) {
    const t = i / steps
    const a = Math.sin(Math.PI * t) * kink
    const v = origin.clone().addScaledVector(delta, t)
    v.addScaledVector(side, a * (Math.sin(phase + 7.8 * t) + 0.7 * (rng() - 0.5)))
    v.addScaledVector(back, a * (Math.cos(phase + 8.1 * t) + 0.9 * (rng() - 0.5)))
    points.push(v)
  }
  points.push(origin.clone().add(delta))
  return new THREE.CatmullRomCurve3(points)
}

function crownRoot(angle, spread, depth, rng, tip) {
  const pts = []
  const phase = rng() * TAU
  for (let i = 0; i <= 20; i++) {
    const t = i / 20
    const r = 0.02 + spread * Math.pow(t, 0.82) * (1 - 0.21 * Math.exp(-t * 8))
    const theta = angle + t * (0.19 * Math.sin(6 * t + phase) + 0.085 * (rng() - 0.5))
    const bend = Math.sin(t * Math.PI) * Math.min(depth, 1)
    const p = new THREE.Vector3(
      Math.cos(theta) * r + bend * (0.036 * Math.sin(13*t + phase) + 0.049 * (rng()-0.5)),
      -0.025 - (depth - 0.028) * t + bend * (0.033 * Math.cos(12*t + phase) + 0.038 * (rng()-0.5)),
      0.71 * r * Math.sin(theta) + bend * 0.04 * Math.sin(9*t + phase)
    )
    if (tip) p.lerp(tip, t ** 3)
    pts.push(p)
  }
  // Soften changes of direction without moving the crown or the hair anchors.
  const smooth = pts.map((p, i) => i === 0 || i === pts.length - 1 ? p :
    p.clone().multiplyScalar(0.66).addScaledVector(pts[i-1], 0.17).addScaledVector(pts[i+1], 0.17))
  return new THREE.CatmullRomCurve3(smooth)
}

// Distance is measured from the crown through each fork. The same crest
// travels from a lateral onto its parent without changing colour or speed.
function uptakeRoute(index, curve) {
  const labelled = NUTRIENTS.find(n => n.root === index)
  const ion = labelled ?? NUTRIENTS[index % NUTRIENTS.length]
  const count = labelled ? 2 : 1
  return {
    count,
    color: new THREE.Color(ion.tint),
    phase: (index * 0.618034) % 1,
    rate: count / curve.getLength(),
    speed: ion.speed * count,
    gain: labelled ? 1 : 0.48,
  }
}

export function buildRootSystem({ tubes = 25, strands = 210, radial = 5, seed = 23 } = {}) {
  const rng = makeRng(seed)
  const primaries = [], branches = [], parts = [], hairs = []
  const routes = []
  const positions = [], times = [], shades = []
  const focus = new THREE.Vector3(...ROOT_FOCUS)
  function addRoot(curve, radius, samples, sides, order, route, start = 0) {
    const phase = TAU * rng()
    const taper = t => radius * (0.105 + 0.895 * (1 - t) ** 1.05)
      * (1 + 0.06 * Math.sin(24 * t + phase) + 0.032 * Math.cos(63 * t))
    const g = buildTaperedTube(curve, { samples, radial: sides, radius: taper })
    g.setAttribute('aWidth', new THREE.BufferAttribute(g.attributes.aT.array.map(taper), 1))
    addConstAttribute(g, 'aOrder', order)
    addConstAttribute(g, 'aTone', 0.64 + 0.36 * rng())
    const { aT } = g.attributes
    const uptake = new THREE.BufferAttribute(new Float32Array(aT.count * 3), 3)
    const tint = new THREE.BufferAttribute(new Float32Array(aT.count * 3), 3)
    if (route) {
      const { color, phase, rate, speed, gain } = route
      const length = curve.getLength()
      for (let i = 0; i < aT.count; i++) {
        const distance = start + length * aT.getX(i)
        uptake.setXYZ(i, phase + distance * rate, speed, gain)
        tint.setXYZ(i, color.r, color.g, color.b)
      }
    }
    g.setAttribute('aUptake', uptake)
    g.setAttribute('aTint', tint)
    parts.push(g)
  }

  function addPrimary(root, radius, samples) {
    const route = uptakeRoute(primaries.length, root)
    primaries.push(root)
    routes.push(route)
    addRoot(root, radius, samples, radial + 1, 0, route)
  }

  // The three forward roots carry the filaments the camera will follow.
  for (let i = -1; i <= 1; i++) {
    const tip = focus.clone().add(new THREE.Vector3(i * 0.076, 0.16 + i * 0.025, Math.abs(i) * 0.03))
    const root = crownRoot(-Math.PI / 2 + i * 0.41, 0.57, 1.02, rng, tip)
    addPrimary(root, 0.010, 52)
  }

  // Shallow horizontally spreading roots and longer descending ones together
  // make the fan. Keep the centre open enough to see the attached laterals.
  for (let i = 0; i < tubes; i++) {
    const angle = i * 2.399963 + 0.28 * rng()
    const shallow = i % 4 === 0
    const reach = shallow ? 0.64 + 0.32 * rng() : 0.12 + 0.63 * rng()
    const depth = shallow ? 0.42 + 0.52 * rng() : 0.92 + 0.87 * rng() - reach * 0.19
    const root = crownRoot(angle, reach, depth, rng)
    addPrimary(root, 0.006 + 0.0053 * rng(), 64)
  }

  // Large and fine laterals follow independent directions. Their lengths fall
  // off towards a parent tip, breaking up the silhouette at several scales.
  for (let i = 0; i < strands; i++) {
    const index = i % primaries.length
    const parent = primaries[index]
    const t = 0.09 + 0.84 * rng()
    const angle = rng() * TAU
    const len = (0.13 + 0.28 * rng()) * (1.18 - 0.47 * t)
    const delta = new THREE.Vector3(Math.cos(angle), -0.12 - rng() * 1.1, Math.sin(angle))
      .addScaledVector(parent.getTangentAt(t), 0.54).normalize().multiplyScalar(len)
    const branch = lateral(parent.getPointAt(t), delta, rng, 10, 0.073 * len)
    branches.push(branch)
    addRoot(branch, 0.0017 + 0.0022 * rng(), 19, 4, 1, routes[index], t * parent.getLength())
  }

  function addHair(hair, shade) {
    let prior = hair.getPoint(0)
    for (let j = 1; j <= 9; j++) {
      const next = hair.getPoint(j / 9)
      positions.push(prior.x, prior.y, prior.z, next.x, next.y, next.z)
      times.push((j - 1) / 9, j / 9)
      shades.push(shade, shade)
      prior = next
    }
  }

  // Tertiary fibres have submillimetre tips. Batch them as one set of lines.
  for (const parent of branches) {
    for (let i = 0; i < 3; i++) {
      const t = 0.12 + 0.76 * rng()
      const angle = TAU * rng()
      const dir = new THREE.Vector3(Math.cos(angle), -rng(), Math.sin(angle))
        .addScaledVector(parent.getTangentAt(t), 0.69).normalize().multiplyScalar(0.035 + rng() * 0.105)
      const hair = lateral(parent.getPointAt(t), dir, rng, 6, 0.005)
      addHair(hair, rng())
    }
  }

  // Additional, very fine side hairs. A separate seed keeps the camera's
  // selected filaments and their later winding into DNA identical.
  const fine = makeRng(seed + 157)
  for (const parent of branches) {
    const base = 0.18 + fine() * 0.6
    for (let i = 0; i < 2; i++) {
      const t = base + 0.067 * i
      const a = fine() * TAU
      const v = new THREE.Vector3(Math.cos(a), -fine(), Math.sin(a))
        .addScaledVector(parent.getTangentAt(t), 0.48).normalize().multiplyScalar(0.022 + fine() * 0.063)
      addHair(lateral(parent.getPointAt(t), v, fine, 5, 0.004), fine() * 0.68)
    }
  }

  // Each of these actual root hairs is a future strand of one DNA backbone.
  // Alternate sides, keeping each pair distributed across the three parents.
  const count = radial === 4 ? 16 : 22
  for (let i = 0; i < count; i++) {
    const parent = primaries[i % 3]
    const t = 0.835 + 0.165 * rng()
    const start = parent.getPointAt(t)
    const tip = focus.clone().add(new THREE.Vector3(
      (i % 2 ? -1 : 1) * (0.03 + 0.16 * rng()),
      -0.18 - 0.11 * rng(), (rng() - 0.52) * 0.19
    ))
    hairs.push(lateral(start, tip.sub(start), rng, 14, 0.015 + 0.017 * rng()))
  }

  // Short overlapping sheaths tie the main roots into the buried stem bases.
  // Keep their top ends just inside the soil surface.
  for (let i = 0; i < 9; i++) {
    const theta = i * TAU / 9
    const x = Math.cos(theta), z = Math.sin(theta)
    const collar = curveFrom([
      [0.029*x, 0.002, 0.029*z],
      [0.021*x, -0.016, 0.021*z],
      [0.015*x, -0.03, 0.015*z],
      [0.038*x, -0.058 - 0.017*rng(), 0.034*z],
    ])
    addRoot(collar, 0.022, 9, radial+1, 2)
  }
  const tubeGeom = mergeGeometries(parts)
  parts.forEach(g => g.dispose())
  const strandGeom = new THREE.BufferGeometry()
  strandGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  strandGeom.setAttribute('aT', new THREE.Float32BufferAttribute(times, 1))
  strandGeom.setAttribute('aRand', new THREE.Float32BufferAttribute(shades, 1))

  return { tubes: tubeGeom, strands: strandGeom, primaries, routes, hairs, focus }
}
