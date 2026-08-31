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
    vec3 colNode = mix(base, vec3(0.42, 0.58, 0.28), 0.40);
    base = mix(base, colNode, nodeRing * 0.45);
  }

  /* Longitudinal cellulose fibres and subtle tactile grooving */
  float fibre = 0.5 + 0.5 * sin(vUv.x * 32.0 + hash11(floor(vT * 40.0)) * 6.0);
  float microGroove = 0.5 + 0.5 * sin(vUv.x * 96.0);
  base *= 0.95 + 0.06 * fibre + 0.03 * microGroove;

  /* Environmental Lighting */
  float ndl = dot(N, L);
  float wrap = clamp((ndl + 0.38) / 1.38, 0.0, 1.0);
  float skyHemi = N.y * 0.5 + 0.5;

  vec3 skyAmbient = uSkyColor * skyHemi * 1.20;
  vec3 groundBounce = (uAmbient * uAmbientI * 1.15 + vec3(0.06, 0.05, 0.04)) * (1.0 - skyHemi);
  vec3 ambientTotal = skyAmbient + groundBounce;

  /* Safe soft ambient floor so stem detail remains readable without glowing */
  ambientTotal = max(ambientTotal, vec3(0.12, 0.18, 0.11));

  /* Direct filtered sunlight */
  vec3 directLight = uSunColor * uSunI * wrap * 0.90;
  vec3 col = base * (ambientTotal + directLight);

  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  col += base * subsurfaceLight(N, V, fres) * 0.4;

  /* Specular highlight with waxy cuticle gloss */
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 36.0) * uSpec * uSunI * 0.65;
  col += (spec * vec3(0.85, 0.95, 0.82) + uSkyColor * fres * 0.20);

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
