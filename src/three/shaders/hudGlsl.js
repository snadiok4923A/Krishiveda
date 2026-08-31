import { ENV_UNIFORMS, SOFT_POINT } from './common'

/*
 * In-world HUD: the small glowing markers that sit at each measurement point
 * around the plant, and the thin technical lines that tie them back to the culm.
 * Both take an 8-slot fade array written from JS each frame, so every marker can
 * appear and disappear on its own scroll window while staying one draw call.
 */

const FADE_LOOKUP = /* glsl */ `
uniform float uFade[8];
float fadeFor(float idx) {
  float f = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i == int(idx + 0.5)) f = uFade[i];
  }
  return f;
}
`

export const MARK_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FADE_LOOKUP}
attribute float aIdx;
attribute vec3 aColor;
uniform float uSize;
uniform float uViewH;
varying float vFade;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;
  float f = fadeFor(aIdx);
  /* markers ease outward slightly as they appear */
  gl_PointSize = clamp(uSize * (0.55 + 0.45 * f) * projectionMatrix[1][1] * uViewH * 0.5 / dist, 1.0, 60.0);
  gl_Position = projectionMatrix * mv;
  vFade = f;
  vColor = aColor;
}
`

export const MARK_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SOFT_POINT}
varying float vFade;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  if (vFade <= 0.002) discard;
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;

  float core = 1.0 - smoothstep(0.16, 0.34, d);
  float ring = (1.0 - smoothstep(0.06, 0.14, abs(d - 0.74))) * 0.55;
  float halo = pow(1.0 - d, 3.0) * 0.35;
  float a = clamp(core + ring + halo, 0.0, 1.0);

  vec3 col = vColor * (0.7 + core * 1.5 + ring * 0.6);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vFade * (1.0 - clamp(f, 0.0, 1.0)) * 0.95);
}
`

export const LINK_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FADE_LOOKUP}
attribute float aIdx;
attribute float aT;
attribute vec3 aColor;
varying float vFade;
varying float vT;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
  vFade = fadeFor(aIdx);
  vT = aT;
  vColor = aColor;
}
`

export const LINK_FRAG = /* glsl */ `
${ENV_UNIFORMS}
varying float vFade;
varying float vT;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  if (vFade <= 0.002) discard;
  /* the line draws itself from the culm outward as the marker appears */
  float draw = 1.0 - smoothstep(vFade * 1.15, vFade * 1.15 + 0.12, vT);
  if (draw <= 0.002) discard;

  /* a data packet running along the connector */
  float w = fract(vT * 1.2 - uTime * 0.35);
  float pulse = pow(1.0 - abs(w * 2.0 - 1.0), 14.0);

  vec3 col = vColor * (0.5 + pulse * 1.8);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  float a = (0.34 + pulse * 0.5) * vFade * draw * (1.0 - clamp(f, 0.0, 1.0));
  gl_FragColor = vec4(col, a);
}
`
