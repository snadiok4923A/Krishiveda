import * as THREE from "three";
import { mergeGeometries } from "./tube";

/**
 * A realistic rice leaf blade: a multi-column ribbon swept along a spine that
 * rises out of the sheath, arches gracefully, and droops under its own weight.
 * Cross section features a natural curved V-fold with a distinct raised midrib,
 * tapering to a sharp lanceolate tip.
 */
export function buildLeafGeometry({
    length = 0.95,
    width = 0.056,
    segments = 28,
    arc = 0.58,
    droop = 0.88,
    twist = 0.45,
    fold = 0.38,
    wave = 0.016,
    phase = 0,
} = {}) {
    const cols = 7;
    const positions = new Float32Array((segments + 1) * cols * 3);
    const uvs = new Float32Array((segments + 1) * cols * 2);
    const aT = new Float32Array((segments + 1) * cols);
    const aSide = new Float32Array((segments + 1) * cols);

    const spine = (t, out) => {
        /* Natural rice leaf curve: upright base rising from sheath, gentle arch, soft tip droop */
        const y =
            length *
            (arc * Math.sin(t * 1.4) - droop * Math.pow(t, 2.8) * 0.92);
        const x = Math.sin(t * 3.8 + phase) * wave * length;
        return out.set(x, y, length * t);
    };

    /* Realistic lanceolate rice blade taper profile */
    const halfWidth = (t) => {
        /* Base collar attachment is narrow, expands quickly, stays linear, tapers to sharp apex */
        const baseExpand = Math.pow(Math.min(t / 0.18, 1.0), 0.5) * 0.6 + 0.4;
        const tipTaper = Math.pow(1.0 - t, 0.45);
        return width * baseExpand * tipTaper;
    };

    const P = new THREE.Vector3();
    const P2 = new THREE.Vector3();
    const T = new THREE.Vector3();
    const S = new THREE.Vector3();
    const N = new THREE.Vector3();
    const UP = new THREE.Vector3(0, 1, 0);
    const v = new THREE.Vector3();

    let k = 0;
    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        spine(t, P);
        spine(Math.min(t + 1e-3, 1), P2);
        T.copy(P2).sub(P).normalize();
        if (T.lengthSq() < 1e-8) T.set(0, 0, 1);
        S.crossVectors(T, UP).normalize();
        if (S.lengthSq() < 1e-8) S.set(1, 0, 0);
        N.crossVectors(S, T).normalize();

        /* Gentle progressive twist along the length */
        const a = twist * t * (1.0 + 0.5 * t);
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const sx = S.x * ca + N.x * sa;
        const sy = S.y * ca + N.y * sa;
        const sz = S.z * ca + N.z * sa;
        const nx = N.x * ca - S.x * sa;
        const ny = N.y * ca - S.y * sa;
        const nz = N.z * ca - S.z * sa;

        const w = halfWidth(t);
        for (let j = 0; j < cols; j++) {
            const u = j / (cols - 1); // 0 to 1
            const side = (u - 0.5) * 2.0; // -1 to 1 (0 is midrib)
            const dAbs = Math.abs(side);

            /* Curved V-fold trough + raised central midrib ridge */
            const drop = -fold * w * (dAbs * dAbs);
            const midribLift = (1.0 - Math.min(dAbs * 3.5, 1.0)) * (w * 0.08);

            v.set(
                P.x + sx * w * side + nx * (drop + midribLift),
                P.y + sy * w * side + ny * (drop + midribLift),
                P.z + sz * w * side + nz * (drop + midribLift),
            );

            positions[k * 3 + 0] = v.x;
            positions[k * 3 + 1] = v.y;
            positions[k * 3 + 2] = v.z;
            uvs[k * 2 + 0] = u;
            uvs[k * 2 + 1] = t;
            aT[k] = t;
            aSide[k] = side;
            k++;
        }
    }

    const indices = [];
    for (let i = 0; i < segments; i++) {
        for (let j = 0; j < cols - 1; j++) {
            const a = i * cols + j;
            const b = (i + 1) * cols + j;
            const c = (i + 1) * cols + j + 1;
            const d = i * cols + j + 1;
            indices.push(a, b, d, b, c, d);
        }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    g.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
    g.setAttribute("aSide", new THREE.BufferAttribute(aSide, 1));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
}

/**
 * Build + place a set of leaves and merge them into one draw call.
 * spec: { at:[x,y,z], angle, pitch, length, width, arc, droop, twist, stiff }
 */
export function buildLeafCluster(specs, { segments = 28 } = {}) {
    const geoms = [];
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();

    specs.forEach((s, i) => {
        const g = buildLeafGeometry({
            segments,
            length: s.length,
            width: s.width,
            arc: s.arc,
            droop: s.droop,
            twist: s.twist,
            fold: s.fold ?? 0.38,
            wave: s.wave ?? 0.016,
            phase: i * 1.7,
        });
        e.set(-s.pitch, s.angle, s.roll || 0, "YXZ");
        q.setFromEuler(e);
        m.compose(
            new THREE.Vector3(s.at[0], s.at[1], s.at[2]),
            q,
            new THREE.Vector3(1, 1, 1),
        );
        g.applyMatrix4(m);

        const n = g.attributes.position.count;
        const phase = new Float32Array(n);
        const stiff = new Float32Array(n);
        const base = new Float32Array(n);
        phase.fill(i * 1.37 + (i % 3) * 0.7);
        stiff.fill(s.stiff ?? 1);
        base.fill(s.at[1]);
        g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
        g.setAttribute("aStiff", new THREE.BufferAttribute(stiff, 1));
        g.setAttribute("aBase", new THREE.BufferAttribute(base, 1));
        geoms.push(g);
    });

    const merged = mergeGeometries(geoms);
    geoms.forEach((g) => g.dispose());
    merged.computeBoundingSphere();
    return merged;
}
