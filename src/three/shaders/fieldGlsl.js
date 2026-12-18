// One continuous image on both sides of the horizon. Screen coordinates keep
// the field independent of camera position, roll, zoom and plant rotation.
export const FIELD_FRAG = /* glsl */ `
uniform sampler2D uField;
uniform vec4 uFieldUv;

vec3 fieldColor() {
  if (uFieldUv.x == 0.0) return vec3(0.009, 0.013, 0.008);
  vec2 uv = gl_FragCoord.xy * uFieldUv.xy + uFieldUv.zw;
  vec3 field = textureLod(uField, uv, 1.25).rgb;
  float luma = dot(field, vec3(0.2126, 0.7152, 0.0722));
  return mix(vec3(luma), field, 0.55) * 0.85 + vec3(0.0035, 0.0035, 0.003);
}
`
