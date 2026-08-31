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
 * The hero paddy plant: continuous, naturally tapered culms with seamless
 * transitions from culm base to panicle collar, organic tillers, and dense foliage
 * with physical spatial separation preventing all geometry collisions.
 */
export function buildPaddyPlant({
    leafSegments = 28,
    radial = 8,
    seed = 11,
} = {}) {
    const rng = makeRng(seed);
    const H = 2.05;

    /* Main culm curve - smooth, graceful vertical reach */
    const main = curveFrom([
        [0, 0, 0],
        [0.01, 0.48, -0.015],
        [0.024, 1.02, 0.008],
        [0.038, 1.55, 0.002],
        [0.048, H, -0.02],
    ]);

    /* 6 tillers + 2 basal shoots */
    const tillerDefs = [
        { angle: 0.55, lean: 0.18, h: 1.75, panicle: 0.8 },
        { angle: 1.52, lean: 0.22, h: 1.55, panicle: 0.65 },
        { angle: 2.45, lean: 0.16, h: 1.68, panicle: 0.72 },
        { angle: 3.38, lean: 0.24, h: 1.48, panicle: 0.58 },
        { angle: 4.3, lean: 0.2, h: 1.62, panicle: 0.7 },
        { angle: 5.25, lean: 0.15, h: 1.7, panicle: 0.75 },
        /* Basal vegetative tillers */
        { angle: 1.05, lean: 0.3, h: 1.05, panicle: 0 },
        { angle: 3.95, lean: 0.28, h: 0.95, panicle: 0 },
    ];

    const culmRadiusAt = (t) =>
        0.0165 * (1.0 - 0.42 * Math.pow(t, 0.85)) + 0.0015;
    const tillerRadiusAt = (u) =>
        0.014 * (1.0 - 0.44 * Math.pow(u, 0.85)) + 0.0012;

    /* Continuous smooth culm taper with high sample resolution */
    const culmGeoms = [
        buildTaperedTube(main, {
            samples: 48,
            radial,
            radius: culmRadiusAt,
            capEnd: false, // panicle smoothly continues this stem
            capStart: true,
        }),
    ];

    const leafSpecs = [];
    const P = new THREE.Vector3();
    const T = new THREE.Vector3();

    /* --- Main Culm Leaves (Alternating phyllotaxis + erect Flag Leaf) --- */
    const mainLeaves = [
        {
            f: 0.1,
            len: 0.75,
            width: 0.052,
            pitch: 1.05,
            arc: 0.58,
            droop: 0.95,
            twist: 0.35,
            angle: 0.35,
        },
        {
            f: 0.22,
            len: 0.92,
            width: 0.058,
            pitch: 0.98,
            arc: 0.6,
            droop: 0.9,
            twist: 0.4,
            angle: 2.75,
        },
        {
            f: 0.36,
            len: 1.08,
            width: 0.062,
            pitch: 0.92,
            arc: 0.62,
            droop: 0.85,
            twist: 0.45,
            angle: 5.15,
        },
        {
            f: 0.5,
            len: 1.15,
            width: 0.064,
            pitch: 0.86,
            arc: 0.58,
            droop: 0.8,
            twist: 0.48,
            angle: 1.25,
        },
        {
            f: 0.64,
            len: 1.05,
            width: 0.06,
            pitch: 0.78,
            arc: 0.54,
            droop: 0.72,
            twist: 0.42,
            angle: 3.65,
        },
        {
            f: 0.78,
            len: 0.88,
            width: 0.054,
            pitch: 0.68,
            arc: 0.48,
            droop: 0.6,
            twist: 0.35,
            angle: 6.05,
        },
        /* Flag Leaf: tall, erect on the back-left flank (angle ~ -1.1 rad = 5.18 rad) opposite to panicle lean */
        {
            f: 0.92,
            len: 0.72,
            width: 0.046,
            pitch: 0.38,
            arc: 0.32,
            droop: 0.32,
            twist: 0.2,
            angle: 5.18,
            stiff: 1.25,
        },
    ];

    mainLeaves.forEach((l) => {
        main.getPointAt(l.f, P);
        const r = culmRadiusAt(l.f) + 0.0012;
        /* Leaf origin placed on the outer surface of the culm sheath */
        const ox = P.x + Math.cos(l.angle) * r;
        const oz = P.z + Math.sin(l.angle) * r;

        leafSpecs.push({
            at: [ox, P.y, oz],
            angle: l.angle,
            pitch: l.pitch,
            length: l.len * (0.95 + rng() * 0.1),
            width: l.width,
            arc: l.arc + rng() * 0.08,
            droop: l.droop + rng() * 0.1,
            twist: l.twist + rng() * 0.15,
            roll: (rng() - 0.5) * 0.15,
            stiff: l.stiff ?? 1 - l.f * 0.3,
        });
    });

    /* --- Tillers + their Leaves --- */
    const panicles = [];
    tillerDefs.forEach((t, ti) => {
        const curve = curveFrom(culmPoints(t.angle, t.lean, t.h));
        culmGeoms.push(
            buildTaperedTube(curve, {
                samples: 36,
                radial: Math.max(6, radial - 1),
                radius: tillerRadiusAt,
                capEnd: t.panicle <= 0,
                capStart: true,
            }),
        );

        const tillerLeaves =
            t.panicle > 0 ? [0.2, 0.42, 0.65, 0.86] : [0.25, 0.52, 0.78];

        tillerLeaves.forEach((f, li) => {
            curve.getPointAt(f, P);
            const isFlag = f > 0.8 && t.panicle > 0;
            const baseLen = (0.65 + li * 0.12) * (t.h / 1.7);
            const leafAngle = t.angle + (isFlag ? 0.75 : li * 2.2 + 0.45);
            const r = tillerRadiusAt(f) + 0.001;

            const ox = P.x + Math.cos(leafAngle) * r;
            const oz = P.z + Math.sin(leafAngle) * r;

            leafSpecs.push({
                at: [ox, P.y, oz],
                angle: leafAngle,
                pitch: isFlag ? 0.4 : 0.75 + li * 0.1,
                length: baseLen * (0.9 + rng() * 0.2),
                width: 0.046 * (0.9 + rng() * 0.2),
                arc: isFlag ? 0.35 : 0.5 + rng() * 0.1,
                droop: isFlag ? 0.38 : 0.78 + rng() * 0.15,
                twist: 0.35 + rng() * 0.25,
                roll: (rng() - 0.5) * 0.2,
                stiff: isFlag ? 1.2 : 0.95,
            });
        });

        if (t.panicle > 0) {
            curve.getPointAt(1, P);
            curve.getTangentAt(1, T).normalize();
            panicles.push(
                buildPanicle({
                    origin: [P.x, P.y, P.z],
                    originTangent: [T.x, T.y, T.z],
                    length: 0.46,
                    branches: 8,
                    radial: Math.max(5, radial - 2),
                    seed: 19 + ti * 7,
                    scale: t.panicle,
                    lean: [Math.cos(t.angle) * 0.12, Math.sin(t.angle) * 0.12],
                }),
            );
        }
    });

    /* --- Main Panicle (leans forward-right into open space away from flag leaf) --- */
    main.getPointAt(1, P);
    main.getTangentAt(1, T).normalize();
    panicles.unshift(
        buildPanicle({
            origin: [P.x, P.y, P.z],
            originTangent: [T.x, T.y, T.z],
            length: 0.56,
            branches: 11,
            radial,
            seed: 5,
            scale: 1,
            lean: [0.1, 0.04],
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
