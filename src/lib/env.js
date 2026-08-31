/*
 * One shared uniform block + one set of environment keyframes.
 *
 * Every custom material in the scene spreads `envU` into its uniforms, so all
 * of them share the *same* uniform objects: updating fog / sun / depth once per
 * frame propagates everywhere with zero per-material bookkeeping.
 */

import * as THREE from "three";
import { sampleTrack, sampleColorTrack, smootherstep, clamp } from "./math";

const c = (hex) => new THREE.Color(hex);

export const envU = {
    uTime: { value: 0 },
    uProgress: { value: 0 },
    /** 0 = above ground, 1 = deep biology */
    uDepth: { value: 0 },
    uFogColor: { value: c("#0e1610") },
    uFogDensity: { value: 0.125 },
    uSunDir: { value: new THREE.Vector3(-0.42, 0.58, -0.7).normalize() },
    uSunColor: { value: c("#eed4a3") },
    uSunI: { value: 0.78 },
    uSkyColor: { value: c("#101c13") },
    uAmbient: { value: c("#162319") },
    uAmbientI: { value: 0.42 },
    uSoilLight: { value: 0 },
    uBioLight: { value: 0 },
};

const FOG_COLOR = [
    [0.0, c("#0e1610")],
    [0.3, c("#0c130e")],
    [0.45, c("#18100a")],
    [0.56, c("#201309")],
    [0.66, c("#160e09")],
    [0.75, c("#0a0c0e")],
    [0.85, c("#05070a")],
    [1.0, c("#030404")],
];

const FOG_DENSITY = [
    [0.0, 0.125],
    [0.3, 0.12],
    [0.45, 0.17],
    [0.56, 0.28],
    [0.62, 0.24],
    [0.72, 0.18],
    [0.82, 0.12],
    [0.9, 0.085],
    [1.0, 0.07],
];

const SKY_COLOR = [
    [0.0, c("#101c13")],
    [0.32, c("#0e1710")],
    [0.5, c("#1d1309")],
    [0.62, c("#120a04")],
    [0.78, c("#07090d")],
    [1.0, c("#030405")],
];

const SUN_I = [
    [0.0, 0.78],
    [0.44, 0.72],
    [0.52, 0.38],
    [0.58, 0.08],
    [0.64, 0.0],
    [1.0, 0.0],
];

const SOIL_LIGHT = [
    [0.46, 0.0],
    [0.58, 1.0],
    [0.7, 0.92],
    [0.8, 0.35],
    [0.88, 0.0],
    [1.0, 0.0],
];

const BIO_LIGHT = [
    [0.68, 0.0],
    [0.8, 0.7],
    [0.87, 1.0],
    [0.96, 0.6],
    [1.0, 0.28],
];

const AMBIENT_I = [
    [0.0, 0.42],
    [0.45, 0.35],
    [0.58, 0.16],
    [0.8, 0.1],
    [1.0, 0.06],
];

/** Derived per-frame values React components can read without re-rendering. */
export const envState = {
    sun: 0.78,
    soil: 0,
    bio: 0,
    depth: 0,
    atmo: 1,
    particleDensity: 0.25,
};

export function updateEnv(p, elapsed) {
    envU.uTime.value = elapsed;
    envU.uProgress.value = p;

    const depth = smootherstep(0.44, 0.62, p);
    envU.uDepth.value = depth;

    sampleColorTrack(FOG_COLOR, p, envU.uFogColor.value);
    sampleColorTrack(SKY_COLOR, p, envU.uSkyColor.value);
    envU.uFogDensity.value = sampleTrack(FOG_DENSITY, p);
    envU.uSunI.value = sampleTrack(SUN_I, p);
    envU.uAmbientI.value = sampleTrack(AMBIENT_I, p);
    envU.uSoilLight.value = sampleTrack(SOIL_LIGHT, p);
    envU.uBioLight.value = sampleTrack(BIO_LIGHT, p);

    envState.sun = envU.uSunI.value;
    envState.soil = envU.uSoilLight.value;
    envState.bio = envU.uBioLight.value;
    envState.depth = depth;
    envState.atmo = 1 - smootherstep(0.5, 0.66, p);
    /* particles thicken steadily as the story gets more biological */
    envState.particleDensity = clamp(0.22 + p * 1.15, 0, 1.35);
}
