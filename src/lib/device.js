/* Device capability sniffing → one quality profile the whole scene reads from. */

export function supportsWebGL() {
    try {
        const c = document.createElement("canvas");
        return !!(
            window.WebGLRenderingContext &&
            (c.getContext("webgl2") ||
                c.getContext("webgl") ||
                c.getContext("experimental-webgl"))
        );
    } catch (e) {
        return false;
    }
}

export function prefersReducedMotion() {
    return typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;
}

const PROFILES = {
    high: {
        tier: "high",
        dpr: [1, 1.75],
        fieldRadius: 10.5,
        fieldSpacing: 0.74,
        dust: 2400,
        soilMotes: 1700,
        morph: 9000,
        dnaAmbient: 4600,
        rootStrands: 210,
        rootTubes: 46,
        micro: 44,
        nutrient: 880,
        leafSegments: 26,
        tubeRadial: 7,
        post: { bloom: true, ca: true },
    },
    mid: {
        tier: "mid",
        dpr: [1, 1.4],
        fieldRadius: 9,
        fieldSpacing: 0.74,
        dust: 1300,
        soilMotes: 900,
        morph: 5000,
        dnaAmbient: 2400,
        rootStrands: 130,
        rootTubes: 34,
        micro: 26,
        nutrient: 520,
        leafSegments: 20,
        tubeRadial: 6,
        post: { bloom: true, ca: false },
    },
    low: {
        tier: "low",
        dpr: [0.85, 1.2],
        fieldRadius: 7.5,
        fieldSpacing: 0.85,
        dust: 620,
        soilMotes: 420,
        morph: 2300,
        dnaAmbient: 1100,
        rootStrands: 70,
        rootTubes: 24,
        micro: 14,
        nutrient: 260,
        leafSegments: 15,
        tubeRadial: 5,
        post: { bloom: true, ca: false },
    },
};

export function detectQuality() {
    if (typeof window === "undefined") return PROFILES.mid;

    const w = window.innerWidth;
    const dpr = window.devicePixelRatio || 1;
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    const coarse =
        window.matchMedia &&
        window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    let key = "high";
    if (coarse || w < 860) key = "low";
    else if (w < 1500 || cores <= 4 || mem <= 4 || dpr > 2.5) key = "mid";

    const profile = { ...PROFILES[key], isMobile: coarse || w < 860 };
    if (prefersReducedMotion()) {
        profile.reducedMotion = true;
        profile.dust = Math.round(profile.dust * 0.5);
        profile.morph = Math.round(profile.morph * 0.6);
    }
    return profile;
}

export const QUALITY_PROFILES = PROFILES;
