import { NUTRIENTS } from './story'
import { helixPoint } from './helix'

// Rice shoot and grain anatomy
// https://rice.ucanr.edu/files/288549.pdf
// https://www.fao.org/4/a0869t/a0869t.pdf#page=136
// https://ricetoday.irri.org/25149-2/

// The specimen already bears grain. Follow visible parts of that shoot
// in camera order, one at a time, with no intermediate overview.
export const CALLOUTS = [
  {
    id: 'culm', group: 'shoot', side: 'right', tone: 'blue',
    code: 'Part 01', label: 'Culm',
    text: 'The stem supports the leaves and grain head.',
    win: [0.112, 0.155],
  },
  {
    id: 'tiller', group: 'shoot', side: 'right', tone: 'sage',
    code: 'Part 02', label: 'Tiller',
    text: 'A side shoot grows from the base of the plant.',
    win: [0.155, 0.196],
  },
  {
    id: 'panicle', group: 'shoot', side: 'right', tone: 'aqua',
    code: 'Part 03', label: 'Panicle',
    text: 'Spikelets grow on branches of the panicle.',
    win: [0.196, 0.241],
  },
  {
    id: 'paddy', group: 'shoot', side: 'left', tone: 'gold',
    code: 'Part 04', label: 'Paddy grain',
    text: 'A protective husk encloses the rice kernel.',
    win: [0.241, 0.28],
  },
  {
    id: 'flag', group: 'shoot', side: 'right', tone: 'sage',
    code: 'Part 05', label: 'Flag leaf',
    text: 'The top leaf supplies sugars to the grains.',
    win: [0.28, 0.315],
  },

  ...NUTRIENTS.map(n => ({
    id: 'uptake-' + n.sym, group: 'plant', tone: n.tone, nutrient: n, label: n.name,
    text: n.note, side: n.side, row: n.row,
    win: [n.side === 'left' ? 0.574 : 0.617, 0.682],
  })),

  // https://www.genome.gov/genetics-glossary/Base-Pair
  { id: 'sugar', group: 'dna', local: helixPoint(-3, 0), side: 'left', row: 0, tone: 'gold',
    label: 'Deoxyribose', text: 'A five-carbon sugar bound to a base.', win: [0.817, 0.894] },
  { id: 'phosphate', group: 'dna', local: helixPoint(-2.5, 1), side: 'right', row: 0, tone: 'blue',
    label: 'Phosphate', text: 'Links adjacent sugars in a strand.', win: [0.821, 0.894] },
  { id: 'gc', group: 'dna', local: helixPoint(3, 0.7), side: 'left', row: 2, tone: 'aqua',
    label: 'Guanine–Cytosine', text: 'G–C pairs share three hydrogen bonds.', win: [0.825, 0.894] },
  { id: 'at', group: 'dna', local: helixPoint(2, 0.3), side: 'right', row: 2, tone: 'peach',
    label: 'Adenine–Thymine', text: 'A–T pairs share two hydrogen bonds.', win: [0.829, 0.894] },
  { id: 'strand', group: 'dna', local: helixPoint(-0.65, 1), side: 'right', row: 1, tone: 'lilac',
    label: 'Backbone', text: 'Alternating sugars and phosphates.', win: [0.833, 0.894] },

  // These windows use camera distance so the labels stay at the end.
  { id: 'hull', group: 'grain', side: 'right', tone: 'gold', label: 'Hull',
    text: 'The lemma and palea enclose the grain.', win: [0.78, 0.923] },
  { id: 'bran', group: 'grain', side: 'right', tone: 'peach', label: 'Bran',
    text: 'Outer layers rich in fibre and lipids.', win: [0.78, 0.923] },
  { id: 'endosperm', group: 'grain', side: 'left', tone: 'blue', label: 'Endosperm',
    text: 'Stores starch for germination.', win: [0.78, 0.923] },
  { id: 'germ', group: 'grain', side: 'left', tone: 'sage', label: 'Embryo',
    text: 'Contains the embryonic root and shoot.', win: [0.78, 0.923] },
]
