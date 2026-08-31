import {
    ENV_UNIFORMS,
    FOG_VERT,
    FOG_FRAG,
    WIND_BEND,
    SUB_LIGHT,
    HASH,
    SNOISE,
} from "./common";

/*
 * Panicle spikelets (the golden seeds/grains on the paddy plant).
 * Instanced, featuring authentic 5-rib lemma/palea husk anatomy, micro-tuberculate
 * texture, apiculus tip, sterile glume base, and ripening from green to golden amber.
 */

export const SPIKELET_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
${WIND_BEND}
attribute float aInstRand;
uniform float uWind;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vT;
varying float vRand;

void main() {
  vec4 local = instanceMatrix * vec4(position, 1.0);
  vec4 world = modelMatrix * local;

  /* the whole spikelet translates with the panicle branch it sits on … */
  float baseY = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).y;
  world.xz += windBend(baseY, uWind, uTime);
  /* … plus a small independent nod in the breeze */
  float n = sin(uTime * 2.6 + aInstRand * 31.0) * uWind * 0.20;
  world.x += n;
  world.z += n * 0.45;

  vT = position.y + 0.5;
  vRand = aInstRand;
  vLocal = position;
  vNrm = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * normal));
  vWorld = world.xyz;

  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const SPIKELET_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${SUB_LIGHT}
${HASH}
${SNOISE}
uniform vec3 uColorGreen;
uniform vec3 uColorGold;
uniform vec3 uColorTip;
uniform float uMature;
uniform float uFade;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vT;
varying float vRand;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  /* Polar angle around grain body */
  float angle = atan(vLocal.z, vLocal.x);

  /* ── 1. Longitudinal 5-Vascular Lemma/Palea Nerves (Ribs) ── */
  /* Real rice hulls have 5 prominent longitudinal ribs (lemma) and lateral suture */
  float nerveWave = cos(angle * 5.0 + vRand * 1.5);
  float nerveRib = smoothstep(0.25, 0.85, nerveWave);
  float lateralSuture = smoothstep(0.05, 0.0, abs(sin(angle))); // seam between lemma and palea

  /* Normal bump perturbation for tactile 3D husk ridges */
  vec3 tangentA = normalize(cross(vec3(0.0, 1.0, 0.0), N));
  if (length(tangentA) > 0.1) {
    float bump = sin(angle * 5.0 + vRand * 1.5) * 0.22 - lateralSuture * 0.18;
    N = normalize(N + tangentA * bump);
  }

  /* ── 2. Micro-Tuberculate Hull Cell Texture (Reference Photo) ── */
  /* Rectangular micro-cells arranged in longitudinal rows */
  float cellRows = 0.5 + 0.5 * sin(vT * 95.0 + vRand * 10.0);
  float cellCols = 0.5 + 0.5 * sin(angle * 18.0);
  float tuberculate = cellRows * cellCols;

  /* ── 3. Botanical Color Palette (Reference Photo) ── */
  vec3 colImmature     = vec3(0.35, 0.56, 0.22); // unripe green grain
  vec3 colGreenPedicel = vec3(0.48, 0.68, 0.26); // sterile glumes / pedicel base
  vec3 colRipeGold     = vec3(0.95, 0.78, 0.38); // radiant golden honey hull
  vec3 colGoldAmber    = vec3(0.85, 0.62, 0.22); // warm golden body
  vec3 colHuskCrease   = vec3(0.62, 0.42, 0.14); // rich amber-brown seam shadows
  vec3 colNerveGlint   = vec3(0.99, 0.92, 0.70); // pale straw highlights on ribs
  vec3 colApiculus     = vec3(0.55, 0.32, 0.08); // burnt amber pointed tip awn

  /* Ripening progression driven by uMature and instance variation */
  float ripe = clamp(uMature * (0.75 + 0.45 * vRand) + (vT - 0.4) * 0.25, 0.0, 1.0);

  /* Build base hull color */
  vec3 base = mix(colImmature, colGoldAmber, ripe);
  base = mix(base, colRipeGold, nerveRib * ripe * 0.55);
  base = mix(base, colNerveGlint, pow(nerveRib, 3.0) * ripe * 0.35);

  /* Husk creases and lateral suture shadow */
  base = mix(base, colHuskCrease, (1.0 - nerveRib) * 0.22 + lateralSuture * 0.35);

  /* Micro-tuberculate textural modulation */
  base *= 0.92 + 0.14 * tuberculate;

  /* Sterile glumes at pedicel base (vT < 0.12) */
  float baseGlume = smoothstep(0.14, 0.02, vT);
  base = mix(base, colGreenPedicel, baseGlume * (0.85 - 0.4 * ripe));

  /* Distinct apiculus tip (vT > 0.88) */
  float tipAwn = smoothstep(0.85, 1.0, vT);
  base = mix(base, colApiculus, tipAwn * (0.65 + 0.35 * ripe));

  /* ── 4. Environmental Lighting & Husk Sheen ── */
  float ndl = dot(N, L);
  float wrap = clamp((ndl + 0.42) / 1.42, 0.0, 1.0);
  float skyHemi = N.y * 0.5 + 0.5;

  vec3 skyAmbient = uSkyColor * skyHemi * 1.25;
  vec3 groundBounce = (uAmbient * uAmbientI * 1.2 + vec3(0.06, 0.045, 0.035)) * (1.0 - skyHemi);
  vec3 ambientTotal = skyAmbient + groundBounce;

  /* Direct filtered sunlight */
  vec3 directLight = uSunColor * uSunI * wrap * 1.15;
  vec3 col = base * (ambientTotal + directLight);

  /* Warm translucent subsurface scattering through golden husk */
  float trans = pow(clamp(dot(-N, L) * 0.52 + 0.48, 0.0, 1.0), 2.8);
  vec3 sssGold = mix(colImmature, colRipeGold, ripe);
  col += sssGold * uSunColor * (uSunI * trans * 0.55);

  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  col += base * subsurfaceLight(N, V, fres);

  /* Satiny anisotropic cuticle specular sheen along the hull nerves */
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float specSharp = pow(ndh, 32.0) * 0.45 * uSunI * (0.4 + ripe * 0.8);
  float specSoft  = pow(ndh, 10.0) * 0.18 * uSunI * (0.4 + ripe * 0.8);
  col += (specSharp + specSoft) * vec3(1.0, 0.95, 0.82) + uSkyColor * fres * 0.30;

  col = mix(uFogColor, col, uFade);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`;
