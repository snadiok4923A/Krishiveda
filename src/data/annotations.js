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

/*
 * Every HUD annotation in the experience.
 *
 * group  — which 3D space the anchor lives in:
 *          'plant' (rooted frame), 'shoot' (leans with the culms),
 *          'world' (absolute),
 *          'dna' / 'grain' (rotate with their object)
 * local  — fixed anchor position, or resolved from the plant geometry by id
 * win    — [start, end] on the master timeline
 * side   — which way the leader line runs
 */

export const CALLOUTS = [
  /* ---------- 3. growth stages, attached to the plant ---------- */
  {
    id: 'germination', group: 'shoot', accent: 'lime', side: 'right',
    code: 'Stage 01', label: 'Germination', meta: 'Day 0 — 10',
    text: 'Seed awakens. The first biological signal begins.',
    win: [0.095, 0.158], lead: [58, -46],
  },
  {
    id: 'tillering', group: 'shoot', accent: 'lime', side: 'left',
    code: 'Stage 02', label: 'Tillering', meta: 'Day 20 — 45',
    text: 'New shoots develop and establish plant strength.',
    win: [0.148, 0.208], lead: [62, -40],
  },
  {
    id: 'heading', group: 'shoot', closeup: true, accent: 'lime', side: 'right',
    code: 'Stage 03', label: 'Heading', meta: 'Day 60 — 75',
    text: 'The panicle emerges — yield potential begins to reveal itself.',
    win: [0.198, 0.252], lead: [154, -46],
  },
  {
    id: 'flowering', group: 'shoot', closeup: true, accent: 'bone', side: 'left',
    code: 'Stage 04', label: 'Flowering', meta: 'Day 75 — 85',
    text: 'Pollination becomes the critical transition.',
    win: [0.238, 0.284], lead: [64, 42],
  },
  {
    id: 'maturity', group: 'shoot', closeup: true, accent: 'amber', side: 'right',
    code: 'Stage 05', label: 'Maturity', meta: 'Day 100 — 120',
    text: 'Grain fills, hardens and prepares for harvest.',
    win: [0.272, 0.322], lead: [92, 38],
  },

  /* ---------- 4. the plant as a system ---------- */
  { id: 'soil', group: 'world', local: [-1.12, 0.34, 0.6], accent: 'amber', side: 'left', variant: 'node', label: 'Soil', meta: 'pH 6.4', win: [0.322, 0.436], lead: [40, -26], link: 0.18 },
  { id: 'water', group: 'world', local: [1.02, 0.5, 0.8], accent: 'bio', side: 'right', variant: 'node', label: 'Water', meta: '5 cm', win: [0.328, 0.436], lead: [40, -24], link: 0.24 },
  { id: 'nutrients', group: 'world', local: [-0.92, 1.2, -0.4], accent: 'lime', side: 'left', variant: 'node', label: 'Nutrients', meta: 'N · P · K', win: [0.334, 0.436], lead: [42, -22], link: 1.0 },
  { id: 'temperature', group: 'world', local: [1.12, 1.6, 0.28], accent: 'bio', side: 'right', variant: 'node', label: 'Temperature', meta: '28 °C', win: [0.34, 0.436], lead: [40, -24], link: 1.42 },
  { id: 'light', group: 'world', local: [-0.6, 2.18, 0.5], accent: 'lime', side: 'left', variant: 'node', label: 'Light', meta: '1120 μmol', win: [0.346, 0.436], lead: [42, -20], link: 2.1 },
  { id: 'humidity', group: 'world', local: [0.9, 2.08, -0.5], accent: 'bio', side: 'right', variant: 'node', label: 'Humidity', meta: '74 %', win: [0.352, 0.436], lead: [40, -22], link: 1.86 },
  { id: 'disease', group: 'world', local: [-1.2, 1.72, 0.16], accent: 'amber', side: 'left', variant: 'node', label: 'Disease', meta: 'Blast · risk 12%', win: [0.358, 0.436], lead: [44, -18], link: 1.6 },
  { id: 'pests', group: 'world', local: [1.22, 0.98, -0.3], accent: 'amber', side: 'right', variant: 'node', label: 'Pests', meta: 'BPH · low', win: [0.364, 0.436], lead: [42, -20], link: 0.78 },

  // Leaders terminate on the actual 3D vessels, including during the orbit.
  ...NUTRIENTS.map(n => ({
    id: 'uptake-' + n.sym,
    group: 'plant',
    nutrient: n,
    accent: 'bone',
    label: n.name,
    text: n.note,
    side: n.side,
    win: [n.side === 'left' ? 0.574 : 0.617, 0.682],
  })),

  /* ---------- 8. genome ---------- */
  { id: 'genetics', group: 'dna', local: helixPoint(0.344, false), side: 'left', row: 0,
    label: 'Genetics', meta: 'Oryza sativa', win: [0.817, 0.894] },
  { id: 'cellular', group: 'dna', local: helixPoint(0.36, true), side: 'right', row: 0,
    label: 'Cellular signals', meta: 'Expression', win: [0.821, 0.894] },
  { id: 'stress', group: 'dna', local: helixPoint(0.66, true), side: 'left', row: 2,
    label: 'Stress response', meta: 'Drought · heat', win: [0.825, 0.894] },
  { id: 'disease-res', group: 'dna', local: helixPoint(0.65, false), side: 'right', row: 2,
    label: 'Disease response', meta: 'Blast · blight', win: [0.829, 0.894] },
  { id: 'yield', group: 'dna', local: helixPoint(0.475, true), side: 'right', row: 1,
    label: 'Yield potential', meta: 'Panicle · fill', win: [0.833, 0.894] },

  // Grain windows measure the camera pullback from first to full visibility.
  {
    id: 'hull', group: 'grain', accent: 'bone', side: 'right',
    code: 'Layer 01', label: 'Hull', text: 'Protective outer husk', meta: 'Lemma + palea',
    win: [0.78, 0.923],
  },
  {
    id: 'bran', group: 'grain', accent: 'bone', side: 'right',
    code: 'Layer 02', label: 'Bran', text: 'Protective nutrient-rich layer', meta: 'Pericarp',
    win: [0.78, 0.923],
  },
  {
    id: 'endosperm', group: 'grain', accent: 'bone', side: 'left',
    code: 'Layer 03', label: 'Endosperm', text: 'Stored energy for early growth', meta: 'Starch body',
    win: [0.78, 0.923],
  },
  {
    id: 'germ', group: 'grain', accent: 'bone', side: 'left',
    code: 'Layer 04', label: 'Germ / Embryo', text: 'Future plant embryo', meta: 'Scutellum',
    win: [0.78, 0.923],
  },
]

/** Nodes that get a thin 3D connector drawn back to the plant axis. */
export const SYSTEM_NODES = CALLOUTS.filter((c) => typeof c.link === 'number')
