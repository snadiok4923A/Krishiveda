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
 * Instanced, physically and permanently attached to their parent pedicels and panicle branches.
 * Local wind bending matches the stem shader exactly so that during rotation, translation,
 * scaling, and camera transitions, all grains move in 100% lockstep with their parent branches.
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

  /* Apply the identical local wind bend as the panicle stem at this exact local height */
  local.xz += windBend(local.y, uWind, uTime);

  /* Transform through modelMatrix together with the whole plant hierarchy */
  vec4 world = modelMatrix * local;

  vT = position.y;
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
  float nerveWave = cos(angle * 5.0 + vRand * 1.5);
  float nerveRib = smoothstep(0.25, 0.85, nerveWave);
  float lateralSuture = smoothstep(0.05, 0.0, abs(sin(angle)));

  /* Normal bump perturbation for tactile 3D husk ridges */
  vec3 tangentA = normalize(cross(vec3(0.0, 1.0, 0.0), N));
  if (length(tangentA) > 0.1) {
    float bump = sin(angle * 5.0 + vRand * 1.5) * 0.20 - lateralSuture * 0.16;
    N = normalize(N + tangentA * bump);
  }

  /* ── 2. Micro-Tuberculate Hull Cell Texture ── */
  float cellRows = 0.5 + 0.5 * sin(vT * 95.0 + vRand * 10.0);
  float cellCols = 0.5 + 0.5 * sin(angle * 18.0);
  float tuberculate = cellRows * cellCols;

  /* ── 3. Natural Botanical Color Palette ── */
  vec3 colImmature     = vec3(0.24, 0.38, 0.15); // unripe fresh green grain
  vec3 colGreenPedicel = vec3(0.30, 0.44, 0.18); // sterile glumes / pedicel base
  vec3 colRipeGold     = vec3(0.68, 0.52, 0.22); // authentic golden straw hull
  vec3 colGoldAmber    = vec3(0.58, 0.42, 0.16); // warm golden body
  vec3 colHuskCrease   = vec3(0.44, 0.30, 0.12); // amber-brown seam shadows
  vec3 colNerveGlint   = vec3(0.76, 0.62, 0.34); // pale straw highlights on ribs
  vec3 colApiculus     = vec3(0.42, 0.24, 0.10); // burnt amber pointed tip awn

  /* Ripening progression driven by uMature and instance variation */
  float ripe = clamp(uMature * (0.75 + 0.45 * vRand) + (vT - 0.4) * 0.25, 0.0, 1.0);

  /* Build base hull color */
  vec3 base = mix(colImmature, colGoldAmber, ripe);
  base = mix(base, colRipeGold, nerveRib * ripe * 0.45);
  base = mix(base, colNerveGlint, pow(nerveRib, 3.0) * ripe * 0.25);

  /* Husk creases and lateral suture shadow */
  base = mix(base, colHuskCrease, (1.0 - nerveRib) * 0.18 + lateralSuture * 0.26);

  /* Micro-tuberculate textural modulation */
  base *= 0.96 + 0.08 * tuberculate;

  /* Sterile glumes at pedicel base (vT < 0.12) */
  float baseGlume = smoothstep(0.14, 0.02, vT);
  base = mix(base, colGreenPedicel, baseGlume * (0.85 - 0.4 * ripe));

  /* Distinct apiculus tip (vT > 0.88) */
  float tipAwn = smoothstep(0.85, 1.0, vT);
  base = mix(base, colApiculus, tipAwn * (0.65 + 0.35 * ripe));

  /* ── 4. Soft Cloud-Diffused Lighting & Grain Highlights ── */
  float ndl = dot(N, L);
  float diffuseSun = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);

  /* Cool atmospheric sky fill */
  float skyHemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyLight = uSkyColor * skyHemi * 1.15;

  /* Warm earth bounce from below */
  float groundHemi = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 groundBounce = vec3(0.14, 0.09, 0.05) * groundHemi * 0.75;

  vec3 ambientTotal = skyLight + groundBounce;
  ambientTotal = max(ambientTotal, vec3(0.09, 0.11, 0.07));

  /* Weak, warm, cloud-filtered direct sunlight */
  vec3 directSun = uSunColor * (uSunI * diffuseSun * 1.15);
  vec3 col = base * (ambientTotal + directSun);

  /* Warm subtle translucent subsurface scattering through golden husk */
  float trans = pow(clamp(dot(V, -L) * 0.52 + 0.48, 0.0, 1.0), 2.8);
  vec3 sssGold = mix(colImmature, colRipeGold, ripe);
  col += sssGold * uSunColor * (uSunI * trans * 0.28);

  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  col += base * subsurfaceLight(N, V, fres) * 0.25;

  /* Satiny cuticle specular sheen */
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float specSharp = pow(ndh, 36.0) * 0.35 * uSunI * diffuseSun * (0.4 + ripe * 0.6);
  float specSoft  = pow(ndh, 12.0) * 0.10 * uSunI * diffuseSun * (0.4 + ripe * 0.6);
  col += (specSharp + specSoft) * vec3(0.85, 0.80, 0.68) + uSkyColor * fres * 0.12;

  col = mix(uFogColor, col, uFade);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`;
