// Only the shot from the panicle to the soil is compressed. Express its
// length in viewport heights so the rest of the film keeps its scroll speed.
export const DESCENT_START = 0.31
export const DESCENT_END = 0.558
const fullTravel = 1150
const descentTravel = 78
const before = DESCENT_START * fullTravel
const after = (1 - DESCENT_END) * fullTravel
const travel = before + descentTravel + after

export const TRACK_HEIGHT = (100 + travel) + 'vh'

export function sceneProgress(track) {
  const distance = track * travel
  if (distance <= before) return distance / fullTravel
  if (distance >= before + descentTravel) return 1 - (travel - distance) / fullTravel
  return DESCENT_START + (distance - before) / descentTravel * (DESCENT_END - DESCENT_START)
}

// Inverse used for chapter ticks, the progress rail and programmatic jumps.
export function trackProgress(scene) {
  if (scene <= DESCENT_START) return scene * fullTravel / travel
  if (scene >= DESCENT_END) return 1 - (1 - scene) * fullTravel / travel
  const fraction = (scene - DESCENT_START) / (DESCENT_END - DESCENT_START)
  return (before + fraction * descentTravel) / travel
}
