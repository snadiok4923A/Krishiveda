import {
    ENV_UNIFORMS,
    FOG_VERT,
    FOG_FRAG,
    WIND_BEND,
    SUB_LIGHT,
    SNOISE,
} from "./common";

/* Leaf blades — hero plant (non-instanced) and the surrounding field
 * (instanced). Parallel venation, midrib ridge, waxy cuticle sheen, and translucency.
 * Natural agricultural photography lighting integrated with the environment. */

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

  /* 1. Base translates in lockstep with the culm sheath at its attachment height */
  pos.xz += windBend(aBase, uWind, uTime);

  /* 2. Gentle blade flutter along its own surface normal */
  float t2 = aT * aT;
  float flutter = sin(uTime * 2.2 + phase + aT * 3.0) * 0.018 * uWind * aStiff * t2;
  pos += nrm * flutter;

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
  float veinWave = sin(dMid * 37.699);
  float midribCrease = (vUv.x - 0.5) * smoothstep(0.12, 0.0, abs(vUv.x - 0.5));
  vec3 tangentX = normalize(cross(vec3(0.0, 1.0, 0.0), N));
  if (length(tangentX) > 0.1) {
    N = normalize(N + tangentX * (veinWave * 0.12 + midribCrease * 0.30));
  }

  /* ── 1. Authentic Rice/Paddy Leaf Green Palette ── */
  vec3 colBaseSheath = vec3(0.10, 0.22, 0.11); // deep natural emerald sheath
  vec3 colBladeBody  = vec3(0.19, 0.38, 0.16); // rich authentic medium paddy green
  vec3 colBladeSun   = vec3(0.30, 0.52, 0.20); // natural warm sunlit green
  vec3 colMidrib     = vec3(0.46, 0.66, 0.30); // pale olive-chartreuse midrib vein
  vec3 colVeinLine   = vec3(0.27, 0.48, 0.20); // secondary parallel veins
  vec3 colMargin     = vec3(0.34, 0.56, 0.24); // pale edge margin
  vec3 colDryTip     = vec3(0.55, 0.44, 0.22); // mature straw tip

  /* Vertical base-to-tip gradient */
  vec3 base = mix(colBaseSheath, colBladeBody, smoothstep(0.0, 0.45, vT));
  base = mix(base, colBladeSun, smoothstep(0.38, 0.85, vT) * 0.35);

  /* ── 2. Prominent Central Midrib ── */
  float midribWidth = 0.042 * (1.0 - vT * 0.42);
  float midribDist = abs(vUv.x - 0.5);
  float midribMask = 1.0 - smoothstep(0.0, midribWidth, midribDist);
  base = mix(base, colMidrib, midribMask * 0.65);
  base *= mix(1.0, 0.88, smoothstep(midribWidth * 0.6, midribWidth * 1.6, midribDist) * midribMask);

  /* ── 3. Longitudinal Parallel Secondary Veins ── */
  float parallelVeins = cos(dMid * 37.699);
  float veinStripe = smoothstep(0.32, 0.82, parallelVeins);
  base = mix(base, colVeinLine, veinStripe * 0.24 * (1.0 - midribMask));

  /* Micro longitudinal cellular striations & chloroplast mottling */
  float microFibres = 0.5 + 0.5 * sin(dMid * 125.66);
  float mottle = snoise(vWorld * 24.0) * 0.5 + 0.5;
  base *= 0.94 + 0.09 * microFibres;
  base *= 0.95 + 0.08 * mottle;

  /* ── 4. Pale Blade Margin / Edges ── */
  float edgeMask = smoothstep(0.84, 1.0, dMid);
  base = mix(base, colMargin, edgeMask * 0.35);

  /* ── 5. Mature Natural Tip Warmth ── */
  float tipDry = smoothstep(0.82, 1.0, vT) * (0.25 + uDry * 0.45);
  base = mix(base, colDryTip, tipDry);

  /* ── Environmental Lighting Integration ── */
  float ndl = dot(N, L);
  float wrap = clamp((ndl + 0.38) / 1.38, 0.0, 1.0);
  /* Subsurface transmission: subtle translucent leaf glow */
  float trans = pow(clamp(dot(-N, L) * 0.52 + 0.48, 0.0, 1.0), 2.8);

  /* Hemispherical environment ambient */
  float skyHemi = N.y * 0.5 + 0.5;
  vec3 skyAmbient = uSkyColor * skyHemi * 1.20;
  vec3 groundBounce = (uAmbient * uAmbientI * 1.15 + vec3(0.06, 0.05, 0.04)) * (1.0 - skyHemi);
  vec3 ambientTotal = skyAmbient + groundBounce;

  /* Clump self-shadowing ambient occlusion */
  float clumpAo = mix(0.72, 1.0, smoothstep(0.0, 0.38, vT)) * (0.88 + 0.12 * skyHemi);
  ambientTotal *= clumpAo;

  /* Safe soft ambient floor so details remain visible in deep shade without glowing */
  ambientTotal = max(ambientTotal, vec3(0.14, 0.20, 0.13));

  /* Direct filtered sunlight matching the environment */
  vec3 directLight = uSunColor * uSunI * wrap * 0.92;
  vec3 lit = base * (ambientTotal + directLight);

  /* Subtle realistic leaf translucency */
  vec3 sssColor = mix(colBladeSun, colMidrib, midribMask * 0.45);
  lit += sssColor * (uSunColor * (uSunI * trans * 0.35) + uSkyColor * trans * 0.12);

  /* Longitudinal waxy cuticle specular sheen */
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float specSharp = pow(ndh, 42.0) * uSpec * uSunI * 0.55;
  float specSoft  = pow(ndh, 12.0) * uSpec * uSunI * 0.16;
  float fres = pow(1.0 - ndv, 3.2);

  vec3 col = lit + (specSharp + specSoft) * vec3(0.85, 0.95, 0.82) + uSkyColor * fres * 0.22;
  col += base * subsurfaceLight(N, V, fres) * 0.5;

  col *= vTint;
  col *= mix(1.0, 0.85, uDepth);
  col = mix(uFogColor, col, uFade);
  col = applyFog(col);

  gl_FragColor = vec4(col, 1.0);
}
`;
