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
centroid varying vec3 vColor;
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
  // Narrow pools of warm key light on the grain, cool fill between rows.
  float key = max(0.0, dot(N, normalize(vec3(-0.55, 0.68, 0.54))));
  float pool = 0.5 + 0.25*sin(1.7*base.x + 1.24*base.z) + 0.25*cos(2.31*base.z - base.x);
  float illumination = (0.10 + 0.90 * top) * (0.26 + uSunI * (1.55 * key + abs(diffuse)));
  illumination *= 0.39 + 0.64*pool;
  vec3 tissue = mix(vec3(0.006, 0.021, 0.011), vec3(0.030, 0.071, 0.026), top);
  if (aPart > 0.5) tissue = vec3(0.039, 0.069, 0.020);
  if (aPart > 1.5) tissue = mix(vec3(0.078, 0.096, 0.021), vec3(0.124, 0.086, 0.023), uMature);
  if (aPart > 2.5) tissue = mix(vec3(0.14, 0.144, 0.035), vec3(0.19, 0.134, 0.042), uMature);
  vec3 lit = tissue * illumination * aShade * aTint;
  float mist = smoothstep(2.8, 12.0, -mv.z);
  vec3 air = mix(vec3(0.0003, 0.0004, 0.00042), vec3(0.0013, 0.0019, 0.0018), top);
  // Suppress gold and green spill in the surrounding rows. Retain texture
  // in the shadows and keep the far edge close to the charcoal horizon.
  float luma = dot(lit, vec3(0.2126, 0.7152, 0.0722));
  float exposure = mix(0.07, 0.21, smoothstep(0.25, 0.98, top));
  lit = exposure * mix(lit, vec3(luma), 0.55);
  vColor = mix(lit, air, 0.25 + 0.75 * mist) * (1.0 - 0.7 * uDepth);
}
`

export const FIELD_FRAG = /* glsl */ `
centroid varying vec3 vColor;
void main() {
  // The field is opaque. Tag it in the composer's spare alpha channel so
  // even the outer rows level with the hero receive a soft lens blur.
  gl_FragColor = vec4(max(vColor, vec3(0.0)), 0.0);
}
`

// Soften distant stems using the real scene depth. Reject samples from the
// focal plane so light from thin grains does not bleed into the shaded crop.
export const FIELD_FOCUS = /* glsl */ `
uniform float focusDistance;
uniform float softness;
void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
  float behind = -getViewZ(depth) - focusDistance;
  float blur = softness * max(0.86 * (1.0 - inputColor.a), smoothstep(0.72, 1.86, behind));
  outputColor = vec4(inputColor.rgb, 1.0);
  if (abs(softness) < 0.01) return;
  if (blur < 0.01) {
    // A subpixel filter keeps the finest roots and grain stems legible in motion.
    vec2 d = texelSize * (0.23 * abs(softness));
    outputColor.rgb = (texture2D(inputBuffer, uv + d) + texture2D(inputBuffer, uv - d)
                + texture2D(inputBuffer, uv + vec2(d.x, -d.y))
                + texture2D(inputBuffer, uv + vec2(-d.x, d.y))).rgb * 0.25;
    return;
  }

  vec2 radius = texelSize * clamp(min(resolution.y, resolution.x) / 460.0, 0.94, 2.1) * blur;
  vec3 sum = inputColor.rgb;
  float total = 1.0;
  for (int j = -1; j <= 1; ++j) {
    for (int i = -1; i <= 1; ++i) {
      if (i == 0 && j == 0) continue;
      vec2 offset = vec2(float(i), float(j));
      vec2 p = uv + radius * (mat2(1.52, 0.42, -0.42, 1.52) * offset);
      vec4 sampleColor = texture2D(inputBuffer, p);
      float weight = max(1.0 - sampleColor.a, smoothstep(0.55, 1.1, -getViewZ(readDepth(p)) - focusDistance));
      weight *= 1.0 - 0.20 * dot(offset, offset);
      sum += sampleColor.rgb * weight;
      total += weight;
    }
  }
  outputColor.rgb = sum / total;
}
`
