import * as THREE from "three";
import { buildTaperedTube, mergeGeometries, curveFrom } from "./tube";
import { makeRng } from "../../lib/math";

/**
 * One authentic rice spikelet / grain:
 * Rooted at local (0, 0, 0) at the pedicel collar, expanding into a plump boat-like
 * hull with lateral compression, and tapering to a pointed apiculus tip at (0, 1, 0).
 */
export function buildGrainGeometry({ segments = 10, rings = 14 } = {}) {
    const pts = [];
    for (let i = 0; i <= rings; i++) {
        const t = i / rings;
        /* Authentic rice seed profile from collar (0.0) to apiculus (1.0) */
        let r = 0;
        if (t < 0.08) {
            /* Pedicel attachment collar / sterile glumes */
            r = 0.05 + (t / 0.08) * 0.15;
        } else if (t < 0.88) {
            /* Main plump lemma/palea body */
            const nt = (t - 0.08) / 0.8;
            r =
                Math.pow(Math.sin(Math.PI * Math.pow(nt, 0.72)), 0.65) * 0.44 +
                0.04;
        } else {
            /* Sharp apiculus / awn tip */
            const at = (t - 0.88) / 0.12;
            r = (1.0 - at) * 0.16 + 0.002;
        }
        pts.push(new THREE.Vector2(Math.max(r, 0.0006), t));
    }
    const g = new THREE.LatheGeometry(pts, segments);
    /* Compressed laterally (lens-shaped cross section) */
    g.scale(1.0, 1.0, 0.62);
    return g;
}

/**
 * A continuous, structurally authentic rice panicle adhering to botanical hierarchy:
 * MAIN STEM (Culm)
 * → PANICLE AXIS (Rachis - seamless C1 continuous extension of culm apex)
 * → PRIMARY BRANCHES (Smooth organic emergence fanning outward into free air)
 * → FINE SECONDARY BRANCHLETS (Rachillae)
 * → DELICATE GRAIN PEDICELS (Stalks)
 * → RICE GRAINS
 *
 * Branches strictly fan outward away from the culm and leaves, eliminating all intersections.
 */
export function buildPanicle({
    origin = [0, 2.0, 0],
    originTangent = [0, 1, 0],
    length = 0.58,
    branches = 10,
    radial = 6,
    seed = 3,
    scale = 1,
    lean = [0.06, -0.02],
} = {}) {
    const rng = makeRng(seed);
    const [ox, oy, oz] = origin;
    const [tx, ty, tz] = originTangent;
    const L = length * scale;

    /* Main drooping azimuth angle */
    const panicleAzimuth = Math.atan2(lean[1], lean[0]);

    /* 1. Main Rachis: Smooth C1 continuation of the culm's top tangent into a drooping arch */
    const rachis = curveFrom([
        [ox, oy, oz],
        [
            ox + tx * 0.28 * L + lean[0] * 0.15 * L,
            oy + ty * 0.28 * L,
            oz + tz * 0.28 * L + lean[1] * 0.15 * L,
        ],
        [
            ox + tx * 0.62 * L + lean[0] * 0.65 * L,
            oy + ty * 0.52 * L - 0.04 * L,
            oz + tz * 0.62 * L + lean[1] * 0.65 * L,
        ],
        [
            ox + tx * 0.9 * L + lean[0] * 1.35 * L,
            oy + ty * 0.68 * L - 0.2 * L,
            oz + tz * 0.9 * L + lean[1] * 1.35 * L,
        ],
    ]);

    /* Rachis radius: starts seamlessly matching culm collar and tapers to a slender rounded tip */
    const stems = [
        buildTaperedTube(rachis, {
            samples: 32,
            radial,
            radius: (t) =>
                (0.0075 * Math.pow(1.0 - t * 0.72, 0.85) + 0.0018) * scale,
            capEnd: true,
            capStart: false,
        }),
    ];

    const matrices = [];
    const rands = [];
    const up = new THREE.Vector3(0, 1, 0);
    const P = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();

    /* Helper to spawn a fine pedicel stalk and attach a grain at its tip */
    const createPedicelAndGrain = (
        originCurve,
        tOnCurve,
        sideAngle,
        azAngle,
    ) => {
        const Pparent = new THREE.Vector3();
        const parentTan = new THREE.Vector3();
        originCurve.getPointAt(Math.min(tOnCurve, 1.0), Pparent);
        originCurve.getTangentAt(Math.min(tOnCurve + 0.02, 1.0), parentTan);

        /* Outward lateral divergence vector */
        const perpX = -Math.sin(azAngle) * Math.cos(sideAngle);
        const perpZ = Math.cos(azAngle) * Math.cos(sideAngle);
        const pedicelLen = (0.018 + rng() * 0.012) * scale;

        /* Natural curved pedicel trajectory */
        const Pmid = new THREE.Vector3(
            Pparent.x + (parentTan.x * 0.35 + perpX * 0.65) * pedicelLen * 0.5,
            Pparent.y + (parentTan.y * 0.35 - 0.32) * pedicelLen * 0.5,
            Pparent.z + (parentTan.z * 0.35 + perpZ * 0.65) * pedicelLen * 0.5,
        );

        const Ptip = new THREE.Vector3(
            Pparent.x + (parentTan.x * 0.45 + perpX * 0.75) * pedicelLen,
            Pparent.y + (parentTan.y * 0.45 - 0.68) * pedicelLen,
            Pparent.z + (parentTan.z * 0.45 + perpZ * 0.75) * pedicelLen,
        );

        /* Slender pedicel tube with continuous smooth taper and rounded cap */
        const pedicelCurve = curveFrom([
            [Pparent.x, Pparent.y, Pparent.z],
            [Pmid.x, Pmid.y, Pmid.z],
            [Ptip.x, Ptip.y, Ptip.z],
        ]);

        stems.push(
            buildTaperedTube(pedicelCurve, {
                samples: 6,
                radial: 4,
                radius: (u) => (0.0016 * (1.0 - 0.42 * u) + 0.0006) * scale,
                capEnd: true,
            }),
        );

        /* Orient grain following pedicel exit tangent with graceful droop */
        pedicelCurve.getTangentAt(1.0, dir);
        dir.set(
            dir.x * 0.65 + perpX * 0.35,
            dir.y * 0.75 - 0.52,
            dir.z * 0.65 + perpZ * 0.35,
        );
        dir.normalize();
        q.setFromUnitVectors(up, dir);

        const gl = (0.05 + rng() * 0.012) * scale;
        s.set(gl * 0.34, gl, gl * 0.34);
        const m = new THREE.Matrix4().compose(Ptip.clone(), q.clone(), s);
        matrices.push(m);
        rands.push(rng());
    };

    /* 2. Primary Panicle Branches → Secondary Branchlets → Pedicels → Grains */
    for (let b = 0; b < branches; b++) {
        const ft = 0.1 + (b / branches) * 0.86;
        rachis.getPointAt(ft, P);

        /* Fan outward in a 140° arc facing the open drooping flank (never backwards through culm or leaves) */
        const fanOffset =
            (b / (branches - 1) - 0.5) * 2.2 + (rng() - 0.5) * 0.25;
        const a = panicleAzimuth + fanOffset;

        const load = 0.4 + ft * 0.52;
        const blen = L * (0.45 - ft * 0.16) * (0.9 + rng() * 0.2);
        const ex = Math.cos(a) * blen;
        const ez = Math.sin(a) * blen;

        /* Primary branch curve: natural outward curve into free air */
        const primaryCurve = curveFrom([
            [P.x, P.y, P.z],
            [
                P.x + ex * 0.36,
                P.y + blen * (0.46 - load * 0.3),
                P.z + ez * 0.36,
            ],
            [
                P.x + ex * 0.74,
                P.y + blen * (0.36 - load * 0.75),
                P.z + ez * 0.74,
            ],
            [P.x + ex, P.y + blen * (0.15 - load * 1.2), P.z + ez],
        ]);

        /* Primary branch tube with tapered rounded end */
        stems.push(
            buildTaperedTube(primaryCurve, {
                samples: 16,
                radial: Math.max(4, radial - 2),
                radius: (t) =>
                    (0.0036 * Math.pow(1.0 - t * 0.65, 0.8) + 0.0012) * scale,
                capEnd: true,
            }),
        );

        /* 3. Fine Secondary Branchlets (Rachillae) */
        const secBranchletCount = ft < 0.65 ? 2 + (rng() > 0.4 ? 1 : 0) : 1;
        for (let sbi = 0; sbi < secBranchletCount; sbi++) {
            const sbt = 0.22 + sbi * 0.24 + rng() * 0.08;
            const PsecStart = new THREE.Vector3();
            const primaryTan = new THREE.Vector3();
            primaryCurve.getPointAt(Math.min(sbt, 0.85), PsecStart);
            primaryCurve.getTangentAt(Math.min(sbt + 0.02, 0.85), primaryTan);

            const secSide = (sbi % 2 === 0 ? 1 : -1) * (0.45 + rng() * 0.35);
            const secPerpX = -Math.sin(a) * secSide;
            const secPerpZ = Math.cos(a) * secSide;
            const secLen = blen * (0.38 + rng() * 0.18);

            /* Secondary branchlet curve */
            const secCurve = curveFrom([
                [PsecStart.x, PsecStart.y, PsecStart.z],
                [
                    PsecStart.x +
                        (primaryTan.x * 0.5 + secPerpX * 0.5) * secLen * 0.5,
                    PsecStart.y + (primaryTan.y * 0.5 - 0.25) * secLen * 0.5,
                    PsecStart.z +
                        (primaryTan.z * 0.5 + secPerpZ * 0.5) * secLen * 0.5,
                ],
                [
                    PsecStart.x +
                        (primaryTan.x * 0.6 + secPerpX * 0.7) * secLen,
                    PsecStart.y + (primaryTan.y * 0.6 - 0.6) * secLen,
                    PsecStart.z +
                        (primaryTan.z * 0.6 + secPerpZ * 0.7) * secLen,
                ],
            ]);

            stems.push(
                buildTaperedTube(secCurve, {
                    samples: 10,
                    radial: 4,
                    radius: (u) =>
                        (0.0018 * Math.pow(1.0 - u * 0.6, 0.8) + 0.0008) *
                        scale,
                    capEnd: true,
                }),
            );

            /* Grains on secondary branchlet */
            const grainsOnSec = 2 + Math.floor(rng() * 2);
            for (let gi = 0; gi < grainsOnSec; gi++) {
                const gt =
                    0.3 + (gi / grainsOnSec) * 0.65 + (rng() - 0.5) * 0.1;
                const sideAng = (gi % 2 === 0 ? 1 : -1) * (0.6 + rng() * 0.4);
                createPedicelAndGrain(secCurve, gt, sideAng, a);
            }
        }

        /* 4. Distal / Terminal Grains along upper Primary Branch */
        const distalGrains = 3 + Math.floor(rng() * 3);
        for (let di = 0; di < distalGrains; di++) {
            const dt = 0.55 + (di / distalGrains) * 0.42 + (rng() - 0.5) * 0.08;
            const sideAng = (di % 2 === 0 ? 1 : -1) * (0.55 + rng() * 0.45);
            createPedicelAndGrain(primaryCurve, dt, sideAng, a);
        }
    }

    /* 5. Terminal Grain at the Very Apex of the Main Rachis */
    createPedicelAndGrain(rachis, 0.98, 0.2, panicleAzimuth);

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
