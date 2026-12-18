import * as THREE from "three";
import { envU } from "../lib/env";
import { LEAF_VERT, LEAF_FRAG } from "./shaders/leafGlsl";
import { BLADE_VERT, BLADE_FRAG } from "./shaders/riceBladeGlsl";
import { STEM_VERT, STEM_FRAG } from "./shaders/stemGlsl";
import { SPIKELET_VERT, SPIKELET_FRAG } from "./shaders/spikeletGlsl";
import {
    GROUND_VERT,
    GROUND_FRAG,
    SOIL_VERT,
    SOIL_FRAG,
} from "./shaders/soilGlsl";
import { SEED_VERT, SEED_FRAG } from "./shaders/seedGlsl";
import { SKY_VERT, SKY_FRAG } from "./shaders/skyGlsl";

/* Surface materials. Every one spreads `envU`, so the scene's fog, sun and
 * depth are driven from a single place, plus `plantU` for the values that change
 * with scroll across the whole plant at once. */

export const C = (hex) => new THREE.Color(hex);

export const PALETTE = {
    leafDeep: "#102412",
    leafLight: "#2e5620",
    leafEdge: "#527c34",
    leafSss: "#4a742c",
    culmA: "#729432",
    culmB: "#b6ce51",
    panicleA: "#a9c759",
    panicleB: "#ecd976",
    spikeGreen: "#b2d862",
    spikeGold: "#ffd77c",
    spikeTip: "#745622",
    mud: "#18100a",
    wet: "#22160d",
    algae: "#182214",
    soilA: "#120a05",
    soilB: "#2e1c0d",
    rootA: "#4c361e",
    rootB: "#9e7440",
    amber: "#c49050",
    bio: "#52bfa8",
    lime: "#94b25c",
    bone: "#dedccd",
    hull: "#a6904e",
    hullDeep: "#6c5a28",
    bran: "#7c482a",
    branDeep: "#4c2a18",
    endo: "#dad6c6",
    endoDeep: "#a8a290",
    germ: "#b8c06e",
    germDeep: "#6e7832",
};

/** Scroll-driven values shared by every plant material. */
export const plantU = {
    uWind: { value: 0.055 },
    uFade: { value: 1 },
    uMature: { value: 0 },
    uViewH: { value: 1080 },
};

// Shared by the sky and flooded ground, including during the descent.
export const fieldU = {
    uField: { value: null },
    uFieldUv: { value: new THREE.Vector4(0, 0, 0, 0) },
};

const mat = (vertexShader, fragmentShader, uniforms, opts = {}) =>
    new THREE.ShaderMaterial({
        uniforms: { ...envU, ...uniforms },
        vertexShader,
        fragmentShader,
        ...opts,
    });

export function makeRiceBladeMaterial() {
    return mat(
        BLADE_VERT,
        BLADE_FRAG,
        { uWind: plantU.uWind, uFade: plantU.uFade, uMature: plantU.uMature },
        { side: THREE.DoubleSide },
    );
}

export function makeLeafMaterial({ spec = 0.2, dry = 0 } = {}) {
    return mat(
        LEAF_VERT,
        LEAF_FRAG,
        {
            uWind: plantU.uWind,
            uFade: plantU.uFade,
            uColorDeep: { value: C(PALETTE.leafDeep) },
            uColorLight: { value: C(PALETTE.leafLight) },
            uColorEdge: { value: C(PALETTE.leafEdge) },
            uColorSss: { value: C(PALETTE.leafSss) },
            uSpec: { value: spec },
            uDry: { value: dry },
        },
        { side: THREE.DoubleSide },
    );
}

export function makeStemMaterial({
    colorA = PALETTE.culmA,
    colorB = PALETTE.culmB,
    nodes = 0,
    flow = 0,
    flowColor = PALETTE.lime,
    flowSpeed = 0.22,
    sway = 1,
    spec = 0.16,
    fadeU = plantU.uFade,
} = {}) {
    return mat(STEM_VERT, STEM_FRAG, {
        uWind: plantU.uWind,
        uSway: { value: sway },
        uColorA: { value: C(colorA) },
        uColorB: { value: C(colorB) },
        uFlowColor: { value: C(flowColor) },
        uNodes: { value: nodes },
        uFlow: { value: flow },
        uFlowSpeed: { value: flowSpeed },
        uFade: fadeU,
        uSpec: { value: spec },
    });
}

export function makeSpikeletMaterial() {
    return mat(SPIKELET_VERT, SPIKELET_FRAG, {
        uWind: plantU.uWind,
        uFade: plantU.uFade,
        uMature: plantU.uMature,
        uColorGreen: { value: C(PALETTE.spikeGreen) },
        uColorGold: { value: C(PALETTE.spikeGold) },
        uColorTip: { value: C(PALETTE.spikeTip) },
    });
}

export function makeGroundMaterial() {
    return mat(
        GROUND_VERT,
        GROUND_FRAG,
        {
            ...fieldU,
            uColorMud: { value: C(PALETTE.mud) },
            uColorWet: { value: C(PALETTE.wet) },
            uColorAlgae: { value: C(PALETTE.algae) },
        },
        { side: THREE.DoubleSide },
    );
}

export function makeSoilMaterial({ floor = -3.2 } = {}) {
    return mat(
        SOIL_VERT,
        SOIL_FRAG,
        {
            uColorA: { value: C(PALETTE.soilA) },
            uColorB: { value: C(PALETTE.soilB) },
            uFloor: { value: floor },
        },
        { side: THREE.BackSide },
    );
}

export function makeSeedMaterial({
    colorA,
    colorB,
    edge = PALETTE.bone,
    cutStart = 0.09,
    wire = 0,
    noise = 1,
    translucent = 0,
    glow = 0,
} = {}) {
    return mat(
        SEED_VERT,
        SEED_FRAG,
        {
            uColorA: { value: C(colorA) },
            uColorB: { value: C(colorB) },
            uEdgeColor: { value: C(edge) },
            uKeyDir: {
                value: new THREE.Vector3(-0.55, 0.62, 0.56).normalize(),
            },
            uKeyColor: { value: C("#dedccd") },
            uKeyI: { value: 1 },
            uCut: { value: 0 },
            uCutStart: { value: cutStart },
            uWire: { value: wire },
            uGrainNoise: { value: noise },
            uTranslucent: { value: translucent },
            uGlow: { value: glow },
            uReveal: { value: 1 },
        },
        { side: THREE.DoubleSide },
    );
}

export function makeSkyMaterial() {
    return mat(
        SKY_VERT,
        SKY_FRAG,
        { ...fieldU, uHaze: { value: 1 } },
        { side: THREE.BackSide, depthWrite: false },
    );
}
