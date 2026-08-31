import { useMemo, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { buildFieldBlades, buildGroundPlane } from "./geometry/field";
import { makeLeafMaterial, makeGroundMaterial } from "./materials";
import { instanced } from "./objects";
import { PLANT_FADE } from "../data/camera";
import { sampleTrack } from "../lib/math";
import { scroll } from "../lib/scroll";

/**
 * The paddy field around the hero plant: one instanced blade geometry for the
 * crop and a single wide sheet for the flooded ground. Everything here is
 * deliberately darker than the hero plant — fog and depth of field turn it into
 * the soft, out-of-focus field the reference frames are built on.
 */
export default function FieldBackdrop({ profile }) {
    const groundRef = useRef();

    const field = useMemo(
        () =>
            buildFieldBlades({
                count: profile.fieldBlades,
                near: profile.nearBlades,
                outer: profile.isMobile ? 12 : 15,
                segments: profile.tier === "low" ? 5 : 7,
            }),
        [profile],
    );

    const ground = useMemo(
        () =>
            buildGroundPlane({
                radius: 30,
                divisions: profile.tier === "low" ? 56 : 80,
            }),
        [profile],
    );

    const mats = useMemo(
        () => ({
            blade: makeLeafMaterial({ spec: 0.16, dry: 0.22 }),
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
        /* the crop shares the hero plant's fade; the ground survives a little
       longer because from below it is the lit ceiling of the soil world */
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
