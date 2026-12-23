import { ENV_UNIFORMS } from './common'
import { TWIST, RADIUS } from '../../data/helix'

const DNA_PATH = /* glsl */ `
${ENV_UNIFORMS}
uniform float uHeight;
uniform float uViewH;
uniform float uFocus;
uniform float uGather;
uniform float uTwist;
uniform float uHeat;
uniform float uOpacity;
const float BOND_GAP = 0.12;

vec3 radialAt(float t, float side) {
  float angle = 0.16 + side*3.14159265 + uTwist*(1.48 + ${TWIST}*(t-0.5));
  return vec3(cos(angle), 0.0, sin(angle));
}

vec3 axisAt(float t, vec3 radial) {
  vec3 centre = vec3(0.009*sin(t*9.0), (0.5-t)*mix(0.65,uHeight,uTwist), 0.011*cos(t*8.0));
  return centre + mix(0.063, ${RADIUS}, uTwist)*radial;
}

float ends(float t) {
  return smoothstep(0.0,0.067,t) * (1.0-smoothstep(0.93,1.0,t));
}

float pairGrowth(float t) {
  return smoothstep(0.25 + t*0.34, 0.76 + t*0.21, uTwist);
}
`

export const DNA_VERT = /* glsl */ `
${DNA_PATH}
attribute vec3 aNext;
attribute vec4 aPath;
attribute float aLane;
centroid varying vec4 vStyle;
centroid varying vec2 vLight;
varying float vBridge;

// Trace each fibre individually around the axis of its own bundle. Angular
// interpolation lets the two sides wind without collapsing through the middle.
vec3 fibre(float t, float id) {
  float phase = id*2.39996;
  vec3 radial = radialAt(t, mod(id, 2.0));
  float weave = phase + t*(18.0 + 4.5*cos(phase)) + 0.34*sin(37.0*t + id);
  float width = mix(0.019, 0.038, uTwist) * (0.70 + 0.29*sin(2.4*id));
  vec3 azimuth = vec3(-radial.z, 0.0, radial.x);
  return axisAt(t, radial) + width*(radial*cos(weave) + azimuth*sin(weave));
}

vec3 strand(float u, vec3 rest) {
  float id = aPath.y;
  float link = aPath.z;
  if (link < 0.0) {
    return mix(rest, fibre(u, id), uGather);
  }
  // The short links occupy only the gap between the two rounded bases.
  float reach = BOND_GAP + 0.02; // tuck the ends inside the bases
  vec3 point = axisAt(link, radialAt(link, 0.0) * mix(reach, -reach, u));
  point.y += aLane * 0.008;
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
  float width = mix(0.00077, 0.00169, uHeat) * (1.0 + 0.24*uTwist) * (0.68 + 0.63*seed);
  vBridge = bridge ? 1.0 : 0.0;
  if (bridge) width = 0.00155;
  float pixel = 2.0 * max(0.01, -mv.z) / (uViewH * projectionMatrix[1][1]);
  float core = max(0.67*pixel, width);
  mv.xy += side * aPath.w * core * 5.5;
  gl_Position = projectionMatrix*mv;
  float front = smoothstep(-0.22, 0.20, uFocus + mv.z);
  float light = mix(0.135, 0.88, front);
  float fade = (1.0-smoothstep(0.80,1.0,u)*(1.0-uGather));
  fade *= mix(1.0, ends(u), uGather) * (1.0 - 0.36*uTwist);
  if (bridge) fade = 0.78 * ends(aPath.z) * smoothstep(0.92, 1.0, pairGrowth(aPath.z));
  vStyle = vec4(aPath.w, u, seed, fade);
  vLight = vec2(light, min(1.0, width/(0.68*pixel)));
}
`

export const DNA_FRAG = /* glsl */ `
${ENV_UNIFORMS}
uniform float uHeat;
uniform float uOpacity;
centroid varying vec4 vStyle;
centroid varying vec2 vLight;
varying float vBridge;
void main() {
  float x = 5.5 * vStyle.x;
  float t = vStyle.y;
  float seed = vStyle.z;
  float strength = vLight.x;
  float core = exp(-1.14*x*x);
  float aura = exp(-0.121*x*x) * 0.072 * uHeat;
  float shimmer = 0.5 + 0.5*sin(t*72.0 + seed*60.0 - uTime*1.4);
  float flicker = pow(max(0.0,0.5+0.5*sin(t*(281.0 + 93.0*seed)+seed*130.0+uTime*2.1)), 13.0);
  float pulse = pow(max(0.0,0.5+0.5*cos(t*11.4+seed*3.6-uTime*1.34)), 5.0);
  vec3 amber = mix(vec3(0.42,0.073,0.027), vec3(0.92,0.31,0.095), strength);
  amber *= (0.46 + 0.28*shimmer + 0.61*pulse + 1.18*flicker);
  amber += vec3(0.44,0.35,0.097)*pulse*strength;
  vec3 color = mix(vec3(0.33,0.267,0.17), amber, uHeat);
  float energy = mix(0.76, strength, uHeat) * (0.65+0.42*seed);
  float alpha = (core + aura) * energy * vStyle.w * uOpacity * vLight.y;
  if (vBridge > 0.5) {
    color = vec3(1.0, 0.81, 0.52);
    alpha = (core + aura) * (0.46 + 0.32 * strength) * vStyle.w * uOpacity * vLight.y;
  }
  gl_FragColor = vec4(color, alpha);
}
`

// position = (distance down helix, side, fraction along base).
// Negative fractions denote the backbone (-1) and emitted particles (-2).
export const DNA_SURFACE_VERT = /* glsl */ `
${DNA_PATH}
attribute vec4 aGrain;
uniform float uMotion;
uniform float uEmission;
varying vec4 vTint;
varying float vSpark;

void main() {
  float t = position.x;
  float side = position.y;
  float along = position.z;
  float seed = aGrain.z;
  float time = uTime * uMotion;
  vec3 radial = radialAt(t, side);
  vec3 azimuth = vec3(-radial.z, 0.0, radial.x);
  vec3 p = axisAt(t, radial);
  vec3 normal;
  float alpha = ends(t) * smoothstep(0.2, 0.94, uTwist) * min(1.0, uOpacity);
  float diameter = aGrain.w;
  vSpark = along < -1.5 ? 1.0 : 0.0;

  if (along < 0.0) {
    float slope = uTwist * ${TWIST} * mix(0.063, ${RADIUS}, uTwist);
    vec3 binormal = normalize(azimuth*mix(0.65,uHeight,uTwist) + vec3(0.0,slope,0.0));
    normal = radial*aGrain.x + binormal*aGrain.y;
    float ridge = 0.029 + 0.0025*sin(97.0*t+side) + 0.0016*sin(251.0*t);
    p += normal * ridge * uTwist;
    if (vSpark > 0.5) {
      float life = fract(seed + time*(0.096 + 0.061*abs(aGrain.x)));
      vec3 drift = normal * (0.09 + 0.24*abs(aGrain.y)) + radial * 0.13;
      p += drift * life;
      p.y += (0.10 + 0.12*seed)*life*life;
      p.x += 0.032 * sin(6.28*life) * aGrain.y;
      alpha *= uEmission * smoothstep(0.0,0.13,life) * (1.0-smoothstep(0.48,1.0,life));
    }
  } else {
    // Grow each half inward from its own strand, with a tapered neck,
    // rounded tip and two subtly different profiles for each pair of bases.
    float growth = pairGrowth(t);
    p = axisAt(t, radial * (1.0 - (1.0-BOND_GAP)*along*growth));
    float bulge = sin(3.14159*smoothstep(0.23,1.0,along));
    float radius = 0.009 + (0.006 + side*0.0025)*bulge;
    p.y += (side - 0.5) * 0.009 * sin(6.28318*along) * growth;
    radius *= 1.0 - 0.48*smoothstep(0.94,1.0,along);
    normal = vec3(0.0,aGrain.x,0.0) + azimuth*aGrain.y;
    p += normal*radius;
    float core = 1.0 - smoothstep(0.0,0.88,length(aGrain.xy));
    // Compensate for additive overlap when viewing a base pair end-on.
    vec3 span = normalize(mat3(modelViewMatrix)*radial);
    float exposure = mix(0.12, 1.0, smoothstep(0.0,0.66,length(span.xy)));
    alpha *= growth*growth * (1.0 + 1.15*core) * exposure;
  }

  vec4 mv = modelViewMatrix * vec4(p,1.0);
  // Shrink the golden grains with the fibre bundle during the macro shot.
  float pixels = diameter * length(modelViewMatrix[0].xyz) * 0.5*uViewH*projectionMatrix[1][1] / max(0.01,-mv.z);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(pixels,1.5,64.0);
  alpha *= min(1.0,pixels*pixels/2.25);

  float front = smoothstep(-0.22,0.20,uFocus + mv.z);
  vec3 n = normalize(mat3(modelViewMatrix) * normal);
  float light = max(0.0,dot(n,vec3(-0.39,0.70,0.59)));
  float sparkle = smoothstep(0.915,1.0,seed) * (0.63 + 0.37*sin(time*1.9 + t*123.0 + aGrain.x*5.0));
  float lit = 0.66*light + 0.22*front + 0.12*seed;
  vec3 amber = mix(vec3(0.39,0.057,0.017),vec3(1.0,0.44,0.14),lit);
  amber += vec3(0.84,0.78,0.50) * sparkle;
  float facing = smoothstep(-0.4,0.55,n.z);
  float facet = smoothstep(0.93,1.0,seed) * smoothstep(0.45,0.95,light);
  amber += vec3(0.39,0.29,0.18) * facet;
  float shading = mix(0.19,0.93,front) * (0.16 + 0.84*facing);
  vTint = vec4(amber, alpha * shading * (0.16 + 0.13*seed + 0.74*sparkle + 0.45*facet));
  if (vSpark > 0.5) {
    float glimmer = 0.76 + 0.24*sin(time*2.4+seed*92.0);
    vTint = vec4(1.0,0.56,0.18,alpha * mix(1.0,shading,0.42) * glimmer);
  }
}
`

export const DNA_SURFACE_FRAG = /* glsl */ `
varying vec4 vTint;
varying float vSpark;
void main() {
  vec2 q = gl_PointCoord*2.0-1.0;
  float r2 = dot(q,q);
  if (r2 > 1.0) discard;
  float z = sqrt(max(0.0,1.0-r2));
  vec2 offset = q+vec2(0.26,0.31);
  float glint = exp(-16.0*dot(offset,offset));
  vec3 color = vTint.rgb * (0.39 + 0.56*z - 0.26*q.y);
  color += vec3(0.50,0.35,0.16)*glint;
  float coverage = 1.0-smoothstep(0.50,1.0,r2);
  if (vSpark > 0.5) {
    float centre = exp(-34.0*r2);
    color = vTint.rgb + vec3(0.58,0.50,0.38)*centre;
    coverage = 1.8*centre + 0.21*exp(-4.5*r2);
  }
  gl_FragColor = vec4(color,coverage*vTint.a);
}
`
