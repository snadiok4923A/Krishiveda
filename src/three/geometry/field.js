import * as THREE from "three";
import { buildLeafGeometry, buildLeafCluster } from "./leaf";
import { mergeGeometries } from "./tube";
import { makeRng } from "../../lib/math";

/**
 * Botanical Hill / Clump Archetype:
 * A realistic rice plant hill consisting of 8 anatomically varied leaves:
 * - 2 tall erect central young tillers
 * - 3 ascending mid-canopy leaves with graceful parabolic arches
 * - 3 weeping outer leaves cascading outward towards the water surface
 */
function buildHillArchetype({ variant = 0, segments = 16, seed = 23 } = {}) {
    const rng = makeRng(seed + variant * 37);

    const specs = [
        /* 1 & 2. Tall erect central flag blades rising straight from the culm core */
        {
            at: [0, 0, 0],
            angle: 0.45 + (rng() - 0.5) * 0.2,
            pitch: 0.32 + rng() * 0.08,
            length: 1.15 * (0.95 + rng() * 0.1),
            width: 0.042,
            arc: 0.32,
            droop: 0.38,
            twist: 0.22,
            stiff: 1.25,
        },
        {
            at: [0.008, 0, -0.006],
            angle: 3.14 + (rng() - 0.5) * 0.2,
            pitch: 0.36 + rng() * 0.08,
            length: 1.08 * (0.95 + rng() * 0.1),
            width: 0.04,
            arc: 0.35,
            droop: 0.42,
            twist: 0.25,
            stiff: 1.2,
        },

        /* 3, 4, 5. Ascending mid-canopy leaves with elegant botanical curvature */
        {
            at: [0.015, -0.005, 0.012],
            angle: 1.35 + (rng() - 0.5) * 0.25,
            pitch: 0.62 + rng() * 0.1,
            length: 0.98 * (0.92 + rng() * 0.16),
            width: 0.046,
            arc: 0.52,
            droop: 0.68,
            twist: 0.35,
            stiff: 1.0,
        },
        {
            at: [-0.012, -0.005, 0.016],
            angle: 2.45 + (rng() - 0.5) * 0.25,
            pitch: 0.68 + rng() * 0.1,
            length: 0.95 * (0.92 + rng() * 0.16),
            width: 0.045,
            arc: 0.55,
            droop: 0.72,
            twist: 0.38,
            stiff: 0.95,
        },
        {
            at: [-0.016, -0.005, -0.014],
            angle: 4.65 + (rng() - 0.5) * 0.25,
            pitch: 0.65 + rng() * 0.1,
            length: 1.02 * (0.92 + rng() * 0.16),
            width: 0.048,
            arc: 0.5,
            droop: 0.65,
            twist: 0.32,
            stiff: 1.02,
        },

        /* 6, 7, 8. Weeping outer leaves cascading outward into lush paddy canopy */
        {
            at: [0.022, -0.012, -0.01],
            angle: 0.85 + (rng() - 0.5) * 0.3,
            pitch: 0.92 + rng() * 0.12,
            length: 0.86 * (0.9 + rng() * 0.2),
            width: 0.05,
            arc: 0.62,
            droop: 0.96,
            twist: 0.45,
            stiff: 0.82,
        },
        {
            at: [-0.02, -0.012, -0.018],
            angle: 3.85 + (rng() - 0.5) * 0.3,
            pitch: 0.98 + rng() * 0.12,
            length: 0.82 * (0.9 + rng() * 0.2),
            width: 0.048,
            arc: 0.65,
            droop: 1.02,
            twist: 0.48,
            stiff: 0.78,
        },
        {
            at: [0.006, -0.012, 0.024],
            angle: 5.65 + (rng() - 0.5) * 0.3,
            pitch: 0.9 + rng() * 0.12,
            length: 0.88 * (0.9 + rng() * 0.2),
            width: 0.052,
            arc: 0.58,
            droop: 0.9,
            twist: 0.42,
            stiff: 0.85,
        },
    ];

    return buildLeafCluster(specs, { segments });
}

/**
 * The surrounding paddy field: instanced multi-leaf botanical hill clumps
 * planted in natural agricultural rows with organic variation in scale, rotation,
 * leaf posture, and distance-based atmospheric perspective.
 */
export function buildFieldBlades({
    count = 280,
    near = 36,
    inner = 0.95,
    outer = 16,
    segments = 14,
    seed = 41,
} = {}) {
    const rng = makeRng(seed);

    /* Build high-detail botanical clump geometry */
    const archetype = buildHillArchetype({ variant: 0, segments, seed: 19 });

    const total = count + near;
    const matrix = new Float32Array(total * 16);
    const phase = new Float32Array(total);
    const tint = new Float32Array(total);

    const pos = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const scl = new THREE.Vector3();
    const m = new THREE.Matrix4();

    /* Real agricultural paddy spacing: semi-regular grid rows + organic jitter */
    const rowSpacing = 0.65;
    const colSpacing = 0.55;

    let i = 0;

    /* 1. Near field framing hills (radius 1.0m to 3.8m) */
    for (let n = 0; n < near && i < total; n++, i++) {
        const angle = (n / near) * Math.PI * 2 + (rng() - 0.5) * 0.4;
        const r = 1.15 + rng() * 2.5;
        const cx = Math.cos(angle) * r;
        const cz = Math.sin(angle) * r;

        pos.set(cx, -0.015 - rng() * 0.015, cz);

        /* Natural posture and random yaw */
        e.set(
            (rng() - 0.5) * 0.12,
            rng() * Math.PI * 2,
            (rng() - 0.5) * 0.12,
            "YXZ",
        );
        q.setFromEuler(e);

        /* Natural scale variation */
        const s = 0.95 + rng() * 0.35;
        scl.set(
            s * (0.92 + rng() * 0.16),
            s * (0.9 + rng() * 0.25),
            s * (0.92 + rng() * 0.16),
        );

        m.compose(pos, q, scl).toArray(matrix, i * 16);
        phase[i] = rng() * Math.PI * 2;
        /* Foreground natural healthy paddy green */
        tint[i] = 0.92 + rng() * 0.16;
    }

    /* 2. Midground and background continuous paddy field */
    const gridExtent = Math.ceil(outer / Math.min(rowSpacing, colSpacing));
    const candidatePositions = [];

    for (let gx = -gridExtent; gx <= gridExtent; gx++) {
        for (let gz = -gridExtent; gz <= gridExtent; gz++) {
            const x = gx * colSpacing + (rng() - 0.5) * 0.22;
            const z = gz * rowSpacing + (rng() - 0.5) * 0.22;
            const dist = Math.sqrt(x * x + z * z);

            if (dist >= inner && dist <= outer) {
                candidatePositions.push({ x, z, dist });
            }
        }
    }

    /* Shuffle and pick up to remaining count */
    for (let j = candidatePositions.length - 1; j > 0; j--) {
        const k = Math.floor(rng() * (j + 1));
        const tmp = candidatePositions[j];
        candidatePositions[j] = candidatePositions[k];
        candidatePositions[k] = tmp;
    }

    for (let k = 0; k < candidatePositions.length && i < total; k++, i++) {
        const { x, z, dist } = candidatePositions[k];
        pos.set(x, -0.015 - rng() * 0.02, z);

        /* Random clump orientation */
        e.set(
            (rng() - 0.5) * 0.14,
            rng() * Math.PI * 2,
            (rng() - 0.5) * 0.14,
            "YXZ",
        );
        q.setFromEuler(e);

        /* Distance-based scale: younger/smaller hills at distance */
        const distNorm = Math.min(dist / outer, 1.0);
        const baseScale = 0.85 + (1.0 - distNorm * 0.25) * (rng() * 0.4);
        scl.set(
            baseScale * (0.9 + rng() * 0.2),
            baseScale * (0.85 + rng() * 0.3),
            baseScale * (0.9 + rng() * 0.2),
        );

        m.compose(pos, q, scl).toArray(matrix, i * 16);
        phase[i] = rng() * Math.PI * 2;

        /* Smooth atmospheric perspective tint (natural, rich, non-crushing) */
        const distFalloff = 1.0 - Math.pow(distNorm, 1.4) * 0.22;
        tint[i] = distFalloff * (0.85 + rng() * 0.2);
    }

    return { geometry: archetype, matrix, phase, tint, count: i };
}

/**
 * Ground: a wide sheet of flooded paddy soil with fine agricultural earth undulation.
 */
export function buildGroundPlane({ radius = 30, divisions = 72 } = {}) {
    const g = new THREE.PlaneGeometry(
        radius * 2,
        radius * 2,
        divisions,
        divisions,
    );
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    const aT = new Float32Array(p.count);

    const noise = (x, z) => {
        const n1 = Math.sin(x * 0.65) * Math.cos(z * 0.58) * 0.05;
        const n2 = Math.sin(x * 1.8 + z * 1.4) * 0.025;
        const clods = Math.sin(x * 4.6) * Math.cos(z * 4.2) * 0.015;
        const fineClods = Math.sin(x * 9.2 + z * 8.4) * 0.008;
        const puddles = Math.sin(x * 0.95) * Math.cos(z * 1.15) * 0.02;
        return n1 + n2 + clods + fineClods + puddles;
    };

    for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        const z = p.getZ(i);
        const dist = Math.sqrt(x * x + z * z);
        const r = Math.min(dist / radius, 1);
        aT[i] = r;

        const taper = 1.0 - Math.pow(r, 4.0);
        const height = noise(x, z) * taper - 0.018;

        p.setY(i, height);
    }

    g.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
    g.computeVertexNormals();
    return g;
}
