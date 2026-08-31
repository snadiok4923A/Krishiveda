import { ENV_UNIFORMS, FOG_VERT } from './common'

/*
 * The faint microorganisms drifting through the deep-biology chapters. Instanced
 * tapered tubes that undulate in the vertex shader — barely visible, mostly out
 * of focus, there to make the space feel inhabited.
 */

export const MICRO_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute float aT;
attribute float aInstRand;
uniform float uAmp;
uniform float uSpeed;
uniform float uWander;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vT;
varying float vRand;

void main() {
  float r = aInstRand;
  vec3 pos = position;

  /* body undulation — a travelling wave down the length */
  float w = sin(aT * 7.5 - uTime * uSpeed * (0.7 + r * 0.8) + r * 41.0);
  pos.x += w * uAmp * (0.25 + aT * 0.9);
  pos.z += cos(aT * 6.2 - uTime * uSpeed * 0.8 + r * 23.0) * uAmp * 0.35;

  vec4 local = instanceMatrix * vec4(pos, 1.0);
  /* slow wander through the volume */
  float t = uTime * 0.12;
  local.xyz += vec3(
    sin(t + r * 19.0),
    cos(t * 0.83 + r * 11.0) * 0.6,
    sin(t * 0.71 + r * 27.0)
  ) * uWander;

  vec4 world = modelMatrix * local;
  vT = aT;
  vRand = r;
  vNrm = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * normal));
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`

export const MICRO_FRAG = /* glsl */ `
${ENV_UNIFORMS}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vT;
varying float vRand;
varying float vFogDepth;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4);

  vec3 col = mix(uColorA, uColorB, vT) * (0.18 + rim * 1.1);
  col *= 0.5 + 0.9 * (0.5 + 0.5 * sin(uTime * (0.8 + vRand) + vRand * 30.0));
  col += vec3(0.85, 0.55, 0.26) * uSoilLight * 0.12;

  float taper = sin(vT * 3.14159265);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, uOpacity * (0.25 + rim * 0.75) * taper * (1.0 - clamp(f, 0.0, 1.0)));
}
`
