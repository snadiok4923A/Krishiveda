import {
    ENV_UNIFORMS,
    FOG_VERT,
    FOG_FRAG,
    WIND_BEND,
    SUB_LIGHT,
    SNOISE,
} from "./common";

/* Leaf blades — hero plant (non-instanced) and the surrounding field
 * (instanced). Parallel venation, midrib ridge, waxy cuticle sheen, and translucency. */

export const LEAF_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
${WIND_BEND}
attribute float aT;
attribute float aSide;
attribute float aPhase;
attribute float aStiff;
attribute float aBase;
#ifdef USE_INSTANCING
attribute float aInstPhase;
attribute float aInstTint;
#endif
uniform float uWind;
varying float vT;
varying float vSide;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vTint;

void main() {
  vec3 pos = position;
  vec3 nrm = normal;
  float phase = aPhase;
  float tint = 1.0;
  #ifdef USE_INSTANCING
    phase += aInstPhase;
    tint = aInstTint;
  #endif

  /* Wind bend + multi-harmonic leaf flutter */
  pos.xz += windBend(aBase, uWind, uTime);
  float t2 = aT * aT;
  float sway = sin(uTime * 1.25 + phase + aT * 2.2) * 0.60
             + sin(uTime * 2.45 + phase * 1.9 + aT * 3.6) * 0.28;
  float amp = uWind * aStiff * 1.6;
  pos.x += sway * t2 * amp * 0.85;
  pos.z += sway * t2 * amp * 0.42;
  pos.y -= abs(sway) * t2 * amp * 0.28;

  vec4 local = vec4(pos, 1.0);
  #ifdef USE_INSTANCING
    local = instanceMatrix * local;
    nrm = mat3(instanceMatrix) * nrm;
  #endif
  vec4 world = modelMatrix * local;

  vT = aT;
  vSide = aSide;
  vUv = uv;
  vTint = tint;
  vNrm = normalize(mat3(modelMatrix) * nrm);
  vWorld = world.xyz;

  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const LEAF_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${SUB_LIGHT}
${SNOISE}
uniform vec3 uColorDeep;
uniform vec3 uColorLight;
uniform vec3 uColorEdge;
uniform vec3 uColorSss;
uniform float uFade;
uniform float uSpec;
uniform float uDry;
varying float vT;
varying float vSide;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vTint;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  /* Distance across blade from center midrib (0.0 at center, 1.0 at edge) */
  float dMid = abs(vUv.x - 0.5) * 2.0;

  /* ── 3D Micro-Rib Normal Perturbation along Veins ── */
  /* Vein normal deflection gives physical depth to the longitudinal striations */
  float veinWave = sin(dMid * 37.699);
  float midribCrease = (vUv.x - 0.5) * smoothstep(0.12, 0.0, abs(vUv.x - 0.5));
  vec3 tangentX = normalize(cross(vec3(0.0, 1.0, 0.0), N));
  if (length(tangentX) > 0.1) {
    N = normalize(N + tangentX * (veinWave * 0.12 + midribCrease * 0.35));
  }

  /* ── 1. Realistic Rice Leaf Color Palette (Image 1 & 2) ── */
  vec3 colBaseSheath = vec3(0.11, 0.24, 0.12); // rich emerald green sheath base
  vec3 colBladeBody  = vec3(0.24, 0.54, 0.20); // lush fresh vibrant paddy green
  vec3 colBladeSun   = vec3(0.38, 0.72, 0.25); // sunlit yellow-green
  vec3 colMidrib     = vec3(0.66, 0.86, 0.44); // pale chartreuse midrib vein
  vec3 colVeinLine   = vec3(0.44, 0.74, 0.29); // secondary parallel veins
  vec3 colMargin     = vec3(0.55, 0.82, 0.35); // crisp pale edge margin
  vec3 colDryTip     = vec3(0.65, 0.54, 0.24); // mature straw tip

  /* Vertical base-to-tip gradient */
  vec3 base = mix(colBaseSheath, colBladeBody, smoothstep(0.0, 0.45, vT));
  base = mix(base, colBladeSun, smoothstep(0.38, 0.85, vT) * 0.42);

  /* ── 2. Prominent Central Midrib (Image 1 & 4) ── */
  float midribWidth = 0.042 * (1.0 - vT * 0.42);
  float midribDist = abs(vUv.x - 0.5);
  float midribMask = 1.0 - smoothstep(0.0, midribWidth, midribDist);
  /* Midrib pale vein line + slight central crease shading */
  base = mix(base, colMidrib, midribMask * 0.74);
  base *= mix(1.0, 0.86, smoothstep(midribWidth * 0.6, midribWidth * 1.6, midribDist) * midribMask);

  /* ── 3. Longitudinal Parallel Secondary Veins (Image 1) ── */
  /* 8 primary parallel veins running down each half of the blade */
  float parallelVeins = cos(dMid * 37.699);
  float veinStripe = smoothstep(0.32, 0.82, parallelVeins);
  base = mix(base, colVeinLine, veinStripe * 0.26 * (1.0 - midribMask));

  /* Micro longitudinal cellular striations & chloroplast mottling */
  float microFibres = 0.5 + 0.5 * sin(dMid * 125.66);
  float mottle = snoise(vWorld * 24.0) * 0.5 + 0.5;
  base *= 0.93 + 0.12 * microFibres;
  base *= 0.94 + 0.10 * mottle;

  /* ── 4. Pale Blade Margin / Edges ── */
  float edgeMask = smoothstep(0.84, 1.0, dMid);
  base = mix(base, colMargin, edgeMask * 0.45);

  /* ── 5. Mature Natural Tip Warmth ── */
  float tipDry = smoothstep(0.82, 1.0, vT) * (0.28 + uDry * 0.5);
  base = mix(base, colDryTip, tipDry);

  /* ── Environmental Lighting Integration ── */
  float ndl = dot(N, L);
  float wrap = clamp((ndl + 0.42) / 1.42, 0.0, 1.0);
  /* Subsurface transmission: bright glowing translucency when backlit (Image 2 & 3) */
  float trans = pow(clamp(dot(-N, L) * 0.52 + 0.48, 0.0, 1.0), 2.5);

  /* Hemispherical environment ambient: sky radiance from above, warm earth bounce from below */
  float skyHemi = N.y * 0.5 + 0.5;
  vec3 skyAmbient = uSkyColor * skyHemi * 1.25;
  vec3 groundBounce = (uAmbient * uAmbientI * 1.2 + vec3(0.06, 0.045, 0.035)) * (1.0 - skyHemi);
  vec3 ambientTotal = skyAmbient + groundBounce;

  /* Clump self-shadowing ambient occlusion */
  float clumpAo = mix(0.68, 1.0, smoothstep(0.0, 0.38, vT)) * (0.88 + 0.12 * skyHemi);
  ambientTotal *= clumpAo;

  /* Direct filtered sunlight */
  vec3 directLight = uSunColor * uSunI * wrap * 1.12;
  vec3 lit = base * (ambientTotal + directLight);

  /* Vivid leaf translucency (Image 2 & 3 sunlit paddy glow) */
  vec3 sssColor = mix(colBladeSun, colMidrib, midribMask * 0.5);
  lit += sssColor * (uSunColor * (uSunI * trans * 0.68) + uSkyColor * trans * 0.22);

  /* Longitudinal waxy cuticle specular sheen */
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float specSharp = pow(ndh, 38.0) * uSpec * uSunI * 0.82;
  float specSoft  = pow(ndh, 9.0)  * uSpec * uSunI * 0.22;
  float fres = pow(1.0 - ndv, 3.2);

  /* Specular catches both sun glint and soft overcast sky sheen */
  vec3 col = lit + (specSharp + specSoft) * vec3(0.92, 1.0, 0.88) + uSkyColor * fres * 0.38;
  col += base * subsurfaceLight(N, V, fres);

  col *= vTint;
  col *= mix(1.0, 0.42, uDepth);
  col = mix(uFogColor, col, uFade);
  col = applyFog(col);

  gl_FragColor = vec4(col, 1.0);
}
`;
