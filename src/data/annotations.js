import { NUTRIENTS, WORLD } from './story'

// Follow the centre of each fully wound bundle in dnaGlsl.fibre().
function helixPoint(t, opposite) {
  const angle = 1.64 + 9.35 * (t - 0.5) + (opposite ? Math.PI : 0)
  return [
    0.237 * Math.cos(angle) + 0.009 * Math.sin(t * 9),
    (0.5 - t) * WORLD.dnaHeight,
    0.237 * Math.sin(angle) + 0.011 * Math.cos(t * 8),
  ]
}

// A field tool follows a husk or a point on a specific blade, not a
// simulated sensor reading. Each column runs from the head to the crown.
const tools = [
  ['market', 'left', 0, 'Rice prices', 'Compare prices across markets.'],
  ['disease', 'left', 1, 'Crop photo', 'Check a photo for signs of disease.'],
  ['pests', 'left', 2, 'Pest guide', 'Match symptoms to pest photos.'],
  ['water', 'left', 3, 'Water needs', 'Compare varieties by water use.'],
  ['varieties', 'right', 0, 'Varieties', 'Compare yields per acre.'],
  ['weather', 'right', 1, 'Forecast', 'See seven days of local weather.'],
  ['humidity', 'right', 2, 'Humidity', 'Check local humidity and wind.'],
  ['nutrients', 'right', 3, 'Fertilizer', 'Estimate amounts for your plot.'],
]

export const CALLOUTS = [
  // Keep each stage legible while the orbit passes its part of the plant.
  {
    id: 'germination', group: 'shoot', side: 'right',
    code: 'Stage 01', label: 'Germination',
    text: 'The seed takes in water. The first root breaks through.',
    win: [0.119, 0.155],
  },
  {
    id: 'tillering', group: 'shoot', side: 'right',
    code: 'Stage 02', label: 'Tillering',
    text: 'New shoots grow from the base of the plant.',
    win: [0.155, 0.196],
  },
  {
    id: 'heading', group: 'shoot', side: 'right',
    code: 'Stage 03', label: 'Heading',
    text: 'The grain head emerges from the top leaf sheath.',
    win: [0.196, 0.241],
  },
  {
    id: 'flowering', group: 'shoot', side: 'left',
    code: 'Stage 04', label: 'Flowering',
    text: 'Tiny flowers open along the branches of the grain head.',
    win: [0.241, 0.28],
  },
  {
    id: 'maturity', group: 'shoot', side: 'right',
    code: 'Stage 05', label: 'Maturity',
    text: 'The grains firm up and the husks turn golden.',
    win: [0.28, 0.324],
  },

  ...tools.map(([id, side, row, label, text]) => ({
    id, group: 'shoot', variant: 'tool', side, row, label, text,
    win: [0.332 + 0.006 * row, 0.439],
    portraitWin: row % 2 === 0 ? [0.332, 0.385] : [0.385, 0.439],
  })),

  ...NUTRIENTS.map(n => ({
    id: 'uptake-' + n.sym, group: 'plant', accent: 'bone', nutrient: n, label: n.name,
    text: n.note, side: n.side, row: n.row,
    win: [n.side === 'left' ? 0.574 : 0.617, 0.682],
  })),

  { id: 'genetics', group: 'dna', local: helixPoint(0.344, false), side: 'left', row: 0,
    label: 'Grain shape', text: 'Grains can be long or round.', win: [0.817, 0.894] },
  { id: 'cellular', group: 'dna', local: helixPoint(0.36, true), side: 'right', row: 0,
    label: 'Aroma', text: 'Some grains are fragrant.', win: [0.821, 0.894] },
  { id: 'stress', group: 'dna', local: helixPoint(0.66, true), side: 'left', row: 2,
    label: 'Salt tolerance', text: 'Some rice grows in salty soil.', win: [0.825, 0.894] },
  { id: 'disease-res', group: 'dna', local: helixPoint(0.65, false), side: 'right', row: 2,
    label: 'Resistance', text: 'Some varieties resist rice blast.', win: [0.829, 0.894] },
  { id: 'yield', group: 'dna', local: helixPoint(0.475, true), side: 'right', row: 1,
    label: 'Yield', text: 'Grain count and weight matter.', win: [0.833, 0.894] },

  // These windows use camera distance so the labels stay at the end.
  { id: 'hull', group: 'grain', side: 'right', label: 'Hull',
    text: 'The outer husk protects the grain.', win: [0.78, 0.923] },
  { id: 'bran', group: 'grain', side: 'right', label: 'Bran',
    text: 'A thin layer rich in fibre.', win: [0.78, 0.923] },
  { id: 'endosperm', group: 'grain', side: 'left', label: 'Endosperm',
    text: 'Stored starch feeds the seedling.', win: [0.78, 0.923] },
  { id: 'germ', group: 'grain', side: 'left', label: 'Embryo',
    text: 'The first root and shoot grow here.', win: [0.78, 0.923] },
]
