import * as THREE from "three";
import { buildTaperedTube, mergeGeometries, curveFrom } from "./tube";
import { makeRng } from "../../lib/math";

/**
 * One authentic rice spikelet / grain:
 * Features a narrow sterile lemma collar base, a plump boat-like body with lateral compression,
 * and a distinct apiculus tip.
 */
export function buildGrainGeometry({ segments = 12, rings = 16 } = {}) {
    const pts = [];
    for (let i = 0; i <= rings; i++) {
        const t = i / rings;
        /* Authentic rice seed profile: narrow pedicel base, plump asymmetric hull, sharp apiculus */
        let r = 0;
        if (t < 0.08) {
            /* Sterile glumes / pedicel attachment collar */
            r = 0.08 + (t / 0.08) * 0.14;
        } else if (t < 0.88) {
            /* Main plump lemma/palea body */
            const nt = (t - 0.08) / 0.8;
            r =
                Math.pow(Math.sin(Math.PI * Math.pow(nt, 0.72)), 0.68) * 0.44 +
                0.04;
        } else {
            /* Sharp apiculus / awn tip */
            const at = (t - 0.88) / 0.12;
            r = (1.0 - at) * 0.16 + 0.002;
        }
        pts.push(new THREE.Vector2(Math.max(r, 0.0006), t - 0.5));
    }
    const g = new THREE.LatheGeometry(pts, segments);
    /* Compressed laterally (lens-shaped cross section) */
    g.scale(1.0, 1.0, 0.62);
    return g;
}

/**
 * A rich, drooping rice panicle: main rachis, primary branches, secondary pedicel
 * branchlets, and densely clustered golden grains matching reference botanical specimens.
 */
export function buildPanicle({
    origin = [0, 2.0, 0],
    length = 0.58,
    branches = 12,
    radial = 6,
    seed = 3,
    scale = 1,
    lean = [0.06, -0.02],
} = {}) {
    const rng = makeRng(seed);
    const [ox, oy, oz] = origin;
    const L = length * scale;

    /* Curving, arching rachis stem */
    const rachis = curveFrom([
        [ox, oy, oz],
        [ox + lean[0] * 0.28 * L, oy + L * 0.3, oz + lean[1] * 0.28 * L],
        [ox + lean[0] * 0.75 * L, oy + L * 0.62, oz + lean[1] * 0.75 * L],
        [ox + lean[0] * 1.45 * L, oy + L * 0.88, oz + lean[1] * 1.45 * L],
    ]);

    const stems = [
        buildTaperedTube(rachis, {
            samples: 24,
            radial,
            radius: (t) => (0.0088 - 0.0048 * t) * scale,
        }),
    ];

    const matrices = [];
    const rands = [];
    const up = new THREE.Vector3(0, 1, 0);
    const P = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();

    for (let b = 0; b < branches; b++) {
        const ft = 0.08 + (b / branches) * 0.88;
        rachis.getPointAt(ft, P);
        const a = b * 2.399 + rng() * 0.4;
        const load = 0.4 + ft * 0.55;
        const blen = L * (0.45 - ft * 0.18) * (0.88 + rng() * 0.25);
        const ex = Math.cos(a) * blen;
        const ez = Math.sin(a) * blen;

        const branch = curveFrom([
            [P.x, P.y, P.z],
            [
                P.x + ex * 0.38,
                P.y + blen * (0.48 - load * 0.35),
                P.z + ez * 0.38,
            ],
            [
                P.x + ex * 0.76,
                P.y + blen * (0.4 - load * 0.82),
                P.z + ez * 0.76,
            ],
            [P.x + ex, P.y + blen * (0.18 - load * 1.3), P.z + ez],
        ]);

        stems.push(
            buildTaperedTube(branch, {
                samples: 12,
                radial: Math.max(4, radial - 2),
                radius: (t) => (0.0042 - 0.0022 * t) * scale,
            }),
        );

        /* Dense cluster of 7 to 11 grains per branch in alternate overlapping positions */
        const grains = 7 + Math.floor(rng() * 5);
        for (let i = 0; i < grains; i++) {
            const gt = 0.12 + (i / grains) * 0.86;
            branch.getPointAt(Math.min(gt, 1), P);
            branch.getTangentAt(Math.min(gt + 0.02, 1), dir);

            /* Alternate left/right offset from branch with delicate pedicel tilt */
            const side = (i % 2 === 0 ? 1 : -1) * (0.28 + rng() * 0.25);
            const perpX = -Math.sin(a) * side * 0.012 * scale;
            const perpZ = Math.cos(a) * side * 0.012 * scale;
            const grainPos = new THREE.Vector3(
                P.x + perpX,
                P.y - 0.004 * scale,
                P.z + perpZ,
            );

            /* Grains hang outward and downward along gravity and branch flow */
            dir.set(
                dir.x * 0.55 + Math.cos(a + side) * 0.45,
                dir.y * 0.75 - 0.55,
                dir.z * 0.55 + Math.sin(a + side) * 0.45,
            );
            dir.normalize();
            q.setFromUnitVectors(up, dir);

            const gl = (0.054 + rng() * 0.014) * scale;
            s.set(gl * 0.34, gl, gl * 0.34);
            const m = new THREE.Matrix4().compose(grainPos, q.clone(), s);
            matrices.push(m);
            rands.push(rng());
        }
    }

    const stemGeom = mergeGeometries(stems);
    stems.forEach((g) => g.dispose());

    const instanceMatrix = new Float32Array(matrices.length * 16);
    matrices.forEach((m, i) => m.toArray(instanceMatrix, i * 16));

    return {
        stems: stemGeom,
        instanceMatrix,
        rand: new Float32Array(rands),
        count: matrices.length,
        tip: rachis.getPointAt(1).toArray(),
    };
}
