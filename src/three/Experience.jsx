import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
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
import SoilWorld from "./SoilWorld";
import RootSystem from "./RootSystem";
import Genome from "./Genome";
import RiceGrain from "./RiceGrain";
import AnchorProjector from "./AnchorProjector";
import { buildRootSystem } from "./geometry/roots";
import { plantU } from "./materials";
import { envU, updateEnv } from "../lib/env";
import { WIND, PLANT_MATURE } from "../data/camera";
import { sampleTrack } from "../lib/math";
import { scroll } from "../lib/scroll";

// Draw the descent, uptake, embryo close-up and final grain with the real camera
// while the loader covers the canvas. Hidden meshes otherwise upload their
// buffers and link their shaders on the first scroll. Only the 3D scene
// samples these positions, so the page, chapter and labels stay at the top.
const WARMUP = [0, 0.49, 0.605, 0.895, 0.97];

function Frame({ onReady }) {
    const gl = useThree((s) => s.gl);
    const frame = useRef(0);
    useFrame((state) => {
        const p = WARMUP[frame.current] ?? scroll.p;
        updateEnv(p, state.clock.elapsedTime);
        plantU.uWind.value = sampleTrack(WIND, p);
        plantU.uMature.value = sampleTrack(PLANT_MATURE, p);
        /* drawing-buffer height keeps point sizes stable through the FOV moves */
        plantU.uViewH.value = gl.domElement.height || 1080;
        // One complete frame at the real scroll position before revealing it.
        if (frame.current <= WARMUP.length + 1) {
            if (frame.current === WARMUP.length + 1) onReady?.();
            frame.current += 1;
        }
    }, -2);
    return null;
}

function Scene({ profile, onReady }) {
    const embryo = useMemo(() => ({ active: false, centre: new THREE.Vector3(), tilt: 0, scale: 1 }), []);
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
                <Genome profile={profile} roots={roots} embryo={embryo} />
            </PaddyPlant>
            <RiceGrain profile={profile} embryo={embryo} />
            <AnchorProjector roots={roots} />
        </>
    );
}

function Post({ profile }) {
    // Changing multisampling disposes the live composer and its render targets.
    // Pick it once per device profile, capped by the GPU's sample count.
    const maxSamples = useThree((state) => state.gl.capabilities.maxSamples);
    const samples = Math.min(profile.tier === "low" ? 2 : 4, maxSamples);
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
            ? -0.95 * (1 - THREE.MathUtils.smoothstep(envU.uProgress.value, 0.674, 0.72))
            : THREE.MathUtils.smoothstep(camera.position.y, 0, 0.46);
    });
    return (
        <EffectComposer multisampling={samples} enableNormalPass={false}>
            <primitive object={focus} />
            {bloom ? (
                <Bloom
                    intensity={0.26}
                    luminanceThreshold={0.55}
                    luminanceSmoothing={0.4}
                    radius={0.65}
                    mipmapBlur
                />
            ) : null}
            {post.ca ? (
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
    return (
        <Canvas
            dpr={profile.dpr}
            resize={{ scroll: false }}
            frameloop="always"
            camera={{
                fov: 33,
                near: 0.02,
                far: 140,
                position: [0.62, 1.3, 3.3],
            }}
            gl={{
                // Only the offscreen scene needs MSAA. The canvas gets a fullscreen pass.
                antialias: false,
                alpha: false,
                powerPreference: "high-performance",
                stencil: false,
                depth: true,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 0.98,
            }}
            onCreated={({ gl, scene }) => {
                gl.setClearColor("#000000", 1);
                scene.matrixWorldAutoUpdate = true;
            }}
        >
            <Scene profile={profile} onReady={onReady} />
            <Post profile={profile} />
        </Canvas>
    );
}
