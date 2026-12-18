/* Narrative spine: chapters + the editorial text blocks pinned to progress. */

export const CHAPTERS = [
  { at: 0.0, id: 'field', name: 'Paddy Field' },
  { at: 0.085, id: 'growth', name: 'Growth Cycle' },
  { at: 0.3, id: 'system', name: 'Plant System' },
  { at: 0.44, id: 'descent', name: 'Soil Descent' },
  { at: 0.545, id: 'roots', name: 'Root Zone' },
  { at: 0.7, id: 'signal', name: 'Bio Signal' },
  { at: 0.79, id: 'dna', name: 'Genome' },
  { at: 0.9, id: 'grain', name: 'Seed Anatomy' },
  { at: 0.958, id: 'enter', name: 'Krishiveda' },
]

/**
 * Text blocks. `in` / `out` are [start, end] windows on the master 0→1
 * timeline; `in: null` means the block is already on screen at load.
 */
export const TEXT_BLOCKS = [
  {
    id: 'hero',
    layout: 'hero',
    intro: true,
    title: 'KRISHIVEDA',
    sub: 'The digital doctor for every crop.',
    rule: true,
    in: null,
    out: [0.048, 0.082],
  },
  {
    id: 'growth',
    layout: 'left',
    kicker: 'Growth cycle',
    title: 'FOLLOW\nTHE PLANT.',
    body: 'Five stages. Each one a narrow window where a decision still changes the season.',
    in: [0.1, 0.128],
    out: [0.17, 0.2],
  },
  {
    id: 'system',
    layout: 'top',
    kicker: 'Every plant is a system',
    title: 'UNDERSTAND THE PLANT.\nNOT JUST THE FIELD.',
    rule: true,
    in: [0.318, 0.348],
    out: [0.408, 0.438],
  },
  {
    id: 'descent',
    layout: 'center',
    kicker: 'Subsurface',
    title: 'THE HALF\nYOU NEVER SEE.',
    in: [0.455, 0.482],
    out: [0.512, 0.54],
  },
  {
    id: 'roots',
    layout: 'right',
    kicker: 'Root zone',
    title: 'WHERE YIELD\nIS DECIDED.',
    body: 'Bottom → roots → stem → leaves. Uptake is the plant’s slowest, most honest signal.',
    data: [
      { k: 'Depth', v: '0—40 CM' },
      { k: 'Uptake', v: 'Active' },
    ],
    in: [0.566, 0.581],
    out: [0.605, 0.62],
  },
  {
    id: 'signal',
    layout: 'left',
    kicker: 'Biological signal',
    title: 'MATTER BECOMES\nINFORMATION.',
    in: [0.716, 0.742],
    out: [0.762, 0.786],
  },
  {
    id: 'dna',
    layout: 'left',
    kicker: 'Genome',
    title: 'INSIDE THE BIOLOGY\nOF THE CROP.',
    body: 'Genetics set the ceiling. The field decides how close a season gets to it.',
    data: [
      { k: 'Chromosomes', v: '12' },
      { k: 'Genes', v: '≈37,000' },
    ],
    in: [0.802, 0.828],
    out: [0.872, 0.896],
  },
  {
    id: 'grain',
    layout: 'left-low',
    kicker: 'Seed anatomy',
    title: 'ORYZA SATIVA',
    titleSm: true,
    sub: 'Paddy grain — longitudinal section',
    in: [0.906, 0.928],
    out: [0.946, 0.957],
  },
]

// The ring, moving pulse and tint all use the same primary root. "at" is
// arc length measured from the crown, so a label stays on its moving vessel.
export const NUTRIENTS = [
  { sym: 'N', name: 'Nitrogen', note: 'Growth + leaf development', color: '#b2ee72', speed: 0.24, root: 3, at: 0.73, side: 'left', row: 0 },
  { sym: 'P', name: 'Phosphorus', note: 'Root + energy support', color: '#ffb854', speed: 0.21, root: 5, at: 0.76, side: 'left', row: 1 },
  { sym: 'K', name: 'Potassium', note: 'Strength + stress tolerance', color: '#42e8bf', speed: 0.20, root: 16, at: 0.83, side: 'left', row: 2 },
  { sym: 'Fe', name: 'Iron', note: 'Chlorophyll + enzymes', color: '#ff8973', speed: 0.22, root: 7, at: 0.71, side: 'right', row: 0 },
  { sym: 'Zn', name: 'Zinc', note: 'Early vigour', color: '#c1a3ff', speed: 0.19, root: 4, at: 0.84, side: 'right', row: 1 },
  { sym: 'H₂O', name: 'Water', note: 'Transport + turgor', color: '#64caff', speed: 0.25, root: 20, at: 0.81, side: 'right', row: 2 },
]

/** Vertical layout of the single continuous world the camera travels through. */
export const WORLD = {
  culmTop: 2.02,
  panicleTop: 2.56,
  soilY: 0,
  rootBottom: -1.95,
  soilFloor: -3.2,
  dnaY: -5.05,
  dnaHeight: 1.7,
  grainY: -6.9,
  endY: -7.8,
}
