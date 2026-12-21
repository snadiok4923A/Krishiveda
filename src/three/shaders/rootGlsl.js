import { ENV_UNIFORMS, SNOISE } from './common'

export const ROOT_VERT = /* glsl */ `
attribute float aOrder;
attribute float aWidth;
uniform float uViewH;
centroid varying float vCoverage;
attribute float aTone;
attribute float aT;
attribute vec3 aUptake;
attribute vec3 aTint;
varying vec3 vView;
varying vec3 vN;
centroid varying vec4 vRoot;
centroid varying float vPhase;
varying vec4 vPulse;
uniform float uSpeedScale;
uniform float uTime;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // Preserve a soft silhouette when a lateral becomes narrower than a pixel.
  float pixel = max(0.01, -mv.z) * 2.0 / (uViewH * projectionMatrix[1][1]);
  float radius = max(aWidth, 0.76 * pixel);
  vCoverage = min(1.0, aWidth / radius);
  mv.xyz += normalMatrix * normal * (radius - aWidth);
  vView = -mv.xyz;
  vN = normalMatrix * normal;
  vPhase = aUptake.x + uTime * uSpeedScale * aUptake.y;
  vPulse = vec4(aTint, aUptake.z);
  vRoot = vec4(aT, aOrder, aTone, uv.x);
  gl_Position = projectionMatrix * mv;
}
`
export const ROOT_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SNOISE}
uniform float uFade;
centroid varying float vCoverage;
uniform float uFlow;
uniform float uFocus;
varying vec3 vView;
varying vec3 vN;
centroid varying vec4 vRoot;
centroid varying float vPhase;
varying vec4 vPulse;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(vView);
  vec3 L = normalize(vec3(-0.52, 0.68, 0.64));
  float t = clamp(vRoot.x, 0.0, 1.0);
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
  color *= mix(1.0, 0.24, depth) * mix(1.0,0.73,fine) * shade * closeFade;
  color *= 1.0 - 0.55*smoothstep(0.68,1.0,t);
  // The crest moves towards smaller distances (up to the crown). Let the
  // softer trail pick up the surface texture, leaving most fibres ivory.
  if (vPulse.a > 0.0 && uFlow > 0.0) {
    float phase = fract(vPhase + 0.5) - 0.5;
    float head = exp(-4200.0 * phase * phase);
    float tail = smoothstep(-0.03, 0.0, phase) * (1.0 - smoothstep(0.0, 0.17, phase));
    float ends = smoothstep(0.02, 0.12, t + fine) * (1.0 - smoothstep(0.90, 1.0, t));
    float strength = uFlow * vPulse.a * ends * closeFade * (1.0 - depth * 0.65);
    strength *= mix(1.0, 0.55, fine);
    float wash = strength * (0.13 + 0.67 * tail + 0.20 * head);
    color *= mix(vec3(1.0), vPulse.rgb, wash);
    color += vPulse.rgb * strength * (1.15 * head + 0.47 * tail + 0.018) * (1.0 + 0.12 * ridge);
  }
  // With MSAA the pixel centre can lie outside a subpixel root triangle.
  // Negative coverage in sqrt can spread NaN through the bloom mip chain.
  float alpha = uFade * sqrt(clamp(vCoverage, 0.0, 1.0));
  gl_FragColor = vec4(max(color, vec3(0.0)), alpha);
}
`

export const ION_VERT = /* glsl */ `
attribute vec3 aColor;
attribute float aT;
uniform float uFlow;
uniform float uFocus;
uniform float uViewH;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float depth = smoothstep(-0.24, 0.52, -mv.z-uFocus);
  float ends = smoothstep(0.02, 0.12, aT) * (1.0 - smoothstep(0.90, 1.0, aT));
  vColor = aColor * ends * uFlow * (1.0 - 0.75 * depth);
  // Lift to the visible surface without drawing through foreground roots.
  mv.xyz += normalize(-mv.xyz) * mix(0.013, 0.004, aT);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(0.018 * uViewH * projectionMatrix[1][1] / max(0.1,-mv.z), 9.0, 27.0);
}
`

export const ION_FRAG = /* glsl */ `
varying vec3 vColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p,p);
  float light = 2.3 * exp(-55.0*r2) + 0.15 * exp(-5.5*r2);
  gl_FragColor = vec4(vColor * light, 1.0);
}
`
