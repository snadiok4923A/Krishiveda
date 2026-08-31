import * as THREE from "three";

/**
 * A tube with a per-sample radius (three's TubeGeometry can't taper).
 * Used for the culm, tillers, panicle branches and every root strand.
 * Includes smooth rounded end caps so no stem or branch ever has an open, flat,
 * or chopped-off edge.
 *
 * Adds `aT` (0 → 1 along the length) so shaders can drive sap flow, fade and
 * thickness-based shading.
 */
export function buildTaperedTube(
    curve,
    {
        samples = 32,
        radial = 7,
        radius = () => 0.02,
        capStart = false,
        capEnd = true,
    } = {},
) {
    const frames = curve.computeFrenetFrames(samples, false);
    const positions = [];
    const normals = [];
    const uvs = [];
    const aT = [];

    const P = new THREE.Vector3();
    const N = new THREE.Vector3();
    const B = new THREE.Vector3();
    const T = new THREE.Vector3();
    const v = new THREE.Vector3();

    for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        curve.getPointAt(Math.min(t, 1), P);
        N.copy(frames.normals[Math.min(i, samples - 1)]);
        B.copy(frames.binormals[Math.min(i, samples - 1)]);
        const r = radius(t);

        for (let j = 0; j <= radial; j++) {
            const a = (j / radial) * Math.PI * 2;
            const sin = Math.sin(a);
            const cos = -Math.cos(a);
            v.set(
                N.x * cos + B.x * sin,
                N.y * cos + B.y * sin,
                N.z * cos + B.z * sin,
            ).normalize();
            positions.push(P.x + r * v.x, P.y + r * v.y, P.z + r * v.z);
            normals.push(v.x, v.y, v.z);
            uvs.push(j / radial, t);
            aT.push(t);
        }
    }

    const indices = [];
    for (let i = 0; i < samples; i++) {
        for (let j = 0; j < radial; j++) {
            const a = (radial + 1) * i + j;
            const b = (radial + 1) * (i + 1) + j;
            const c = (radial + 1) * (i + 1) + j + 1;
            const d = (radial + 1) * i + j + 1;
            indices.push(a, b, d, b, c, d);
        }
    }

    /* Smooth rounded end-cap at the tip (t = 1) */
    if (capEnd) {
        curve.getPointAt(1.0, P);
        curve.getTangentAt(1.0, T).normalize();
        const rEnd = radius(1.0);
        /* Slightly forward-domed apex point */
        const tipPos = new THREE.Vector3(
            P.x + T.x * rEnd * 0.4,
            P.y + T.y * rEnd * 0.4,
            P.z + T.z * rEnd * 0.4,
        );

        const tipIdx = positions.length / 3;
        positions.push(tipPos.x, tipPos.y, tipPos.z);
        normals.push(T.x, T.y, T.z);
        uvs.push(0.5, 1.0);
        aT.push(1.0);

        const lastRingStart = samples * (radial + 1);
        for (let j = 0; j < radial; j++) {
            indices.push(lastRingStart + j, lastRingStart + j + 1, tipIdx);
        }
    }

    /* Smooth rounded start-cap at base (t = 0) if requested */
    if (capStart) {
        curve.getPointAt(0.0, P);
        curve.getTangentAt(0.0, T).normalize().negate();
        const rStart = radius(0.0);
        const basePos = new THREE.Vector3(
            P.x + T.x * rStart * 0.4,
            P.y + T.y * rStart * 0.4,
            P.z + T.z * rStart * 0.4,
        );

        const baseIdx = positions.length / 3;
        positions.push(basePos.x, basePos.y, basePos.z);
        normals.push(T.x, T.y, T.z);
        uvs.push(0.5, 0.0);
        aT.push(0.0);

        for (let j = 0; j < radial; j++) {
            indices.push(j + 1, j, baseIdx);
        }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    g.setAttribute("aT", new THREE.Float32BufferAttribute(aT, 1));
    g.setIndex(indices);
    return g;
}

/** Merge geometries that share the exact same attribute set. */
export function mergeGeometries(geoms) {
    const attrNames = Object.keys(geoms[0].attributes);
    let vertexCount = 0;
    let indexCount = 0;
    for (const g of geoms) {
        vertexCount += g.attributes.position.count;
        indexCount += g.index ? g.index.count : 0;
    }

    const out = new THREE.BufferGeometry();
    for (const name of attrNames) {
        const itemSize = geoms[0].attributes[name].itemSize;
        const array = new Float32Array(vertexCount * itemSize);
        let offset = 0;
        for (const g of geoms) {
            const a = g.attributes[name];
            array.set(a.array.subarray(0, a.count * itemSize), offset);
            offset += a.count * itemSize;
        }
        out.setAttribute(name, new THREE.BufferAttribute(array, itemSize));
    }

    if (indexCount) {
        const IndexArray = vertexCount > 65535 ? Uint32Array : Uint16Array;
        const indices = new IndexArray(indexCount);
        let io = 0;
        let vo = 0;
        for (const g of geoms) {
            const idx = g.index;
            for (let i = 0; i < idx.count; i++)
                indices[io + i] = idx.getX(i) + vo;
            io += idx.count;
            vo += g.attributes.position.count;
        }
        out.setIndex(new THREE.BufferAttribute(indices, 1));
    }
    return out;
}

/** Add a constant-valued attribute to a geometry (per-leaf phase, ids, …). */
export function addConstAttribute(geom, name, value) {
    const n = geom.attributes.position.count;
    const arr = new Float32Array(n);
    arr.fill(value);
    geom.setAttribute(name, new THREE.BufferAttribute(arr, 1));
    return geom;
}

/** Catmull-Rom helper from a flat list of [x,y,z] triples. */
export function curveFrom(points, tension = 0.5) {
    return new THREE.CatmullRomCurve3(
        points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
        false,
        "catmullrom",
        tension,
    );
}
