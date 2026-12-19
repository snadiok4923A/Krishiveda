import * as THREE from "three";
import { buildTaperedTube, mergeGeometries } from "./tube";
import { makeRng } from "../../lib/math";

// A slightly flattened husk with a round heel and a narrow beak. The pedicel
// meets y=0, so changing the fill of the kernel never shifts the attachment.
export function buildGrainGeometry({ segments = 10, rings = 14 } = {}) {
    const points = [];
    for (let i = 0; i <= rings; i++) {
        const t = i / rings;
        const body = Math.sin(Math.PI * Math.pow(t, 0.95));
        const r = 0.174 * Math.pow(Math.max(body, 0), 0.68) * (1.14 - 0.34 * t);
        points.push(new THREE.Vector2(r + 0.022 * (1 - t) + 0.001, t));
    }
    const g = new THREE.LatheGeometry(points, segments);
    // A lemma and palea meet around a slightly curved, flattened grain.
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        const t = pos.getY(i);
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const hull = 1 + 0.042 * Math.cos(6 * Math.atan2(z, x));
        pos.setXYZ(i, x * hull + 0.026 * Math.sin(t * Math.PI) - 0.052 * t ** 4,
            t, z * hull * 0.76);
    }
    g.computeVertexNormals();
    // Smooth the duplicated UV seam on the lathe.
    const n = g.attributes.normal;
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    for (let j = 0; j <= rings; j++) {
        const k = segments * (rings + 1) + j;
        a.fromBufferAttribute(n, j).add(b.fromBufferAttribute(n, k)).normalize();
        n.setXYZ(j, a.x, a.y, a.z);
        n.setXYZ(k, a.x, a.y, a.z);
    }
    return g;
}

// Approximate soft contact shade once per head, in plant space. Only nearby
// kernels above each husk can block its sky light. This needs no shadow map.
function kernelExposure(centers) {
    return centers.map((p) => {
        let shade = 0;
        for (const other of centers) {
            if (other.y <= p.y) continue;
            const d2 = other.distanceToSquared(p);
            if (d2 < 0.0036) shade += (1 - d2 / 0.0036) ** 2;
        }
        return 0.58 + 0.42 / (1 + 0.8 * shade);
    });
}

export function buildPanicle({ origin, tangent, heading, radius, scale, radial, seed, branches, field }) {
    const rng = makeRng(seed);
    const forward = new THREE.Vector3(Math.cos(heading), 0, Math.sin(heading));
    const side = new THREE.Vector3(-forward.z, 0, forward.x);
    const up = new THREE.Vector3(0, 1, 0);
    const tubes = [];
    const matrices = [];
    const rand = [];
    const centers = [];
    // Give the thin branchlets a visible silhouette at low pixel densities.
    const thickness = field ? 2.3 : radial <= 5 ? 1.6 : 1.08;

    function offset(p, along, rise, lateral = 0) {
        return p.clone().addScaledVector(forward, along * scale)
            .addScaledVector(up, rise * scale).addScaledVector(side, lateral * scale);
    }

    function addTube(curve, samples, sides, start, end, widthScale = thickness) {
        // These short curves don't need Three's default 200 distance samples.
        curve.arcLengthDivisions = Math.max(5, samples * 2);
        tubes.push(buildTaperedTube(curve, {
            samples, radial: sides,
            radius: (t) => (start + (end - start) * t) * widthScale,
            capEnd: false,
        }));
        return curve;
    }

    // A single bowed rachis, tangent to the culm at the neck. The distal end
    // points down under the weight of the grain, away from the flag leaf.
    const drift = (rng() - 0.5) * 0.085;
    const bow = 0.355 + rng() * 0.115;
    const axis = addTube(new THREE.CubicBezierCurve3(
        origin,
        origin.clone().addScaledVector(tangent, 0.39 * scale),
        offset(origin, bow * 0.83, 0.33, drift),
        offset(origin, bow, -0.08 - 0.07 * rng(), drift * 1.5),
    ), field ? 9 : 28, radial, radius, 0.0011, field ? 1.45 : 1);

    const q = new THREE.Quaternion();
    const spin = new THREE.Quaternion();
    const size = new THREE.Vector3();
    const matrix = new THREE.Matrix4();

    function grain(path, t, sign, angle) {
        const start = path.getPointAt(t);
        const dir = path.getTangentAt(t);
        const branchSide = side.clone().multiplyScalar(Math.cos(angle))
            .addScaledVector(forward, Math.sin(angle));
        const splay = sign * (0.36 + 0.36 * rng());
        const length = (0.037 + 0.012 * rng()) * (0.77 + 0.23 * scale);
        dir.addScaledVector(branchSide, splay).addScaledVector(up, -0.32).normalize();
        // The field grains attach directly to the branch and include the
        // short pedicel in their length, saving one tube per kernel.
        const end = field ? start : start.clone().addScaledVector(dir, length * (sign ? 0.36 : 0.17));
        if (!field) addTube(new THREE.LineCurve3(start, end), 1, 3, 0.001, 0.00072);

        dir.addScaledVector(up, -0.32 - 0.3 * rng()).normalize();
        q.setFromUnitVectors(up, dir).multiply(spin.setFromAxisAngle(up, rng() * Math.PI));
        const girth = length * (field ? 1.85 : radial <= 5 ? 1.18 : 1);
        size.set(girth, field ? 1.48 * length : length, girth);
        centers.push(end.clone().addScaledVector(dir, length * 0.5));
        matrix.compose(end, q, size).toArray(matrices, matrices.length);
        rand.push(rng());
    }

    // Lower branches are longer and carry additional short racemes. Stagger
    // the branch bases around the axis so the hanging rows have depth.
    for (let i = 0; i < branches; i++) {
        const f = i / (branches - 1);
        const t = 0.2 + 0.71 * f + 0.018 * rng();
        const p = axis.getPointAt(t);
        const dir = axis.getTangentAt(t);
        const angle = 2.4 * i + rng() * 0.48;
        const reach = (0.145 - 0.12 * f) + 0.048 * Math.sin(angle);
        const span = (0.11 - 0.058 * f) * Math.cos(angle);
        const drop = (0.19 - 0.06 * f) + rng() * 0.092;
        const branch = addTube(new THREE.CubicBezierCurve3(
            p,
            offset(p, 0.031, 0, span * 0.52).addScaledVector(dir, 0.082 * scale),
            offset(p, reach * 0.92, -drop * 0.28, span * 0.94),
            offset(p, reach, -drop, span),
        ), field ? 4 : 10, field ? 3 : 4, 0.0024 * scale, 0.00095);

        const count = field ? field.kernels : Math.round(7 - 2 * f + rng());
        for (let j = 0; j < count; j++) {
            // Pin the final sample to the tip to avoid roundoff beyond the curve.
            const u = j === count - 1 ? 1 : 0.23 + 0.77 * j / (count - 1);
            grain(branch, u, j === count - 1 ? 0 : j % 2 ? 1 : -1, angle * 0.73);
        }

        const forks = field ? 0 : f < 0.46 ? 2 : f < 0.8 ? 1 : 0;
        for (let j = 0; j < forks; j++) {
            const sign = j ? 1 : -1;
            const start = branch.getPointAt(0.2 + 0.24 * j);
            const spread = 0.046 * sign;
            const fork = addTube(new THREE.QuadraticBezierCurve3(
                start, offset(start, 0.034, -0.023, spread),
                offset(start, 0.049, -0.108 - 0.036 * rng(), spread * 1.15),
            ), 5, 3, 0.0014, 0.0008);
            grain(fork, 0.39, sign, angle);
            grain(fork, 0.69, -sign, angle);
            grain(fork, 1, 0, angle);
        }
    }
    grain(axis, 1, 0, 0);

    const stems = mergeGeometries(tubes);
    tubes.forEach((g) => g.dispose());
    return {
        stems, instanceMatrix: matrices, rand, count: rand.length,
        exposure: kernelExposure(centers), tip: axis.getPointAt(1).toArray(),
    };
}
