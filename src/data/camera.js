/*
 * The camera choreography and the hero plant's own scroll-driven transform.
 * Every track is [progress, value] and is sampled with smootherstep easing,
 * so the whole film plays identically forwards and backwards.
 */

import { WORLD } from './story'

/* ---------------- camera ---------------- */

// Local centre of the forward rootlets and the shared tracking shot.
export const ROOT_FOCUS = [0, -1.19, -0.46]
export const FOLLOW_START = 0.714
export const FOLLOW_END = 0.823

// Look at the same nucleus throughout the pullback. Only the distance
// changes substantially, so the husk grows into view around the helix.
export const PULLBACK = { start: 0.865, end: 0.968, near: 2.06, far: 17.6 }

export const CAM_POS = [
  [0.0, [0.62, 1.60, 3.3]],
  [0.05, [0.74, 1.61, 3.02]],
  [0.1, [1.05, 1.62, 2.45]],
  [0.134, [1.12, 0.88, 2.55]],
  [0.166, [1.18, 0.82, 2.4]],
  [0.22, [-0.86, 1.94, 1.96]],
  [0.27, [-1.34, 2.34, 1.34]],
  [0.31, [-0.56, 2.56, 1.58]],
  [0.36, [0.26, 1.76, 3.16]],
  [0.42, [2.36, 1.26, 2.34]],
  [0.47, [1.34, 0.76, 1.86]],
  [0.52, [0.56, 0.3, 1.24]],
  [0.558, [0.32, -0.27, 1.43]],
  [0.605, [0.28, -0.80, 2.48]],
  [0.655, [0.85, -0.87, 2.23]],
  [FOLLOW_START, [0.085, ROOT_FOCUS[1], 1.32]],
  [FOLLOW_END, [0.18, -5.05, 2.06]],
  [PULLBACK.start, [0.59, WORLD.dnaY, PULLBACK.near]],
  [PULLBACK.end, [0, WORLD.dnaY - 0.46, PULLBACK.near]],
]

export const CAM_TARGET = [
  [0.0, [-0.76, 1.52, 0]],
  [0.05, [-0.66, 1.56, 0]],
  [0.1, [-0.29, 1.76, 0]],
  [0.134, [-0.05, 0.59, 0]],
  [0.166, [-0.05, 0.66, 0]],
  [0.22, [-0.14, 1.88, 0]],
  [0.27, [-0.21, 2.14, -0.16]],
  [0.31, [-0.17, 2.22, -0.20]],
  [0.36, [0.0, 2.12, 0]],
  [0.42, [0.0, 2.04, 0]],
  [0.47, [0.0, 0.7, 0]],
  [0.52, [0.0, 0.12, 0]],
  [0.558, [0.06, -0.32, 0]],
  [0.605, [0.28, -0.78, 0]],
  [0.646, [0.075, -0.83, 0]],
  [0.663, [0.075, -0.83, 0]],
  [FOLLOW_START, [0.073, ROOT_FOCUS[1], 0.454]],
  [FOLLOW_END, [-0.33, -5.05, 0]],
  [PULLBACK.start, [-0.29, WORLD.dnaY, 0]],
  [0.912, [0, WORLD.dnaY, 0]],
  [PULLBACK.end, [0, WORLD.dnaY - 0.46, 0]],
]

export const CAM_FOV = [
  [0.0, 33.5],
  [0.1, 31],
  [0.22, 36],
  [0.27, 30],
  [0.349, 54],
  [0.42, 54],
  [0.52, 44],
  [0.558, 43],
  [0.605, 44],
  [0.655, 43],
  [FOLLOW_START, 36],
  [FOLLOW_END, 33],
  [1.0, 33],
]

/** Gentle dutch-tilt so the framing never feels locked to a tripod. */
export const CAM_ROLL = [
  [0.0, 0.018],
  [0.16, -0.012],
  [0.27, -0.032],
  [0.42, 0.036],
  [0.56, -0.05],
  [0.7, 0.028],
  [0.85, -0.02],
  [0.92, 0.0],
]

/* ---------------- hero plant ---------------- */

export const PLANT_ROT = [
  [0.0, 0.34],
  [0.1, 0.52],
  [0.22, 1.77],
  [0.31, 2.04],
  [0.42, 2.34],
  [0.55, 2.9],
  [0.7, 3.28],
  [1.0, 3.62],
]

export const PLANT_Y = [
  [0.0, 0.0],
  [0.1, 0.06],
  [0.2, -0.05],
  [0.3, 0.05],
  [0.44, 0.0],
  [1.0, 0.0],
]

export const PLANT_SCALE = [
  [0.0, 0.94],
  [0.12, 1.0],
  [0.3, 1.02],
  [0.44, 1.0],
  [1.0, 1.0],
]

/** Panicle ripening: green → straw gold. */
export const PLANT_MATURE = [
  [0.17, 0.0],
  [0.31, 1.0],
  [1.0, 1.0],
]

/** Above-ground presence — culled once the camera is deep in the biology. */
export const PLANT_FADE = [
  [0.0, 1.0],
  [0.7, 1.0],
  [0.78, 0.4],
  [0.84, 0.0],
  [1.0, 0.0],
]

/** Wind dies as we descend below the soil line. */
export const WIND = [
  [0.0, 0.055],
  [0.3, 0.05],
  [0.5, 0.028],
  [0.6, 0.012],
  [1.0, 0.006],
]
