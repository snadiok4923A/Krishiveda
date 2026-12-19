import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import {
    EffectComposer,
    Bloom,
    Vignette,
    Noise,
    ChromaticAberration,
} from "@react-three/postprocessing";
import { Effect, EffectAttribute, BlendFunction } from "postprocessing";
import { FIELD_FOCUS } from "./shaders/fieldGlsl";
import CameraRig, { rigState } from "./CameraRig";
import Atmosphere from "./Atmosphere";
import FieldBackdrop from "./FieldBackdrop";
import PaddyPlant from "./PaddyPlant";
import SystemNodes from "./SystemNodes";
import SoilWorld from "./SoilWorld";
import RootSystem from "./RootSystem";
import Genome from "./Genome";
import RiceGrain from "./RiceGrain";
import AnchorProjector from "./AnchorProjector";
import { buildRootSystem } from "./geometry/roots";
import { plantU } from "./materials";
import { updateEnv } from "../lib/env";
import { WIND, PLANT_MATURE } from "../data/camera";
import { sampleTrack } from "../lib/math";
import { scroll } from "../lib/scroll";

/**
 * The whole 3D layer.
 *
 * One driver (`Frame`) pushes the scroll position into the shared uniform
 * blocks; every other component then reads those uniforms or `scroll.p`
 * directly. Nothing animates on its own clock, which is what makes the journey
 * reverse exactly when the page is scrolled back up.
 */

function Frame({ onReady }) {
    const gl = useThree((s) => s.gl);
    const painted = useRef(0);
    useFrame((state) => {
        const p = scroll.p;
        updateEnv(p, state.clock.elapsedTime);
        plantU.uWind.value = sampleTrack(WIND, p);
        plantU.uMature.value = sampleTrack(PLANT_MATURE, p);
        /* drawing-buffer height keeps point sizes stable through the FOV moves */
        plantU.uViewH.value = gl.domElement.height || 1080;
        /* shaders compile on the first render; three frames in, the field is really there */
        if (painted.current < 4) {
            painted.current += 1;
            if (painted.current === 4 && onReady) onReady();
        }
    }, -2);
    return null;
}

function Scene({ profile, onReady }) {
    /* the root system is shared: it is drawn, it feeds the nutrient paths, and it
     supplies the actual root hairs that curl into the double helix */
    const roots = useMemo(
        () =>
            buildRootSystem({
                tubes: profile.rootTubes,
                strands: profile.rootStrands,
                radial: profile.tier === "low" ? 4 : 5,
            }),
        [profile],
    );

    return (
        <>
            <Frame onReady={onReady} />
            <CameraRig mobile={profile.isMobile} />
            <Atmosphere profile={profile} />
            <SoilWorld profile={profile} />
            <PaddyPlant profile={profile}>
                <FieldBackdrop profile={profile} />
                <RootSystem profile={profile} roots={roots} />
                <Genome profile={profile} roots={roots} />
                <RiceGrain profile={profile} />
            </PaddyPlant>
            <SystemNodes />
            <AnchorProjector roots={roots} />
        </>
    );
}

function Post({ profile, degraded }) {
    const post = profile.post;
    const bloom = post.bloom;
    const focus = useMemo(() => new Effect("FieldFocus", FIELD_FOCUS, {
        attributes: EffectAttribute.DEPTH | EffectAttribute.CONVOLUTION,
        blendFunction: BlendFunction.NORMAL,
        uniforms: new Map([
            ["focusDistance", new THREE.Uniform(0)],
            ["softness", new THREE.Uniform(0)],
        ]),
    }), []);
    useEffect(() => () => focus.dispose(), [focus]);
    useFrame(({ camera }) => {
        focus.uniforms.get("focusDistance").value = rigState.focus;
        focus.uniforms.get("softness").value = camera.position.y < 0
            ? -0.95 * (1 - THREE.MathUtils.smoothstep(scroll.p, 0.674, 0.72))
            : THREE.MathUtils.smoothstep(camera.position.y, 0, 0.46);
    });
    return (
        <EffectComposer multisampling={degraded ? 0 : profile.tier === "low" ? 2 : 4} enableNormalPass={false}>
            <primitive object={focus} />
            {bloom ? (
                <Bloom
                    intensity={degraded ? 0.18 : 0.26}
                    luminanceThreshold={0.55}
                    luminanceSmoothing={0.4}
                    radius={0.65}
                    mipmapBlur
                />
            ) : null}
            {post.ca && !degraded ? (
                <ChromaticAberration
                    offset={[0.0004, 0.0006]}
                    radialModulation
                    modulationOffset={0.4}
                />
            ) : null}
            <Vignette offset={0.42} darkness={0.34} />
            <Noise opacity={0.018} premultiply />
        </EffectComposer>
    );
}

export default function Experience({ profile, onReady }) {
    const [degraded, setDegraded] = useState(false);

    return (
        <Canvas
            dpr={profile.dpr}
            frameloop="always"
            camera={{
                fov: 33,
                near: 0.02,
                far: 140,
                position: [0.62, 1.3, 3.3],
            }}
            gl={{
                antialias: profile.tier !== "low",
                alpha: false,
                powerPreference: "high-performance",
                stencil: false,
                depth: true,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 0.98,
            }}
            onCreated={({ gl, scene }) => {
                gl.setClearColor("#050806", 1);
                scene.matrixWorldAutoUpdate = true;
            }}
        >
            <PerformanceMonitor
                bounds={() => [46, 61]}
                flipflops={3}
                onFallback={() => setDegraded(true)}
            />
            <Scene profile={profile} onReady={onReady} />
            <Post profile={profile} degraded={degraded} />
        </Canvas>
    );
}
