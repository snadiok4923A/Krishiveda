/* Narrative spine: chapters + the editorial text blocks pinned to progress. */

export const CHAPTERS = [
  { at: 0.0, id: 'field', name: 'Paddy Field' },
  { at: 0.085, id: 'growth', name: 'Growth Cycle' },
  { at: 0.3, id: 'system', name: 'Shoot anatomy' },
  { at: 0.44, id: 'descent', name: 'Soil Descent' },
  { at: 0.545, id: 'roots', name: 'Root Zone' },
  { at: 0.7, id: 'signal', name: 'Cell nucleus' },
  { at: 0.79, id: 'dna', name: 'DNA structure' },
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
    id: 'growth', layout: 'left', kicker: 'Rice development',
    title: 'GROWTH STAGES',
    body: 'Five stages of growth shown on a mature rice plant.',
    in: [0.086, 0.108], out: [0.16, 0.18],
  },
  {
    id: 'system', layout: 'top',
    title: 'RICE SHOOT ANATOMY',
    in: [0.317, 0.342], out: [0.417, 0.44],
  },
  {
    id: 'descent', layout: 'center', kicker: 'Water and minerals',
    title: 'BELOW THE SOIL',
    body: 'Crown roots grow from nodes at the base of the stem. Lateral roots branch from them.',
    in: [0.452, 0.477], out: [0.514, 0.54],
  },
  {
    id: 'roots', layout: 'right', kicker: 'Root zone',
    title: 'ROOT UPTAKE',
    body: 'Root hairs increase the surface area for absorption. Xylem carries water and dissolved ions to the shoot.',
    in: [0.561, 0.578], out: [0.606, 0.619],
  },
  {
    id: 'signal', layout: 'left', kicker: 'Inside a root cell',
    title: 'THE NUCLEUS',
    body: 'In a root hair cell, the nucleus holds most of the DNA, organised into chromosomes.',
    in: [0.716, 0.742], out: [0.762, 0.786],
  },
  {
    id: 'dna', layout: 'left', kicker: 'DNA structure',
    title: 'DOUBLE HELIX',
    body: 'Two DNA strands run in opposite directions. Hydrogen bonds join complementary bases.',
    in: [0.802, 0.825], out: [0.866, 0.885],
  },
  {
    id: 'grain', layout: 'left-low', kicker: 'Seed anatomy',
    title: 'ORYZA SATIVA', titleSm: true,
    sub: 'Longitudinal section of a rice grain',
    in: [0.898, 0.912], out: [0.917, 0.934],
  },
]

// Mineral functions
// https://extension.wsu.edu/pnw-gardeners-handbook/chapter-4-plant-mineral-nutrition-and-fertilizers/
// https://smallgrains.wsu.edu/soil-and-water-resources/essential-nutrients/micronutrients/
//
// Each route illustrates uptake, not a separate root specific to one ion. "at" is
// arc length measured from the crown, so a label stays on its moving vessel.
export const NUTRIENTS = [
  { sym: 'N', name: 'Nitrogen', tone: 'sage', note: 'A component of amino acids.', speed: 0.24, root: 3, at: 0.73, side: 'left', row: 0 },
  { sym: 'P', name: 'Phosphorus', tone: 'gold', note: 'Part of ATP and DNA.', speed: 0.21, root: 5, at: 0.76, side: 'left', row: 1 },
  { sym: 'K', name: 'Potassium', tone: 'aqua', note: 'Regulates stomatal opening.', speed: 0.20, root: 16, at: 0.83, side: 'left', row: 2 },
  { sym: 'Fe', name: 'Iron', tone: 'peach', note: 'Needed for chlorophyll synthesis.', speed: 0.22, root: 7, at: 0.71, side: 'right', row: 0 },
  { sym: 'Zn', name: 'Zinc', tone: 'lilac', note: 'Cofactor for many enzymes.', speed: 0.19, root: 4, at: 0.84, side: 'right', row: 1 },
  { sym: 'H₂O', name: 'Water', tone: 'blue', note: 'Carries dissolved ions in xylem.', speed: 0.25, root: 20, at: 0.81, side: 'right', row: 2 },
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
