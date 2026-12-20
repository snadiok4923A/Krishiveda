/* Narrative spine: chapters + the editorial text blocks pinned to progress. */

export const CHAPTERS = [
  { at: 0.0, id: 'field', name: 'Paddy Field' },
  { at: 0.085, id: 'growth', name: 'Growth Cycle' },
  { at: 0.3, id: 'system', name: 'Field tools' },
  { at: 0.44, id: 'descent', name: 'Soil Descent' },
  { at: 0.545, id: 'roots', name: 'Root Zone' },
  { at: 0.7, id: 'signal', name: 'Rice traits' },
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
    id: 'hero', layout: 'hero',
    title: 'KRISHIVEDA',
    sub: 'Check a photo for signs of rice disease. See local forecasts and market prices.',
    rule: true,
    in: null, out: [0.048, 0.082],
  },
  {
    id: 'growth', layout: 'left', kicker: 'My Farm',
    title: 'TRACK EACH\nFIELD.',
    body: 'Record the rice variety and growth stage for each plot, from the nursery to harvest.',
    in: [0.086, 0.108], out: [0.16, 0.18],
  },
  {
    id: 'system', layout: 'top',
    title: 'CHECK YOUR CROP.',
    in: [0.317, 0.342], out: [0.417, 0.44],
  },
  {
    id: 'descent', layout: 'center', kicker: 'Fertilizer calculator',
    title: 'HOW MUCH DOES\nYOUR FIELD NEED?',
    body: 'Select a fertilizer and enter your plot size to estimate the quantity for that field.',
    in: [0.452, 0.477], out: [0.514, 0.54],
  },
  {
    id: 'roots', layout: 'right', kicker: 'Root zone',
    title: 'HOW RICE\nTAKES UP\nNUTRIENTS.',
    body: 'Fine root hairs absorb water and dissolved nutrients from the soil. Follow their path up the roots.',
    in: [0.561, 0.578], out: [0.606, 0.619],
  },
  {
    id: 'signal', layout: 'left', kicker: 'Rice varieties',
    title: 'WHICH RICE\nSUITS YOUR LAND?',
    body: 'Compare varieties by water needs, fertilizer use and estimated yield per acre.',
    in: [0.716, 0.742], out: [0.762, 0.786],
  },
  {
    id: 'dna', layout: 'left', kicker: 'Inside the seed',
    title: 'WHAT MAKES\nA VARIETY\nDIFFERENT?',
    body: 'Genes help shape grain size, aroma and how a plant responds to stress.',
    in: [0.802, 0.825], out: [0.866, 0.885],
  },
  {
    id: 'grain', layout: 'left-low', kicker: 'Seed anatomy',
    title: 'ORYZA SATIVA', titleSm: true,
    sub: 'Inside a grain of rice',
    in: [0.898, 0.912], out: [0.917, 0.934],
  },
]

// The marker and travelling highlight share the same primary root. "at" is
// arc length measured from the crown, so a label stays on its moving vessel.
export const NUTRIENTS = [
  { sym: 'N', name: 'Nitrogen', note: 'Helps leaves grow.', speed: 0.24, root: 3, at: 0.73, side: 'left', row: 0 },
  { sym: 'P', name: 'Phosphorus', note: 'Helps roots grow.', speed: 0.21, root: 5, at: 0.76, side: 'left', row: 1 },
  { sym: 'K', name: 'Potassium', note: 'Regulates water use.', speed: 0.20, root: 16, at: 0.83, side: 'left', row: 2 },
  { sym: 'Fe', name: 'Iron', note: 'Helps form chlorophyll.', speed: 0.22, root: 7, at: 0.71, side: 'right', row: 0 },
  { sym: 'Zn', name: 'Zinc', note: 'Helps shoots grow.', speed: 0.19, root: 4, at: 0.84, side: 'right', row: 1 },
  { sym: 'H₂O', name: 'Water', note: 'Carries nutrients.', speed: 0.25, root: 20, at: 0.81, side: 'right', row: 2 },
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
  grainLength: 6,
}
