import * as THREE from "three";
import { buildTaperedTube, mergeGeometries, curveFrom } from "./tube";
import { buildLeafCluster } from "./leaf";
import { buildPanicle } from "./panicle";
import { makeRng } from "../../lib/math";

const culmPoints = (angle, lean, h) => {
    const dx = Math.cos(angle);
    const dz = Math.sin(angle);
    const off = (f) => 0.03 + lean * f;
    return [
        [dx * 0.025, 0, dz * 0.025],
        [dx * off(0.25), h * 0.28, dz * off(0.25)],
        [dx * off(0.55), h * 0.58, dz * off(0.55)],
        [dx * off(0.82), h * 0.84, dz * off(0.82)],
        [dx * off(0.96), h, dz * off(0.96)],
    ];
};

/**
 * The hero paddy plant: an authentic rice hill (clump) featuring a central main culm,
 * 6 productive tillers + 2 basal shoots, alternating lanceolate leaves with flag leaves,
 * and drooping grain panicles.
 */
export function buildPaddyPlant({
    leafSegments = 28,
    radial = 7,
    seed = 11,
} = {}) {
    const rng = makeRng(seed);
    const H = 2.05;

    /* Main culm curve */
    const main = curveFrom([
        [0, 0, 0],
        [0.012, 0.48, -0.018],
        [0.028, 1.02, 0.01],
        [0.045, 1.55, 0.003],
        [0.055, H, -0.025],
    ]);

    /* 6 tillers + 2 smaller vegetative shoots forming a lush natural clump (Image 2 & 3) */
    const tillerDefs = [
        { angle: 0.55, lean: 0.18, h: 1.75, panicle: 0.8 },
        { angle: 1.52, lean: 0.22, h: 1.55, panicle: 0.65 },
        { angle: 2.45, lean: 0.16, h: 1.68, panicle: 0.72 },
        { angle: 3.38, lean: 0.24, h: 1.48, panicle: 0.58 },
        { angle: 4.3, lean: 0.2, h: 1.62, panicle: 0.7 },
        { angle: 5.25, lean: 0.15, h: 1.7, panicle: 0.75 },
        /* Basal vegetative tillers for lush base volume */
        { angle: 1.05, lean: 0.3, h: 1.05, panicle: 0 },
        { angle: 3.95, lean: 0.28, h: 0.95, panicle: 0 },
    ];

    const culmGeoms = [
        buildTaperedTube(main, {
            samples: 36,
            radial,
            radius: (t) => 0.03 * (1 - 0.5 * t) + 0.0035,
        }),
    ];

    const leafSpecs = [];
    const P = new THREE.Vector3();

    /* --- Main Culm Leaves (including prominent erect Flag Leaf) --- */
    const mainLeaves = [
        {
            f: 0.1,
            len: 0.75,
            width: 0.052,
            pitch: 1.05,
            arc: 0.58,
            droop: 0.95,
            twist: 0.35,
        },
        {
            f: 0.22,
            len: 0.92,
            width: 0.058,
            pitch: 0.98,
            arc: 0.6,
            droop: 0.9,
            twist: 0.4,
        },
        {
            f: 0.36,
            len: 1.08,
            width: 0.062,
            pitch: 0.92,
            arc: 0.62,
            droop: 0.85,
            twist: 0.45,
        },
        {
            f: 0.5,
            len: 1.15,
            width: 0.064,
            pitch: 0.86,
            arc: 0.58,
            droop: 0.8,
            twist: 0.48,
        },
        {
            f: 0.64,
            len: 1.05,
            width: 0.06,
            pitch: 0.78,
            arc: 0.54,
            droop: 0.72,
            twist: 0.42,
        },
        {
            f: 0.78,
            len: 0.88,
            width: 0.054,
            pitch: 0.68,
            arc: 0.48,
            droop: 0.6,
            twist: 0.35,
        },
        /* Flag Leaf: tall, erect alongside the panicle (Image 3 & 4) */
        {
            f: 0.92,
            len: 0.72,
            width: 0.046,
            pitch: 0.42,
            arc: 0.35,
            droop: 0.38,
            twist: 0.25,
            stiff: 1.2,
        },
    ];

    mainLeaves.forEach((l, i) => {
        main.getPointAt(l.f, P);
        leafSpecs.push({
            at: [P.x, P.y, P.z],
            angle: i * 2.399 + 0.35,
            pitch: l.pitch,
            length: l.len * (0.95 + rng() * 0.1),
            width: l.width,
            arc: l.arc + rng() * 0.08,
            droop: l.droop + rng() * 0.12,
            twist: l.twist + rng() * 0.2,
            roll: (rng() - 0.5) * 0.2,
            stiff: l.stiff ?? 1 - l.f * 0.3,
        });
    });

    /* --- Tillers + their Leaves --- */
    const panicles = [];
    tillerDefs.forEach((t, ti) => {
        const curve = curveFrom(culmPoints(t.angle, t.lean, t.h));
        culmGeoms.push(
            buildTaperedTube(curve, {
                samples: 28,
                radial: Math.max(5, radial - 1),
                radius: (u) => 0.022 * (1 - 0.48 * u) + 0.003,
            }),
        );

        /* 4-5 alternating leaves per tiller */
        const tillerLeaves =
            t.panicle > 0 ? [0.2, 0.42, 0.65, 0.86] : [0.25, 0.52, 0.78];

        tillerLeaves.forEach((f, li) => {
            curve.getPointAt(f, P);
            const isFlag = f > 0.8 && t.panicle > 0;
            const baseLen = (0.65 + li * 0.12) * (t.h / 1.7);
            leafSpecs.push({
                at: [P.x, P.y, P.z],
                angle: t.angle + li * 2.399 + 0.75 + (rng() - 0.5) * 0.3,
                pitch: isFlag ? 0.45 : 0.75 + li * 0.12,
                length: baseLen * (0.9 + rng() * 0.2),
                width: 0.046 * (0.9 + rng() * 0.2),
                arc: isFlag ? 0.38 : 0.52 + rng() * 0.1,
                droop: isFlag ? 0.42 : 0.82 + rng() * 0.18,
                twist: 0.38 + rng() * 0.3,
                roll: (rng() - 0.5) * 0.25,
                stiff: isFlag ? 1.15 : 0.92,
            });
        });

        if (t.panicle > 0) {
            curve.getPointAt(1, P);
            panicles.push(
                buildPanicle({
                    origin: [P.x, P.y - 0.01, P.z],
                    length: 0.46,
                    branches: 8,
                    radial: Math.max(4, radial - 2),
                    seed: 19 + ti * 7,
                    scale: t.panicle,
                    lean: [Math.cos(t.angle) * 0.12, Math.sin(t.angle) * 0.12],
                }),
            );
        }
    });

    /* --- Main Panicle --- */
    main.getPointAt(1, P);
    panicles.unshift(
        buildPanicle({
            origin: [P.x, P.y - 0.01, P.z],
            length: 0.56,
            branches: 11,
            radial,
            seed: 5,
            scale: 1,
            lean: [0.08, -0.03],
        }),
    );

    const culms = mergeGeometries(culmGeoms);
    culmGeoms.forEach((g) => g.dispose());

    const panicleStems = mergeGeometries(panicles.map((p) => p.stems));
    panicles.forEach((p) => p.stems.dispose());

    let count = 0;
    panicles.forEach((p) => (count += p.count));
    const instanceMatrix = new Float32Array(count * 16);
    const rand = new Float32Array(count);
    let off = 0;
    panicles.forEach((p) => {
        instanceMatrix.set(p.instanceMatrix, off * 16);
        rand.set(p.rand, off);
        off += p.count;
    });

    return {
        culms,
        leaves: buildLeafCluster(leafSpecs, { segments: leafSegments }),
        panicleStems,
        grains: { instanceMatrix, rand, count },
        height: H,
        panicleTip: panicles[0].tip,
    };
}
