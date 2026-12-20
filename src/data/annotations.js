import { NUTRIENTS } from './story'
import { helixPoint } from './helix'

// Rice growth stages and grain anatomy
// https://rice.ucanr.edu/files/288549.pdf
// https://www.fao.org/4/a0869t/a0869t.pdf#page=136
// https://ricetoday.irri.org/25149-2/
//
// Surface features are marked on the relevant blade. Individual stomata
// and cells are microscopic, so the labels describe their location and role.
const structures = [
  ['panicle', 'left', 0, 'gold', 'Panicle', 'Branched flower head bearing spikelets.'],
  ['blade', 'left', 1, 'sage', 'Leaf blade', 'Captures light for photosynthesis.'],
  ['midrib', 'left', 2, 'aqua', 'Midrib', 'The central vein supports the blade.'],
  ['veins', 'left', 3, 'blue', 'Leaf veins', 'Xylem carries water. Phloem carries sugars.'],
  ['flag', 'right', 0, 'sage', 'Flag leaf', 'Supplies sugars to developing grains.'],
  ['cuticle', 'right', 1, 'lilac', 'Cuticle', 'A waxy layer limits water loss.'],
  ['stomata', 'right', 2, 'aqua', 'Stomata', 'Leaf pores regulate gas exchange.'],
  ['culm', 'right', 3, 'peach', 'Culm', 'The stem supports the panicle.'],
]

export const CALLOUTS = [
  {
    id: 'germination', group: 'shoot', side: 'right', tone: 'blue',
    code: 'Stage 01', label: 'Germination',
    text: 'Water uptake restarts seed metabolism.',
    win: [0.119, 0.155],
  },
  {
    id: 'tillering', group: 'shoot', side: 'right', tone: 'sage',
    code: 'Stage 02', label: 'Tillering',
    text: 'Buds at basal nodes form side shoots.',
    win: [0.155, 0.196],
  },
  {
    id: 'heading', group: 'shoot', side: 'right', tone: 'aqua',
    code: 'Stage 03', label: 'Heading',
    text: 'The panicle emerges from the flag leaf sheath.',
    win: [0.196, 0.241],
  },
  {
    id: 'flowering', group: 'shoot', side: 'left', tone: 'rose',
    code: 'Stage 04', label: 'Flowering',
    text: 'Anthers release pollen as each floret opens.',
    win: [0.241, 0.28],
  },
  {
    id: 'maturity', group: 'shoot', side: 'right', tone: 'gold',
    code: 'Stage 05', label: 'Maturity',
    text: 'Grain dry weight reaches its maximum.',
    win: [0.28, 0.324],
  },

  ...structures.map(([id, side, row, tone, label, text]) => ({
    id, group: 'shoot', variant: 'anatomy', side, row, tone, label, text,
    win: [0.332 + 0.006 * row, 0.439],
    portraitWin: row % 2 === 0 ? [0.332, 0.385] : [0.385, 0.439],
  })),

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
