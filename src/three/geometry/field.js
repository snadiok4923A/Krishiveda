import * as THREE from "three";
import { buildLeafGeometry } from "./leaf";
import { addConstAttribute } from "./tube";
import { makeRng } from "../../lib/math";

/**
 * The surrounding paddy field: one blade geometry instanced into clumps around
 * the hero plant. Everything here is deliberately darker and less detailed than
 * the hero - depth of field and fog do the rest of the work.
 */
export function buildFieldBlades({
    count = 1200,
    near = 180,
    inner = 0.85,
    outer = 15,
    segments = 7,
    seed = 41,
} = {}) {
    const rng = makeRng(seed);

    const blade = buildLeafGeometry({
        length: 1,
        width: 0.03,
        segments,
        arc: 0.66,
        droop: 1.06,
        twist: 0.5,
        fold: 0.5,
        wave: 0.024,
    });
    addConstAttribute(blade, "aPhase", 0);
    addConstAttribute(blade, "aStiff", 1);
    addConstAttribute(blade, "aBase", 0);

    const total = count + near;
    const matrix = new Float32Array(total * 16);
    const phase = new Float32Array(total);
    const tint = new Float32Array(total);

    const pos = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const scl = new THREE.Vector3();
    const m = new THREE.Matrix4();

    let i = 0;
    /* clumps of 3-6 blades share a root position, the way tillers do */
    while (i < total) {
        const isNear = i >= count;
        const u = rng();
        const r = isNear
            ? 1.15 + rng() * 2.4
            : inner + (outer - inner) * Math.sqrt(u);
        const a = rng() * Math.PI * 2;
        const cx = Math.cos(a) * r;
        const cz = Math.sin(a) * r;

        const clumpScale = isNear ? 1.05 + rng() * 0.55 : 0.72 + rng() * 0.66;
        const fall = Math.min(r / outer, 1);

        const shade =
            (isNear ? 0.46 : 0.5 - 0.34 * Math.pow(fall, 0.7)) *
            (0.78 + rng() * 0.44);
        const blades = 3 + Math.floor(rng() * 4);

        for (let b = 0; b < blades && i < total; b++, i++) {
            const spread = 0.055 + rng() * 0.09;
            const ba = rng() * Math.PI * 2;
            pos.set(
                cx + Math.cos(ba) * spread,
                -0.015 - rng() * 0.03,
                cz + Math.sin(ba) * spread,
            );
            e.set(
                -(0.55 + rng() * 0.62),
                ba + (rng() - 0.5) * 0.5,
                (rng() - 0.5) * 0.4,
                "YXZ",
            );
            q.setFromEuler(e);
            const s = clumpScale * (0.82 + rng() * 0.4);
            scl.set(s * (0.85 + rng() * 0.4), s * (0.9 + rng() * 0.5), s);
            m.compose(pos, q, scl).toArray(matrix, i * 16);
            phase[i] = rng() * Math.PI * 2;
            tint[i] = shade;
        }
    }

    return { geometry: blade, matrix, phase, tint, count: total };
}

/**
 * Ground: a wide sheet of flooded paddy soil. Vertices carry `aT` as the
 * normalised radius so the shader can dissolve the rim into fog.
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

    /* Multi-frequency procedural elevation for natural agricultural ground */
    const noise = (x, z) => {
        /* Macro field undulation & tilled earth furrows */
        const n1 = Math.sin(x * 0.65) * Math.cos(z * 0.58) * 0.05;
        const n2 = Math.sin(x * 1.8 + z * 1.4) * 0.025;
        /* Soil clods and furrow ridges */
        const clods = Math.sin(x * 4.6) * Math.cos(z * 4.2) * 0.015;
        const fineClods = Math.sin(x * 9.2 + z * 8.4) * 0.008;
        /* Low depressions for water collection */
        const puddles = Math.sin(x * 0.95) * Math.cos(z * 1.15) * 0.02;
        return n1 + n2 + clods + fineClods + puddles;
    };

    for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        const z = p.getZ(i);
        const dist = Math.sqrt(x * x + z * z);
        const r = Math.min(dist / radius, 1);
        aT[i] = r;

        /* Natural height displacement tapering gracefully at the outer perimeter */
        const taper = 1.0 - Math.pow(r, 4.0);
        const height = noise(x, z) * taper - 0.018;

        p.setY(i, height);
    }

    g.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
    g.computeVertexNormals();
    return g;
}
