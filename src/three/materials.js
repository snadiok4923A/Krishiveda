import * as THREE from "three";
import { envU } from "../lib/env";
import { LEAF_VERT, LEAF_FRAG } from "./shaders/leafGlsl";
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
    leafDeep: "#14381b",
    leafLight: "#4fa838",
    leafEdge: "#a2ea60",
    leafSss: "#8ee650",
    culmA: "#2a4e23",
    culmB: "#7ea84d",
    panicleA: "#4a6e32",
    panicleB: "#98ab58",
    spikeGreen: "#62963d",
    spikeGold: "#d6b862",
    spikeTip: "#9e843c",
    mud: "#1c130c",
    wet: "#281b10",
    algae: "#1c2817",
    soilA: "#140c06",
    soilB: "#352110",
    rootA: "#5a4126",
    rootB: "#b98a4e",
    amber: "#d8a35f",
    bio: "#63d6bd",
    lime: "#a9c86b",
    bone: "#e9e7dd",
    hull: "#b8a05c",
    hullDeep: "#7d6a33",
    bran: "#8c5433",
    branDeep: "#5a3320",
    endo: "#e6e2d2",
    endoDeep: "#b9b3a0",
    germ: "#c9d17a",
    germDeep: "#7f8a3c",
};

/** Scroll-driven values shared by every plant material. */
export const plantU = {
    uWind: { value: 0.055 },
    uFade: { value: 1 },
    uMature: { value: 0 },
    uViewH: { value: 1080 },
};

const mat = (vertexShader, fragmentShader, uniforms, opts = {}) =>
    new THREE.ShaderMaterial({
        uniforms: { ...envU, ...uniforms },
        vertexShader,
        fragmentShader,
        ...opts,
    });

export function makeLeafMaterial({ spec = 0.32, dry = 0 } = {}) {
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
    spec = 0.22,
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
            uKeyColor: { value: C("#dfe4d8") },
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
        { uHaze: { value: 1 } },
        {
            side: THREE.BackSide,
            depthWrite: false,
        },
    );
}
