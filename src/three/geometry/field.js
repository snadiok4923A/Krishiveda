import * as THREE from 'three'

export function buildGround(profile) {
  const mobile = profile.tier === 'low'
  // Concentrate vertices in the visible patch around the crown. Keep the
  // distant rows coarse and the whole grid within 16-bit index limits.
  const cell = 32 / (mobile ? 96 : 128)
  const inner = mobile ? 4 : 5
  const extra = mobile ? 36 : 55
  const steps = 32 / cell + 2 * extra
  const fine = cell * inner / (inner + extra)
  function coordinate(index) {
    const d = index - steps / 2
    return Math.abs(d) <= inner + extra ? d * fine : (d - Math.sign(d) * extra) * cell
  }

  const ground = new THREE.PlaneGeometry(32, 32, steps, steps)
  // The shader reads slope and material coordinates from the relief map.
  ground.deleteAttribute('normal')
  ground.deleteAttribute('uv')
  const vertices = ground.attributes.position
  const contact = new Float32Array(vertices.count)
  for (let i = 0; i < vertices.count; i++) {
    const x = coordinate(i % (steps + 1)), z = coordinate(Math.floor(i / (steps + 1)))
    vertices.setXYZ(i, x, 0, z)
    contact[i] = Math.exp(-48 * (x*x + z*z))
  }
  ground.setAttribute('aContact', new THREE.BufferAttribute(contact, 1))
  return ground
}
