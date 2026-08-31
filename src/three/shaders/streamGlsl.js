import { ENV_UNIFORMS, SOFT_POINT } from './common'

/*
 * Nutrient uptake streams. Each path (soil → root → crown → culm → leaf) is
 * baked into one row of a float DataTexture; particles read their position from
 * it in the vertex shader, so thousands of them cost no JS at all.
 *
 * Interpolation is done manually between two NearestFilter fetches — that keeps
 * the texture float-precise without needing linear float filtering.
 */

export const STREAM_VERT = /* glsl */ `
${ENV_UNIFORMS}
attribute float aPath;
attribute float aOffset;
attribute float aSpeed;
attribute float aScale;
attribute vec3 aColor;
uniform sampler2D uPaths;
uniform float uCols;
uniform float uRows;
uniform float uSize;
uniform float uViewH;
uniform float uOpacity;
uniform float uSpeedScale;
varying vec3 vColor;
varying float vAlpha;
varying float vFogDepth;
varying float vHead;

vec3 pathAt(float row, float t) {
  float u = clamp(t, 0.0, 1.0) * (uCols - 1.0);
  float i0 = floor(u);
  float f = u - i0;
  vec3 a = texture2D(uPaths, vec2((i0 + 0.5) / uCols, row)).xyz;
  vec3 b = texture2D(uPaths, vec2((min(i0 + 1.0, uCols - 1.0) + 0.5) / uCols, row)).xyz;
  return mix(a, b, f);
}

void main() {
  float row = (aPath + 0.5) / uRows;
  float t = fract(uTime * aSpeed * uSpeedScale + aOffset);
  vec3 p = pathAt(row, t);

  /* wander around the vessel instead of riding a perfect line */
  float s = aOffset * 31.4;
  p += position * (0.6 + 0.4 * sin(uTime * 0.8 + s));

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;

  gl_PointSize = clamp(uSize * aScale * projectionMatrix[1][1] * uViewH * 0.5 / dist, 0.7, 46.0);
  gl_Position = projectionMatrix * mv;

  /* fade in at the soil end, out at the leaf end */
  float ends = smoothstep(0.0, 0.07, t) * (1.0 - smoothstep(0.88, 1.0, t));
  vAlpha = uOpacity * ends;
  vHead = smoothstep(0.55, 1.0, t);
  vColor = aColor;
}
`

export const STREAM_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SOFT_POINT}
varying vec3 vColor;
varying float vAlpha;
varying float vFogDepth;
varying float vHead;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = softPoint(gl_PointCoord, 0.95);

  vec3 col = vColor * (0.7 + 0.6 * vHead);
  col += vColor * pow(1.0 - d, 4.0) * 1.4;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vAlpha * (1.0 - clamp(f, 0.0, 1.0)));
}
`
