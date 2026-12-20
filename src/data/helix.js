import { WORLD } from './story'

// Schematic B-DNA. These rungs illustrate pairing and do not encode a rice gene.
// The shader, the bridge geometry and the labels share one helical coordinate.
export const TWIST = 9.35
export const RADIUS = 0.237
export const PAIR_STEP = 2 * Math.PI / (10.5 * TWIST)
export const rungAt = index => 0.5 + index * PAIR_STEP

// A–T has two hydrogen bonds, G–C has three.
// https://admixgenomics.ucsd.edu/personal-genomics-textbook/intro/genome/structure_DNA.html
export const PAIRS = Array.from({ length: 15 }, (_, i) => {
  const index = i - 7
  return { t: rungAt(index), bonds: index % 2 === 0 ? 2 : 3 }
})

// Across = 0 and 1 on the backbones, 0.5 at a pair's centre.
// Half-integer indices lie between adjacent sugar attachment points.
export function helixPoint(index, across) {
  const t = rungAt(index)
  const angle = 1.64 + TWIST * (t - 0.5)
  const r = RADIUS * (1 - 2 * across)
  return [
    r * Math.cos(angle) + 0.009 * Math.sin(t * 9),
    (0.5 - t) * WORLD.dnaHeight,
    r * Math.sin(angle) + 0.011 * Math.cos(t * 8),
  ]
}
