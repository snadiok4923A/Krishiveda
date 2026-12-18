import { ENV_UNIFORMS } from './common'

// Each texture row follows a single root, sampled by arc length from its tip.
export const STREAM_VERT = /* glsl */ `
${ENV_UNIFORMS}
attribute float aPath;
attribute float aOffset;
attribute float aSpeed;
attribute float aTail;
attribute vec3 aColor;
uniform sampler2D uPaths;
uniform float uCols;
uniform float uRows;
uniform float uViewH;
uniform float uOpacity;
uniform float uSpeedScale;
varying vec3 vColor;
varying float vAlpha;
varying float vHead;

vec3 pathAt(float row, float t) {
  float u = clamp(t, 0.0, 1.0) * (uCols - 1.0);
  float i = floor(u);
  vec3 a = texture2D(uPaths, vec2((i + 0.5) / uCols, row)).xyz;
  vec3 b = texture2D(uPaths, vec2((min(i + 1.0, uCols - 1.0) + 0.5) / uCols, row)).xyz;
  return mix(a, b, fract(u));
}

void main() {
  float row = (aPath + 0.5) / uRows;
  float t = fract(uTime * aSpeed * uSpeedScale + aOffset - aTail * 0.145);
  vec4 mv = modelViewMatrix * vec4(pathAt(row, t), 1.0);
  gl_Position = projectionMatrix * mv;
  float head = 1.0 - smoothstep(0.0, 0.16, aTail);
  float scale = clamp(uViewH / 780.0, 0.84, 2.0);
  gl_PointSize = scale * (mix(4.2, 10.5, 1.0 - aTail) + 9.0*head);
  float ends = smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.855, 0.998, t));
  vAlpha = uOpacity * ends * pow(1.0 - aTail, 1.2);
  vHead = head;
  vColor = aColor;
}
`

export const STREAM_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
varying float vHead;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q,q);
  if (r2 > 1.0) discard;
  float halo = exp(-3.7*r2);
  float core = exp(-24.0*r2);
  vec3 col = vColor * (0.97 + 0.45*vHead) + vec3(0.90)*vHead*core;
  float a = vAlpha * (0.42 * halo + 0.96 * core);
  gl_FragColor = vec4(col, min(a,1.0));
}
`
