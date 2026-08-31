import { ENV_UNIFORMS, FOG_VERT, FOG_FRAG } from './common'

/*
 * The DNA structure: two tube backbones plus instanced base-pair rungs and
 * nodes. Both shaders share a height wipe (`uReveal`, 0 → 1.25) so the helix
 * assembles from the bottom as the morph particles arrive, and un-assembles when
 * the page is scrolled back up.
 */

export const DNA_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute float aT;
uniform float uHeight;
uniform float uBreathe;
varying float vT;
varying float vH;
varying vec3 vNrm;
varying vec3 vWorld;

void main() {
  vec3 pos = position;
  /* the whole helix breathes very slightly, like something alive */
  float b = 1.0 + sin(uTime * 0.5 + pos.y * 1.4) * 0.012 * uBreathe;
  pos.xz *= b;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vT = aT;
  vH = position.y / uHeight + 0.5;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`

export const DNA_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uPulseColor;
uniform float uReveal;
uniform float uGlow;
varying float vT;
varying float vH;
varying vec3 vNrm;
varying vec3 vWorld;

void main() {
  float vis = 1.0 - smoothstep(uReveal, uReveal + 0.22, vH);
  if (vis <= 0.002) discard;

  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.2);

  vec3 col = mix(uColorA, uColorB, vH) * (0.3 + 1.15 * rim);

  /* signals travelling along the backbone */
  float w = fract(vT * 3.0 - uTime * 0.19);
  col += uPulseColor * pow(1.0 - abs(w * 2.0 - 1.0), 13.0) * 1.5;
  float w2 = fract(vT * 5.0 + uTime * 0.11);
  col += uPulseColor * pow(1.0 - abs(w2 * 2.0 - 1.0), 22.0) * 0.7;

  col *= 0.55 + 0.75 * uGlow;
  col = mix(uFogColor, col, vis);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`

/* ---- instanced rungs + nodes ---- */

export const NODE_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute float aInstRand;
uniform float uHeight;
uniform float uBreathe;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vH;
varying float vRand;

void main() {
  vec4 local = instanceMatrix * vec4(position, 1.0);
  float b = 1.0 + sin(uTime * 0.5 + local.y * 1.4) * 0.012 * uBreathe;
  local.xz *= b;
  vec4 world = modelMatrix * local;

  vH = local.y / uHeight + 0.5;
  vRand = aInstRand;
  vNrm = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * normal));
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`

export const NODE_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uReveal;
uniform float uGlow;
uniform float uPulse;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vH;
varying float vRand;

void main() {
  float vis = 1.0 - smoothstep(uReveal, uReveal + 0.22, vH);
  if (vis <= 0.002) discard;

  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.0);

  /* each base pair lights up on its own clock */
  float beat = 0.5 + 0.5 * sin(uTime * (0.7 + vRand * 1.6) + vRand * 24.0);
  vec3 col = mix(uColorA, uColorB, vRand) * (0.28 + 0.9 * rim + beat * uPulse);
  col *= 0.5 + 0.85 * uGlow;

  col = mix(uFogColor, col, vis);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`
