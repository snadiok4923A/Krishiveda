import * as THREE from "three";
import { buildTaperedTube, mergeGeometries, curveFrom } from "./tube";
import { buildRiceBlade } from "./riceBlade";
import { buildPanicle } from "./panicle";
import { makeRng } from "../../lib/math";

// Height, lateral spread, azimuth, relative panicle size, panicle azimuth.
// Stagger the heads in depth as well as height for the orbit past the flag leaf.
const SHOOTS = [
    [2.01, 0.055,  3.54, 1.00, -0.57],
    [1.68, 0.315,  0.08, 0.88,  0.24],
    [1.53, 0.245,  1.38, 0.77,  1.75],
    [1.82, 0.280,  2.62, 0.89,  2.81],
    [1.48, 0.385,  3.35, 0.76,  3.74],
    [1.71, 0.270,  4.45, 0.83,  4.02],
    [1.81, 0.195,  5.48, 0.84,  5.28],
    [1.06, 0.325,  0.68, 0],
    [0.93, 0.295,  2.00, 0],
    [1.12, 0.345,  3.91, 0],
    [0.86, 0.350,  5.14, 0],
];

function mergeParts(parts) {
    const merged = mergeGeometries(parts);
    parts.forEach((g) => g.dispose());
    return merged;
}

export function buildPaddyPlant({ leafSegments = 28, radial = 8, seed = 11, field = null } = {}) {
    const rng = makeRng(seed);
    const culms = [];
    const blades = [];
    const heads = [];

    SHOOTS.forEach(([h, spread, angle, scale, heading], id) => {
        // Surrounding hills use the same shoot layout and blade curves. Thin
        // the less visible tillers first and retain the full central specimen.
        if (field && !field.shoots.includes(id)) return;
        const dx = Math.cos(angle);
        const dz = Math.sin(angle);
        const foot = id === 0 ? 0 : scale ? 0.032 : 0.061;
        const skew = (rng() - 0.5) * 0.08;
        const points = [0, 0.24, 0.54, 0.8, 1].map((t) => {
            const lateral = foot + spread * t * (0.72 + 0.28 * t);
            const offset = skew * Math.sin(t * Math.PI);
            return [dx * lateral - dz * offset, h * t, dz * lateral + dx * offset];
        });
        const stem = curveFrom(points);
        const baseRadius = (field ? 1.22 : 1) * (scale ? 0.014 : 0.009) * (radial <= 5 ? 1.15 : 1) * (0.9 + 0.2 * rng());
        const radius = (t) => baseRadius * (1 - 0.58 * t);
        const nodes = scale ? [0.095, 0.265, 0.44, 0.62, 0.815] : [0.1, 0.36, 0.62, 0.87];
        culms.push(buildTaperedTube(stem, {
            radial, samples: field ? 5 : 42, capStart: !field, capEnd: !scale || (field && !field.heads.includes(id)),
            radius: (t) => {
                const swelling = nodes.some((node) => Math.abs(t - node) < 0.014);
                return radius(t) * (swelling ? 1.16 : 1);
            },
        }));

        // Two alternating ranks. Older blades bow away from the clump while
        // the short, erect flag leaf leaves room for the grain-bearing axis.
        const rank = scale ? heading + Math.PI + (rng() - 0.5) * 0.85 : angle + Math.PI;
        nodes.forEach((t, i) => {
            const age = 1 - i / (nodes.length - 1);
            const flag = scale && i === nodes.length - 1;
            const azimuth = rank + i * Math.PI + (rng() - 0.5) * 0.58;
            const origin = stem.getPointAt(t);
            const outward = new THREE.Vector3(Math.cos(azimuth), 0, Math.sin(azimuth));
            origin.addScaledVector(outward, radius(t) * 0.72);

            const size = scale ? [0.82, 1.06, 1.26, 1.02, 0.64] : [0.64, 0.91, 1.07, 0.92];
            blades.push(buildRiceBlade({
                origin, angle: azimuth, age, segments: leafSegments,
                simple: !!field,
                length: size[i] * (0.84 + 0.28 * rng()) * (field && flag ? 1.52 : 1),
                width: (field ? 1.24 : 1) * (flag ? 0.021 : 0.023) * (0.82 + 0.35 * rng()) * (radial <= 5 ? 1.16 : 1),
                pitch: (flag ? 0.16 : 0.17 + 0.22 * age) + rng() * 0.17,
                bend: flag ? 0.28 + 0.55 * rng() : 0.65 + 1.35 * age + 0.74 * rng(),
                twist: (rng() - 0.5) * 2.6,
                phase: rng() * Math.PI * 2,
            }));
        });

        if (scale && (!field || field.heads.includes(id))) {
            heads.push(buildPanicle({
                origin: stem.getPointAt(1),
                tangent: stem.getTangentAt(1),
                heading, scale, radius: radius(1), radial,
                branches: field ? field.branches : id === 0 ? 11 : 8,
                field,
                seed: seed + 37 * (id + 1),
            }));
        }
    });

    const count = heads.reduce((sum, head) => sum + head.count, 0);
    const instanceMatrix = new Float32Array(count * 16);
    const rand = new Float32Array(count);
    const exposure = new Float32Array(count);
    let offset = 0;
    for (const head of heads) {
        instanceMatrix.set(head.instanceMatrix, offset * 16);
        rand.set(head.rand, offset);
        exposure.set(head.exposure, offset);
        offset += head.count;
    }

    return {
        culms: mergeParts(culms),
        leaves: mergeParts(blades),
        panicleStems: mergeParts(heads.map((head) => head.stems)),
        grains: { instanceMatrix, rand, exposure, count },
        height: SHOOTS[0][0],
        panicleTip: heads[0].tip,
    };
}
