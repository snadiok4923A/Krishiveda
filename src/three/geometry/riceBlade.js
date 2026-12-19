import * as THREE from "three";
import { addConstAttribute } from "./tube";
import { smoothstep } from "../../lib/math";

/**
 * The angle from vertical increases along the blade. Integrating its tangent
 * keeps a curved leaf the same length as an upright one. The base folds around
 * the stem, then opens into two slightly cupped sides with a narrow midrib.
 */
export function buildRiceBlade({
    origin, angle, length, width, pitch, bend, twist, phase, age, segments, simple = false, spine = null, roll = 0,
}) {
    const positions = [];
    const uvs = [];
    const indices = [];
    const sides = simple ? [-1, 1] : [-1, -0.55, -0.1, 0, 0.1, 0.55, 1];
    const cols = sides.length;
    const center = origin.clone();
    const axis = new THREE.Vector3();
    const across = new THREE.Vector3();
    const face = new THREE.Vector3();
    const point = new THREE.Vector3();

    // Transport the width axis down the curved blade, including drooping
    // tips where a world-up cross product would flip the leaf over.
    const frame = new THREE.Vector3(Math.cos(roll), 0, Math.sin(roll));
    const turn = new THREE.Quaternion();
    const prior = new THREE.Vector3();
    function tangent(t) {
        if (spine) {
            spine.getPointAt(t, center);
            spine.getTangentAt(t, axis);
            if (t === 0) frame.projectOnPlane(axis).normalize();
            else frame.applyQuaternion(turn.setFromUnitVectors(prior, axis));
            prior.copy(axis);
            across.copy(frame);
            return;
        }
        const tilt = pitch + bend * (0.4 * t + 0.6 * t * t);
        const yaw = angle + 0.15 * t * Math.sin(phase + t * 4);
        const horizontal = Math.sin(tilt);
        axis.set(Math.cos(yaw) * horizontal, Math.cos(tilt), Math.sin(yaw) * horizontal);
        across.set(-Math.sin(yaw), 0, Math.cos(yaw));
    }

    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        if (i > 0 && !spine) {
            tangent((i - 0.5) / segments);
            center.addScaledVector(axis, length / segments);
        }
        tangent(t);
        across.applyAxisAngle(axis, twist * t + 0.12 * Math.sin(phase + t * 6) * t);
        face.crossVectors(across, axis);

        const open = smoothstep(0, 0.16, t);
        const taper = spine
            ? Math.pow(Math.max(0, 1 - Math.pow(t, 2.6)), 0.88)
            : (1 - 0.14 * t) * (1 - Math.pow(t, 3.2));
        const w = width * (0.53 + 0.47 * open) * Math.max(0.003, taper);
        const fold = 0.16 + 0.5 * (1 - open) + 0.08 * Math.sin(phase + t * 5);
        for (let j = 0; j < cols; j++) {
            const side = sides[j];
            const ridge = side === 0 ? 0.052 : 0;
            const ripple = 0.032 * Math.sin(t * 24 + phase + side) * t;
            point.copy(center)
                .addScaledVector(across, w * side)
                .addScaledVector(face, w * ((fold + ripple) * side * side + ridge));
            positions.push(point.x, point.y, point.z);
            uvs.push(side, t);
            if (i > 0 && j > 0) {
                const a = i * cols + j;
                indices.push(a - cols - 1, a - cols, a, a - cols - 1, a, a - 1);
            }
        }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    addConstAttribute(g, "aPhase", phase);
    addConstAttribute(g, "aAge", age);
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
}
