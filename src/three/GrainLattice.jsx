import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { smootherstep } from '../lib/math'
import { rigState } from './CameraRig'

// Staggered rings of four points. The two poles follow the ends of the
// grain. Depth testing hides the wires passing behind the opaque husk.
function lattice() {
  const nodes = [new THREE.Vector3(0, -0.595, 0)]
  const wires = []
  function link(i, j) {
    wires.push(nodes[i], nodes[j])
  }
  for (let row = 0; row < 4; row++) {
    const first = nodes.length
    const r = [0.135, 0.201, 0.197, 0.128][row]
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.12 + (row % 2) * 0.65 + row * 0.085
      const y = (row - 1.5) * 0.24 + 0.048 * Math.sin(2 * a + row)
      nodes.push(new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a)))
    }
    for (let i = 0; i < 4; i++) {
      const k = first + i
      link(k, first + (i + 1) % 4)
      link(k, row === 0 ? 0 : k - 4)
      if (row > 0 && i % 2 === 0) link(k, first - 4 + (i + (row % 2 ? 1 : 3)) % 4)
    }
  }
  nodes.push(new THREE.Vector3(0, 0.61, 0))
  for (let i = 13; i < 17; i++) link(i, 17)
  const wire = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wires),
    new THREE.LineBasicMaterial({ color: '#ffdb92', transparent: true, depthWrite: false }))
  const dots = new THREE.Points(new THREE.BufferGeometry().setFromPoints(nodes),
    new THREE.ShaderMaterial({
      uniforms: { uSize: { value: 0 }, uOpacity: { value: 0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uSize;
        void main() {
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = uSize * (0.81 + 0.19 * cos(21.0 * position.y));
        }`,
      fragmentShader: `
        uniform float uOpacity;
        void main() {
          float r = length(gl_PointCoord - 0.5);
          float pin = 1.0 - smoothstep(0.095, 0.15, r);
          float halo = 0.30 * pow(max(0.0, 1.0 - r * 2.0), 3.0);
          gl_FragColor = vec4(1.4, 1.06, 0.58, (pin + halo) * uOpacity);
        }`,
    }))
  wire.renderOrder = 7
  dots.renderOrder = 8
  return { wire, dots }
}

export default function GrainLattice() {
  const { wire, dots } = useMemo(lattice, [])
  useEffect(() => () => {
    for (const mesh of [wire, dots]) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
  }, [wire, dots])
  useFrame(({ size, gl }) => {
    const opacity = smootherstep(0.88, 0.991, rigState.pullback)
    wire.visible = dots.visible = opacity > 0.001
    wire.material.opacity = 0.28 * opacity
    dots.material.uniforms.uOpacity.value = opacity
    dots.material.uniforms.uSize.value = Math.max(13, 0.029 * size.height) * gl.getPixelRatio()
  })
  return <><primitive object={wire} /><primitive object={dots} /></>
}
