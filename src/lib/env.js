/*
 * One shared uniform block + one set of environment keyframes.
 *
 * Every custom material in the scene spreads `envU` into its uniforms, so all
 * of them share the *same* uniform objects: updating fog / sun / depth once per
 * frame propagates everywhere with zero per-material bookkeeping.
 */

import * as THREE from "three";
import { sampleTrack, sampleColorTrack, smootherstep, clamp } from "./math";
import { DESCENT_START } from "../data/timeline";

const c = (hex) => new THREE.Color(hex);

export const envU = {
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uGroundReveal: { value: 0 },
    /** 0 = above ground, 1 = deep biology */
    uDepth: { value: 0 },
    uFogColor: { value: c("#0e1510") },
    uFogDensity: { value: 0.055 },
    /** Sun high in the cloudy/misty overcast sky */
    uSunDir: { value: new THREE.Vector3(-0.35, 0.88, -0.32).normalize() },
    uSunColor: { value: c("#faefe0") },
    uSunI: { value: 0.48 },
    uSkyColor: { value: c("#18241d") },
    uAmbient: { value: c("#162219") },
    uAmbientI: { value: 0.45 },
    uSoilLight: { value: 0 },
    uBioLight: { value: 0 },
};

const FOG_COLOR = [
    [0.0, c("#0e1510")],
    [0.3, c("#0d140f")],
    [0.45, c("#161009")],
    [0.56, c("#1c1208")],
    [0.66, c("#140c07")],
    [0.75, c("#080a0c")],
    [0.85, c("#040608")],
    [1.0, c("#020304")],
];

const FOG_DENSITY = [
    [0.0, 0.055],
    [0.3, 0.06],
    [0.45, 0.11],
    [0.56, 0.19],
    [0.62, 0.17],
    [0.72, 0.13],
    [0.82, 0.095],
    [0.9, 0.07],
    [1.0, 0.055],
];

const SKY_COLOR = [
    [0.0, c("#18241d")],
    [0.32, c("#162019")],
    [0.5, c("#1e140a")],
    [0.62, c("#110905")],
    [0.78, c("#06080b")],
    [1.0, c("#020304")],
];

const SUN_I = [
    [0.0, 0.48],
    [0.44, 0.45],
    [0.52, 0.28],
    [0.58, 0.06],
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
    [0.0, 0.45],
    [0.45, 0.4],
    [0.58, 0.2],
    [0.8, 0.12],
    [1.0, 0.07],
];

/** Derived per-frame values React components can read without re-rendering. */
export const envState = {
    sun: 0.48,
    soil: 0,
    depth: 0,
    atmo: 1,
    particleDensity: 0.25,
};

export function updateEnv(p, elapsed) {
    envU.uTime.value = elapsed;
    envU.uProgress.value = p;
    // Leave the specimen on black until the camera approaches the crown.
    envU.uGroundReveal.value = smootherstep(DESCENT_START - 0.05, DESCENT_START, p);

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
    envState.depth = depth;
    envState.atmo = 1 - smootherstep(0.5, 0.66, p);
    /* particles thicken steadily as the story gets more biological */
    envState.particleDensity = clamp(0.22 + p * 1.15, 0, 1.35);
}
