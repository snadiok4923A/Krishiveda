import { ENV_UNIFORMS, SNOISE } from './common'

export const ROOT_VERT = /* glsl */ `
attribute float aOrder;
attribute float aWidth;
uniform float uViewH;
varying float vCoverage;
attribute float aTone;
attribute float aT;
attribute vec3 aUptake;
varying vec3 vView;
varying vec3 vN;
varying vec4 vRoot;
varying vec3 vUptake;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // Preserve a soft silhouette when a lateral becomes narrower than a pixel.
  float pixel = max(0.01, -mv.z) * 2.0 / (uViewH * projectionMatrix[1][1]);
  float radius = max(aWidth, 0.76 * pixel);
  vCoverage = min(1.0, aWidth / radius);
  mv.xyz += normalMatrix * normal * (radius - aWidth);
  vView = -mv.xyz;
  vN = normalMatrix * normal;
  vUptake = aUptake;
  vRoot = vec4(aT, aOrder, aTone, uv.x);
  gl_Position = projectionMatrix * mv;
}
`
export const ROOT_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SNOISE}
uniform float uFade;
varying float vCoverage;
uniform float uFlow;
uniform float uFocus;
varying vec3 vView;
varying vec3 vN;
varying vec4 vRoot;
varying vec3 vUptake;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(vView);
  vec3 L = normalize(vec3(-0.52, 0.68, 0.64));
  float t = vRoot.x;
  float fine = min(vRoot.y, 1.0);
  float shade = vRoot.z;
  float diffuse = clamp(0.40 + 0.60 * dot(N,L), 0.0, 1.0);
  float rim = pow(1.0 - clamp(dot(N,V), 0.0, 1.0), 2.0);
  float gloss = pow(max(dot(N,normalize(L+V)),0.0), 14.0);
  // Cylindrical coordinates keep ridges and pores fixed to the skin.
  float theta = 6.283185 * vRoot.w;
  vec2 ring = vec2(cos(theta), sin(theta));
  float ridge = snoise(vec3(4.5*ring, t*18.0 + shade*54.0));
  float detail = 1.0 - smoothstep(0.035,0.16,fwidth(vRoot.w));
  float pore = snoise(vec3(11.0*ring, t*125.0 + shade*72.0)) * detail;
  float rib = sin(theta*6.0 + 2.6*sin(t*22.0) + shade*12.0 + ridge);
  float depth = smoothstep(-0.24, 0.52, vView.z-uFocus);
  float closeFade = smoothstep(0.025, 0.31, vView.z);
  vec3 straw = mix(vec3(0.56,0.36,0.17), vec3(0.96,0.86,0.65), 0.39 + 0.45*t);
  if (vRoot.y > 1.5) straw = mix(vec3(0.10,0.12,0.042), straw, smoothstep(0.06,0.63,t));
  vec3 color = straw * (0.145 + 0.81*diffuse + 0.13*rim + 0.051*rib);
  color *= 1.0 + 0.18*ridge + 0.23*pore;
  color += vec3(0.42,0.38,0.29) * gloss * (1.0 + 0.46*ridge);
  float pulse = 0.5 + 0.5*cos(13.0*t + 1.85*uTime + 28.0*shade);
  color += vec3(0.19,0.105,0.04) * pow(pulse, 9.0) * uFlow;
  color *= mix(1.0, 0.24, depth) * mix(1.0,0.73,fine) * shade * closeFade;
  color *= 1.0 - 0.55*smoothstep(0.68,1.0,t);
  float path = step(0.01, dot(vUptake, vUptake)) * smoothstep(0.04, 0.26, t);
  color = mix(color, vUptake * (0.52 + 0.35*diffuse), 0.61 * path * uFlow);
  gl_FragColor = vec4(color, uFade * sqrt(vCoverage));
}
`
