import { useMemo, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { buildFieldBlades, buildGroundPlane } from "./geometry/field";
import { makeLeafMaterial, makeGroundMaterial } from "./materials";
import { instanced } from "./objects";
import { PLANT_FADE } from "../data/camera";
import { sampleTrack } from "../lib/math";
import { scroll } from "../lib/scroll";

/**
 * The surrounding paddy field: instanced multi-blade botanical hill clumps
 * creating a realistic, dense, natural agricultural landscape around the hero plant.
 */
export default function FieldBackdrop({ profile }) {
    const groundRef = useRef();

    const field = useMemo(
        () =>
            buildFieldBlades({
                count: profile.fieldBlades,
                near: profile.nearBlades,
                outer: profile.isMobile ? 14 : 20,
                segments:
                    profile.tier === "low"
                        ? 8
                        : profile.tier === "mid"
                          ? 12
                          : 16,
            }),
        [profile],
    );

    const ground = useMemo(
        () =>
            buildGroundPlane({
                radius: 32,
                divisions: profile.tier === "low" ? 56 : 80,
            }),
        [profile],
    );

    const mats = useMemo(
        () => ({
            blade: makeLeafMaterial({ spec: 0.18, dry: 0.15 }),
            ground: makeGroundMaterial(),
        }),
        [],
    );

    const blades = useMemo(
        () =>
            instanced(field.geometry, mats.blade, field.matrix, field.count, {
                aInstPhase: field.phase,
                aInstTint: field.tint,
            }),
        [field, mats],
    );

    useEffect(
        () => () => {
            field.geometry.dispose();
            ground.dispose();
            mats.blade.dispose();
            mats.ground.dispose();
        },
        [field, ground, mats],
    );

    useFrame(() => {
        const p = scroll.p;
        blades.visible = sampleTrack(PLANT_FADE, p) > 0.01;
        groundRef.current.visible = p < 0.88;
    });

    return (
        <group>
            <primitive object={blades} />
            <mesh
                ref={groundRef}
                geometry={ground}
                material={mats.ground}
                position={[0, 0, 0]}
            />
        </group>
    );
}
