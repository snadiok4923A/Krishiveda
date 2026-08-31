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
 * Multi-source physical lighting: directional sunlight, cool sky fill, warm earth bounce,
 * canopy self-shadowing, and contact ambient occlusion. */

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
    N = normalize(N + tangentX * (veinWave * 0.14 + midribCrease * 0.28));
  }

  /* ── 1. Authentic Realistic Rice/Paddy Leaf Green Palette ── */
  vec3 colBaseSheath = vec3(0.07, 0.15, 0.08); // deep natural emerald sheath
  vec3 colBladeBody  = vec3(0.13, 0.27, 0.11); // rich medium agricultural paddy green
  vec3 colBladeSun   = vec3(0.24, 0.39, 0.15); // natural warm sunlit green
  vec3 colMidrib     = vec3(0.34, 0.50, 0.21); // pale olive-chartreuse midrib vein
  vec3 colVeinLine   = vec3(0.19, 0.34, 0.13); // secondary parallel veins
  vec3 colMargin     = vec3(0.25, 0.42, 0.16); // pale blade edge margin
  vec3 colDryTip     = vec3(0.46, 0.35, 0.17); // mature straw tip

  /* Vertical base-to-tip gradient */
  vec3 base = mix(colBaseSheath, colBladeBody, smoothstep(0.0, 0.45, vT));
  base = mix(base, colBladeSun, smoothstep(0.38, 0.85, vT) * 0.32);

  /* ── 2. Prominent Central Midrib ── */
  float midribWidth = 0.042 * (1.0 - vT * 0.42);
  float midribDist = abs(vUv.x - 0.5);
  float midribMask = 1.0 - smoothstep(0.0, midribWidth, midribDist);
  base = mix(base, colMidrib, midribMask * 0.60);
  base *= mix(1.0, 0.88, smoothstep(midribWidth * 0.6, midribWidth * 1.6, midribDist) * midribMask);

  /* ── 3. Longitudinal Parallel Secondary Veins ── */
  float parallelVeins = cos(dMid * 37.699);
  float veinStripe = smoothstep(0.32, 0.82, parallelVeins);
  base = mix(base, colVeinLine, veinStripe * 0.22 * (1.0 - midribMask));

  /* Micro longitudinal cellular striations & chloroplast mottling */
  float microFibres = 0.5 + 0.5 * sin(dMid * 125.66);
  float mottle = snoise(vWorld * 28.0) * 0.5 + 0.5;
  base *= 0.95 + 0.08 * microFibres;
  base *= 0.96 + 0.07 * mottle;

  /* ── 4. Pale Blade Margin / Edges ── */
  float edgeMask = smoothstep(0.84, 1.0, dMid);
  base = mix(base, colMargin, edgeMask * 0.30);

  /* ── 5. Mature Natural Tip Warmth ── */
  float tipDry = smoothstep(0.82, 1.0, vT) * (0.25 + uDry * 0.40);
  base = mix(base, colDryTip, tipDry);

  /* ── 6. Canopy Self-Shadowing & Contact Ambient Occlusion ── */
  /* Lower culms and inner foliage are naturally occluded by the canopy overhead */
  float canopyHeight = smoothstep(-0.05, 0.85, vWorld.y);
  float contactAO = mix(0.38, 1.0, smoothstep(0.0, 0.32, vT));
  float clusterOcclusion = contactAO * mix(0.55, 1.0, canopyHeight);

  /* ── 7. Directional Physical Lighting Model ── */
  float ndl = dot(N, L);
  /* Clear directional sunlight with soft penumbra wrap */
  float sunPenumbra = clamp((ndl + 0.28) / 1.28, 0.0, 1.0);
  float directSun = sunPenumbra * clusterOcclusion;

  /* Cool atmospheric sky fill from upper hemisphere */
  float skyHemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyLight = uSkyColor * skyHemi * 1.15 * clusterOcclusion;

  /* Warm earthy bounce light reflecting from the flooded soil beneath */
  float groundHemi = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 groundBounce = vec3(0.14, 0.09, 0.05) * groundHemi * (1.0 - canopyHeight * 0.55) * contactAO;

  vec3 ambientTotal = skyLight + groundBounce;
  /* Safe minimum ambient floor preventing pitch-black crush */
  ambientTotal = max(ambientTotal, vec3(0.08, 0.12, 0.08) * contactAO);

  /* Direct filtered sunlight */
  vec3 directLight = uSunColor * uSunI * directSun * 0.88;
  vec3 lit = base * (ambientTotal + directLight);

  /* Subsurface transmission: realistic backlit translucency when viewing into the sun */
  float trans = pow(clamp(dot(V, -L) * 0.52 + 0.48, 0.0, 1.0), 3.2);
  vec3 sssColor = mix(colBladeSun, colMidrib, midribMask * 0.45);
  lit += sssColor * (uSunColor * (uSunI * trans * 0.22 * canopyHeight) + uSkyColor * trans * 0.08);

  /* Longitudinal waxy cuticle specular sheen */
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float specSharp = pow(ndh, 48.0) * uSpec * uSunI * directSun * 0.55;
  float specSoft  = pow(ndh, 14.0) * uSpec * uSunI * directSun * 0.16;
  float fres = pow(1.0 - ndv, 3.4);

  vec3 col = lit + (specSharp + specSoft) * vec3(0.80, 0.90, 0.78) + uSkyColor * fres * 0.16 * clusterOcclusion;
  col += base * subsurfaceLight(N, V, fres) * 0.30;

  col *= vTint;
  col *= mix(1.0, 0.85, uDepth);
  col = mix(uFogColor, col, uFade);
  col = applyFog(col);

  gl_FragColor = vec4(col, 1.0);
}
`;
