// Keep the plant and fine roots in focus as the camera moves.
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
