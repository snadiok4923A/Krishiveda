/*
 * Every HUD annotation in the experience.
 *
 * group  — which 3D space the anchor lives in:
 *          'plant' (rotates with the hero plant), 'world' (absolute),
 *          'dna' / 'grain' (rotate with their object)
 * local  — anchor position inside that space
 * win    — [start, end] on the master timeline
 * side   — which way the leader line runs
 */

export const CALLOUTS = [
  /* ---------- 3. growth stages, attached to the plant ---------- */
  {
    id: 'germination', group: 'plant', local: [0.07, 0.115, 0.07], accent: 'lime', side: 'right',
    code: 'Stage 01', label: 'Germination', meta: 'Day 0 — 10',
    text: 'Seed awakens. The first biological signal begins.',
    win: [0.095, 0.158], lead: [58, -46],
  },
  {
    id: 'tillering', group: 'plant', local: [-0.19, 0.66, 0.1], accent: 'lime', side: 'left',
    code: 'Stage 02', label: 'Tillering', meta: 'Day 20 — 45',
    text: 'New shoots develop and establish plant strength.',
    win: [0.148, 0.208], lead: [62, -40],
  },
  {
    id: 'heading', group: 'plant', local: [0.15, 1.64, -0.06], accent: 'lime', side: 'right',
    code: 'Stage 03', label: 'Heading', meta: 'Day 60 — 75',
    text: 'The panicle emerges — yield potential begins to reveal itself.',
    win: [0.198, 0.252], lead: [70, -44],
  },
  {
    id: 'flowering', group: 'plant', local: [0.11, 2.24, 0.06], accent: 'bone', side: 'left',
    code: 'Stage 04', label: 'Flowering', meta: 'Day 75 — 85',
    text: 'Pollination becomes the critical transition.',
    win: [0.238, 0.284], lead: [64, 42],
  },
  {
    id: 'maturity', group: 'plant', local: [-0.08, 2.44, 0.02], accent: 'amber', side: 'right',
    code: 'Stage 05', label: 'Maturity', meta: 'Day 100 — 120',
    text: 'Grain fills, hardens and prepares for harvest.',
    win: [0.272, 0.322], lead: [66, 38],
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

  /* ---------- 6. nutrient uptake ---------- */
  {
    id: 'n-flow', group: 'world', local: [0.6, -0.5, 0.4], accent: 'lime', side: 'right',
    label: 'Nitrogen', meta: 'Xylem flow', text: 'Growth + leaf development',
    win: [0.598, 0.694], lead: [58, -30],
  },
  {
    id: 'p-flow', group: 'world', local: [-0.66, -0.98, 0.22], accent: 'amber', side: 'left',
    label: 'Phosphorus', meta: 'Root interface', text: 'Root + energy support',
    win: [0.612, 0.694], lead: [60, -26],
  },
  {
    id: 'k-flow', group: 'world', local: [0.5, -1.42, -0.28], accent: 'bio', side: 'right',
    label: 'Potassium', meta: 'Stress buffer', text: 'Strength + stress tolerance',
    win: [0.628, 0.694], lead: [56, 30],
  },

  /* ---------- 8. genome ---------- */
  { id: 'genetics', group: 'dna', local: [0.36, 0.62, 0.06], accent: 'bone', side: 'right', variant: 'node', label: 'Genetics', meta: 'Oryza sativa', win: [0.806, 0.892], lead: [46, -26], hideBehind: true },
  { id: 'cellular', group: 'dna', local: [-0.38, 0.18, 0.04], accent: 'bio', side: 'left', variant: 'node', label: 'Cellular signals', meta: 'Expression', win: [0.816, 0.892], lead: [48, -22], hideBehind: true },
  { id: 'stress', group: 'dna', local: [0.37, -0.3, -0.05], accent: 'bio', side: 'right', variant: 'node', label: 'Stress response', meta: 'Drought · heat', win: [0.828, 0.892], lead: [46, 24], hideBehind: true },
  { id: 'disease-res', group: 'dna', local: [-0.36, -0.72, 0.05], accent: 'amber', side: 'left', variant: 'node', label: 'Disease response', meta: 'Blast · blight', win: [0.84, 0.892], lead: [48, 26], hideBehind: true },
  { id: 'yield', group: 'dna', local: [0.3, 0.98, 0.02], accent: 'lime', side: 'right', variant: 'node', label: 'Yield potential', meta: 'Panicle · fill', win: [0.85, 0.892], lead: [44, -28], hideBehind: true },

  /* ---------- 9. grain anatomy ---------- */
  {
    id: 'hull', group: 'grain', local: [0.055, 0.2, 0.03], accent: 'bone', side: 'right',
    code: 'Layer 01', label: 'Hull', text: 'Protective outer husk', meta: 'Lemma + palea',
    win: [0.912, 0.956], lead: [86, -52], hideBehind: true,
  },
  {
    id: 'bran', group: 'grain', local: [0.062, -0.02, 0.05], accent: 'amber', side: 'right',
    code: 'Layer 02', label: 'Bran', text: 'Protective nutrient-rich layer', meta: 'Pericarp',
    win: [0.918, 0.956], lead: [92, 40], hideBehind: true,
  },
  {
    id: 'endosperm', group: 'grain', local: [-0.045, 0.08, 0.05], accent: 'bone', side: 'left',
    code: 'Layer 03', label: 'Endosperm', text: 'Stored energy for early growth', meta: 'Starch body',
    win: [0.924, 0.956], lead: [96, -46], hideBehind: true,
  },
  {
    id: 'germ', group: 'grain', local: [-0.05, -0.19, 0.04], accent: 'lime', side: 'left',
    code: 'Layer 04', label: 'Germ / Embryo', text: 'Future plant embryo', meta: 'Scutellum',
    win: [0.93, 0.956], lead: [90, 44], hideBehind: true,
  },
]

/** Nodes that get a thin 3D connector drawn back to the plant axis. */
export const SYSTEM_NODES = CALLOUTS.filter((c) => typeof c.link === 'number')
