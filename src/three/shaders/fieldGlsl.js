import { ENV_UNIFORMS, WIND_BEND } from './common'

// Light the surrounding crop at vertex rate. Each hill is one indexed mesh,
// including the hulls, so a gust never separates the grains from their stems.
export const FIELD_VERT = /* glsl */ `
${ENV_UNIFORMS}
${WIND_BEND}
uniform float uWind;
uniform float uMature;
attribute float aTint;
attribute float aPart;
attribute float aShade;
varying vec3 vColor;
void main() {
  vec3 base = instanceMatrix[3].xyz;
  vec3 p = (instanceMatrix * vec4(position, 1.0)).xyz;
  float height = max(0.0, p.y - base.y);
  float phase = dot(base.xz, vec2(0.83, 0.51));
  p.xz += windBend(height, uWind, uTime - phase * 0.55);
  p.y += height * 0.082 * uMature;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vec3 N = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  float diffuse = dot(N, uSunDir);
  float top = smoothstep(0.05, 2.2, height);
  float sun = 0.35 + 0.55 * max(diffuse, 0.0) + 0.22 * abs(diffuse);
  float illumination = (0.17 + 0.83 * top) * (0.35 + uSunI * 1.6 * sun);

  vec3 tissue = mix(vec3(0.016, 0.029, 0.014), vec3(0.059, 0.085, 0.035), top);
  if (aPart > 0.5) tissue = vec3(0.052, 0.075, 0.031);
  if (aPart > 1.5) tissue = mix(vec3(0.081, 0.091, 0.038), vec3(0.117, 0.090, 0.035), uMature);
  if (aPart > 2.5) tissue = mix(vec3(0.122, 0.137, 0.057), vec3(0.186, 0.137, 0.053), uMature);
  vec3 lit = tissue * illumination * aShade * aTint;
  lit = mix(lit, vec3(dot(lit, vec3(0.30, 0.64, 0.06))), 0.34);
  float mist = smoothstep(2.0, 10.5, -mv.z);
  vec3 air = mix(vec3(0.006, 0.009, 0.006), vec3(0.019, 0.029, 0.021), top);
  vColor = mix(lit, air, 0.18 + 0.82 * mist) * (1.0 - 0.7 * uDepth);
}
`

export const FIELD_FRAG = /* glsl */ `
varying vec3 vColor;
void main() {
  gl_FragColor = vec4(vColor, 1.0);
}
`

// Soften distant stems using the real scene depth. Reject samples from the
// focal plane so light from thin grains does not bleed into the shaded crop.
export const FIELD_FOCUS = /* glsl */ `
uniform float focusDistance;
uniform float softness;
void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
  float behind = -getViewZ(depth) - focusDistance;
  float blur = softness * smoothstep(0.72, 1.86, behind);
  outputColor = inputColor;
  if (abs(softness) < 0.01) return;
  if (blur < 0.01) {
    // A subpixel filter keeps the finest roots and grain stems legible in motion.
    vec2 d = texelSize * (0.23 * abs(softness));
    outputColor = (texture2D(inputBuffer, uv + d) + texture2D(inputBuffer, uv - d)
                + texture2D(inputBuffer, uv + vec2(d.x, -d.y))
                + texture2D(inputBuffer, uv + vec2(-d.x, d.y))) * 0.25;
    return;
  }

  vec2 radius = texelSize * clamp(min(resolution.y, resolution.x) / 540.0, 0.8, 1.65) * blur;
  vec3 sum = inputColor.rgb;
  float total = 1.0;
  for (int j = -1; j <= 1; ++j) {
    for (int i = -1; i <= 1; ++i) {
      if (i == 0 && j == 0) continue;
      vec2 offset = vec2(float(i), float(j));
      vec2 p = uv + radius * (mat2(1.52, 0.42, -0.42, 1.52) * offset);
      float weight = smoothstep(0.55, 1.1, -getViewZ(readDepth(p)) - focusDistance);
      weight *= 1.0 - 0.20 * dot(offset, offset);
      sum += texture2D(inputBuffer, p).rgb * weight;
      total += weight;
    }
  }
  outputColor.rgb = sum / total;
}
`
