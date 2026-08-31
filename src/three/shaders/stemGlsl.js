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
 * Every tapered tube in the scene: culms, tillers, panicle branches and the
 * primary roots. One shader, driven by uniforms:
 *   uSway   1 for above-ground stems, 0 for roots
 *   uNodes  number of culm nodes to band (0 = smooth)
 *   uFlow   strength of the travelling sap highlight along aT
 */

export const STEM_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
${WIND_BEND}
attribute float aT;
uniform float uWind;
uniform float uSway;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  vec3 pos = position;
  pos.xz += windBend(pos.y, uWind, uTime) * uSway;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vT = aT;
  vUv = uv;
  vLocal = position;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vWorld = world.xyz;

  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const STEM_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${SUB_LIGHT}
${HASH}
${SNOISE}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uFlowColor;
uniform float uNodes;
uniform float uFlow;
uniform float uFlowSpeed;
uniform float uFade;
uniform float uSpec;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  vec3 base = mix(uColorA, uColorB, smoothstep(0.0, 1.0, vT));

  /* Culm nodes: soft organic ligule band */
  if (uNodes > 0.5) {
    float band = abs(sin(vT * uNodes * 3.14159));
    float nodeRing = smoothstep(0.95, 1.0, band);
    vec3 colNode = mix(base, vec3(0.35, 0.48, 0.24), 0.38);
    base = mix(base, colNode, nodeRing * 0.42);
  }

  /* Longitudinal cellulose fibres and subtle tactile grooving */
  float fibre = 0.5 + 0.5 * sin(vUv.x * 32.0 + hash11(floor(vT * 40.0)) * 6.0);
  float microGroove = 0.5 + 0.5 * sin(vUv.x * 96.0);
  base *= 0.96 + 0.05 * fibre + 0.02 * microGroove;

  /* ── Canopy Height Occlusion & Contact AO ── */
  float canopyHeight = smoothstep(-0.05, 0.85, vWorld.y);
  float contactAO = mix(0.45, 1.0, smoothstep(0.0, 0.25, vT)) * mix(0.60, 1.0, canopyHeight);

  /* ── Directional Lighting Model ── */
  float ndl = dot(N, L);
  float sunPenumbra = clamp((ndl + 0.28) / 1.28, 0.0, 1.0);
  float directSun = sunPenumbra * contactAO;

  /* Cool atmospheric sky fill */
  float skyHemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyLight = uSkyColor * skyHemi * 1.15 * contactAO;

  /* Warm earth bounce from below */
  float groundHemi = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 groundBounce = vec3(0.14, 0.09, 0.05) * groundHemi * (1.0 - canopyHeight * 0.55) * contactAO;

  vec3 ambientTotal = skyLight + groundBounce;
  ambientTotal = max(ambientTotal, vec3(0.07, 0.10, 0.07) * contactAO);

  /* Direct filtered sunlight */
  vec3 directLight = uSunColor * uSunI * directSun * 0.85;
  vec3 col = base * (ambientTotal + directLight);

  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  col += base * subsurfaceLight(N, V, fres) * 0.25;

  /* Specular highlight with waxy cuticle gloss */
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 40.0) * uSpec * uSunI * directSun * 0.65;
  col += (spec * vec3(0.80, 0.90, 0.78) + uSkyColor * fres * 0.14 * contactAO);

  /* Sap / uptake pulse travelling along the length */
  if (uFlow > 0.001) {
    float w = fract(vT * 2.0 - uTime * uFlowSpeed);
    float pulse = pow(1.0 - abs(w * 2.0 - 1.0), 7.0);
    col += uFlowColor * pulse * uFlow;
  }

  col = mix(uFogColor, col, uFade);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`;
