import * as THREE from 'three'
import { envU } from '../lib/env'
import { PALETTE, C, plantU } from './materials'
import { POINTS_VERT, POINTS_FRAG } from './shaders/pointsGlsl'
import { STRAND_VERT, STRAND_FRAG } from './shaders/strandGlsl'
import { STREAM_VERT, STREAM_FRAG } from './shaders/streamGlsl'
import { DNA_VERT, DNA_FRAG } from './shaders/dnaGlsl'
import { MARK_VERT, MARK_FRAG, LINK_VERT, LINK_FRAG } from './shaders/hudGlsl'
import { MICRO_VERT, MICRO_FRAG } from './shaders/microGlsl'

/* Additive / particle materials: everything that glows rather than reflects. */

const ADD = {
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
}

const fx = (vertexShader, fragmentShader, uniforms, opts = {}) =>
  new THREE.ShaderMaterial({
    uniforms: { ...envU, ...uniforms },
    vertexShader,
    fragmentShader,
    ...ADD,
    ...opts,
  })

export function makePointsMaterial({
  colorA = PALETTE.bone,
  colorB = PALETTE.lime,
  size = 0.012,
  opacity = 0.5,
  drift = 0.12,
  rise = 0.02,
  span = 6,
  flicker = 0.5,
  glow = 0.4,
} = {}) {
  return fx(POINTS_VERT, POINTS_FRAG, {
    uColorA: { value: C(colorA) },
    uColorB: { value: C(colorB) },
    uSize: { value: size },
    uViewH: plantU.uViewH,
    uOpacity: { value: opacity },
    uDrift: { value: drift },
    uRise: { value: rise },
    uSpan: { value: span },
    uFlicker: { value: flicker },
    uGlow: { value: glow },
  })
}

export function makeStrandMaterial({
  colorA = PALETTE.rootA,
  colorB = PALETTE.rootB,
  flowColor = PALETTE.amber,
  opacity = 0.55,
  reveal = 1,
  tipBias = 0.4,
  flow = 0,
  flowSpeed = 0.3,
  sway = 0,
  life = 1,
} = {}) {
  return fx(STRAND_VERT, STRAND_FRAG, {
    uColorA: { value: C(colorA) },
    uColorB: { value: C(colorB) },
    uFlowColor: { value: C(flowColor) },
    uOpacity: { value: opacity },
    uReveal: { value: reveal },
    uTipBias: { value: tipBias },
    uFlow: { value: flow },
    uFlowSpeed: { value: flowSpeed },
    uWind: plantU.uWind,
    uSway: { value: sway },
    uLife: { value: life },
  })
}

export function makeStreamMaterial({ texture, cols, rows, speedScale = 1 }) {
  return fx(STREAM_VERT, STREAM_FRAG, {
    uPaths: { value: texture },
    uCols: { value: cols },
    uRows: { value: rows },
    uViewH: plantU.uViewH,
    uOpacity: { value: 0 },
    uSpeedScale: { value: speedScale },
  }, {
    // This is a cutaway: a vessel's own surface must not hide its pulse.
    depthTest: false,
    blending: THREE.NormalBlending,
  })
}

export function makeDnaMaterial(height) {
  return fx(DNA_VERT, DNA_FRAG, {
    uHeight: { value: height },
    uViewH: plantU.uViewH,
    uFocus: { value: 1 },
    uOpacity: { value: 0 },
    uGather: { value: 0 },
    uTwist: { value: 0 },
    uHeat: { value: 0 },
  }, { side: THREE.DoubleSide, forceSinglePass: true })
}

export function makeMarkMaterial({ size = 0.055 } = {}) {
  return fx(MARK_VERT, MARK_FRAG, {
    uSize: { value: size },
    uViewH: plantU.uViewH,
    uFade: { value: new Float32Array(8) },
  })
}

export function makeLinkMaterial() {
  return fx(LINK_VERT, LINK_FRAG, {
    uFade: { value: new Float32Array(8) },
  })
}

export function makeMicroMaterial({ opacity = 0.4 } = {}) {
  return fx(MICRO_VERT, MICRO_FRAG, {
    uColorA: { value: C('#2a6d63') },
    uColorB: { value: C(PALETTE.bio) },
    uOpacity: { value: opacity },
    uAmp: { value: 0.045 },
    uSpeed: { value: 1.6 },
    uWander: { value: 0.5 },
  })
}
