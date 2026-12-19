/* Shared mutable bridge: 3D anchor spaces in, screen coordinates out.
 * The projector (inside the canvas) writes; the DOM callout layer reads.
 * Deliberately allocation-free so it can run every frame. */

export const anchorSpaces = {
  plant: null,
  shoot: null,
  dna: null,
  grain: null,
}

export function setSpace(name, obj) {
  anchorSpaces[name] = obj
}

/** id -> { x, y, fade, front, depth } in CSS pixels */
export const anchorScreen = new Map()

export function readAnchor(id) {
  return anchorScreen.get(id)
}
