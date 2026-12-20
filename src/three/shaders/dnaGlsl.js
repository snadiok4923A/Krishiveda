import { ENV_UNIFORMS } from './common'
import { TWIST, RADIUS } from '../../data/helix'

export const DNA_VERT = /* glsl */ `
${ENV_UNIFORMS}
uniform float uHeight;
uniform float uViewH;
uniform float uFocus;
uniform float uGather;
uniform float uTwist;
uniform float uHeat;
attribute vec3 aNext;
attribute vec4 aPath;
attribute float aLane;
varying vec4 vStyle;
varying vec2 vLight;
varying float vBridge;

// Trace each fibre individually around the axis of its own bundle. Angular
// interpolation lets the two sides wind without collapsing through the middle.
vec3 fibre(float t, float id) {
  float phase = id*2.39996;
  float angle = 0.16 + mod(id, 2.0)*3.14159265;
  angle += uTwist * (1.48 + ${TWIST}*(t-0.5));
  float weave = phase + t*(18.0 + 4.5*cos(phase)) + 0.34*sin(37.0*t + id);
  float width = mix(0.019, 0.033, uTwist) * (0.70 + 0.29*sin(2.4*id));
  // Rungs meet the centre of each woven bundle.
  if (aPath.z >= 0.0) width = 0.0;
  float radius = mix(0.063, ${RADIUS}, uTwist) + width*cos(weave);
  float off = width*sin(weave);
  vec2 xz = vec2(radius*cos(angle) - off*sin(angle), radius*sin(angle) + off*cos(angle));
  xz += vec2(0.009*sin(t*9.0), 0.011*cos(t*8.0));
  float y = (0.5-t)*mix(0.65, uHeight, uTwist);
  return vec3(xz.x, y, xz.y);
}

vec3 strand(float u, vec3 rest) {
  float id = aPath.y;
  float link = aPath.z;
  if (link < 0.0) {
    return mix(rest, fibre(u, id), uGather);
  }
  // The cross-strands fork from a backbone, then meet the opposing one.
  float f = u * smoothstep(0.25 + link*0.34, 0.76 + link*0.21, uTwist);
  vec3 point = mix(fibre(link, id), fibre(link, id+1.0), f);
  // Two fine arms form a base pair, joined by short hydrogen bonds.
  float spread = smoothstep(0.16, 0.43, min(f, 1.0-f));
  point.y += aLane * 0.0095 * spread;
  return point;
}

void main() {
  float u = aPath.x;
  float id = aPath.y;
  bool bridge = aPath.z >= 0.0;
  vec3 p = strand(u, position);
  vec3 q = strand(u + (bridge ? 0.008 : 0.003), aNext);
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  vec3 tangent = mat3(modelViewMatrix)*(q-p);
  vec2 dir = tangent.xy * (-mv.z) + tangent.z * mv.xy;
  vec2 side = vec2(-dir.y, dir.x) / max(0.0000001, length(dir));
  float seed = fract(id*0.61803+0.26);
  float width = mix(0.00077, 0.00169, uHeat) * (0.68 + 0.63*seed);
  vBridge = bridge ? 1.0 : 0.0;
  if (bridge) width = 0.00182;
  float pixel = 2.0 * max(0.01, -mv.z) / (uViewH * projectionMatrix[1][1]);
  float core = max(0.67*pixel, width);
  mv.xy += side * aPath.w * core * 5.5;
  gl_Position = projectionMatrix*mv;
  float front = smoothstep(-0.22, 0.20, uFocus + mv.z);
  float light = mix(0.135, 0.88, front);
  float fade = (1.0-smoothstep(0.80,1.0,u)*(1.0-uGather));
  fade *= mix(1.0, smoothstep(0.0,0.067,u) * (1.0-smoothstep(0.93,1.0,u)), uGather);
  if (bridge) fade = 0.65 * smoothstep(0.31+aPath.z*0.34,0.72+aPath.z*0.21,uTwist);
  vStyle = vec4(aPath.w, u, seed, fade);
  vLight = vec2(light, min(1.0, width/(0.68*pixel)));
}
`

export const DNA_FRAG = /* glsl */ `
${ENV_UNIFORMS}
uniform float uHeat;
uniform float uOpacity;
varying vec4 vStyle;
varying vec2 vLight;
varying float vBridge;
void main() {
  float x = 5.5 * vStyle.x;
  float t = vStyle.y;
  float seed = vStyle.z;
  float strength = vLight.x;
  float core = exp(-1.14*x*x);
  float aura = exp(-0.121*x*x) * 0.072 * uHeat;
  float shimmer = 0.5 + 0.5*sin(t*72.0 + seed*60.0 - uTime*1.4);
  float flicker = pow(0.5+0.5*sin(t*(281.0 + 93.0*seed)+seed*130.0+uTime*2.1), 13.0);
  float pulse = pow(0.5+0.5*cos(t*11.4+seed*3.6-uTime*1.34), 5.0);
  vec3 amber = mix(vec3(0.42,0.073,0.027), vec3(0.92,0.31,0.095), strength);
  amber *= (0.46 + 0.28*shimmer + 0.61*pulse + 1.18*flicker);
  amber += vec3(0.44,0.35,0.097)*pulse*strength;
  vec3 color = mix(vec3(0.33,0.267,0.17), amber, uHeat);
  float energy = mix(0.76, strength, uHeat) * (0.65+0.42*seed);
  float alpha = (core + aura) * energy * vStyle.w * uOpacity * vLight.y;
  if (vBridge > 0.5) {
    float bond = 1.0 - smoothstep(0.068, 0.087, abs(t-0.5));
    vec3 base = mix(vec3(0.91, 0.38, 0.13), vec3(0.96, 0.63, 0.28), step(0.5, t));
    color = mix(base, vec3(1.0, 0.85, 0.61), bond);
    alpha = (core + aura) * (0.47 + 0.32 * strength) * (1.0 - 0.15 * bond)
          * vStyle.w * uOpacity * vLight.y;
  }
  gl_FragColor = vec4(color, alpha);
}
`
