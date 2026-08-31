import * as THREE from 'three'
import { envU } from '../lib/env'
import { PALETTE, C, plantU } from './materials'
import { POINTS_VERT, POINTS_FRAG } from './shaders/pointsGlsl'
import { STRAND_VERT, STRAND_FRAG } from './shaders/strandGlsl'
import { STREAM_VERT, STREAM_FRAG } from './shaders/streamGlsl'
import { DNA_VERT, DNA_FRAG, NODE_VERT, NODE_FRAG } from './shaders/dnaGlsl'
import { MORPH_VERT, MORPH_FRAG } from './shaders/morphGlsl'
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

export function makeStreamMaterial({ texture, cols, rows, size = 0.02, speedScale = 1 }) {
  return fx(STREAM_VERT, STREAM_FRAG, {
    uPaths: { value: texture },
    uCols: { value: cols },
    uRows: { value: rows },
    uSize: { value: size },
    uViewH: plantU.uViewH,
    uOpacity: { value: 0 },
    uSpeedScale: { value: speedScale },
  })
}

export function makeMorphMaterial({ size = 0.014 } = {}) {
  return fx(MORPH_VERT, MORPH_FRAG, {
    uColorSoil: { value: C(PALETTE.amber) },
    uColorBio: { value: C(PALETTE.bio) },
    uColorHot: { value: C('#eaf2c9') },
    uMorph: { value: 0 },
    uSize: { value: size },
    uViewH: plantU.uViewH,
    uOpacity: { value: 0 },
    uSpread: { value: 0.55 },
    uDrift: { value: 0.02 },
  })
}

export function makeDnaMaterial({ height = 1.7 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...envU,
      uColorA: { value: C('#2f6f68') },
      uColorB: { value: C(PALETTE.bio) },
      uPulseColor: { value: C('#d8f5e6') },
      uReveal: { value: 0 },
      uGlow: { value: 1 },
      uHeight: { value: height },
      uBreathe: { value: 1 },
    },
    vertexShader: DNA_VERT,
    fragmentShader: DNA_FRAG,
    side: THREE.DoubleSide,
  })
}

export function makeDnaNodeMaterial({ height = 1.7, colorA = PALETTE.bio, colorB = PALETTE.lime } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...envU,
      uColorA: { value: C(colorA) },
      uColorB: { value: C(colorB) },
      uReveal: { value: 0 },
      uGlow: { value: 1 },
      uPulse: { value: 0.6 },
      uHeight: { value: height },
      uBreathe: { value: 1 },
    },
    vertexShader: NODE_VERT,
    fragmentShader: NODE_FRAG,
    side: THREE.DoubleSide,
  })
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
