import { ENV_UNIFORMS, FOG_VERT, FOG_FRAG, WIND_BEND, SNOISE } from "./common";

export const SPIKELET_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
${WIND_BEND}
attribute float aInstRand;
attribute float aInstExposure;
uniform float uWind;
uniform float uMature;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vRand;
varying float vExposure;

void main() {
  // Grain fills out from the centerline, leaving its base at the pedicel.
  float fill = mix(0.87, 1.0, uMature);
  vec3 scale = vec3(fill, 1.0, fill);
  vec4 local = instanceMatrix * vec4(position * scale, 1.0);
  local.xz += windBend(local.y, uWind, uTime);
  vec4 world = modelMatrix * local;
  vRand = aInstRand;
  vExposure = aInstExposure;
  vLocal = position;
  // Undo both the grain width variation and the changing fill.
  mat3 axes = mat3(instanceMatrix);
  vec3 scale2 = vec3(dot(axes[0], axes[0]), dot(axes[1], axes[1]), dot(axes[2], axes[2]));
  vNrm = normalize(mat3(modelMatrix) * axes * (normal / (scale * scale2)));
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const SPIKELET_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${SNOISE}
uniform vec3 uColorGreen;
uniform vec3 uColorGold;
uniform vec3 uColorTip;
uniform float uMature;
uniform float uFade;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vRand;
varying float vExposure;

void main() {
  vec3 N = normalize(vNrm);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);
  float t = vLocal.y;
  // The two hull halves have a raised keel, a shallow seam and fine
  // lengthwise striations. Filter the striations at distance.
  float x = vLocal.x - 0.026*sin(3.14159*t) + 0.052*pow(max(t,0.0),4.0);
  float a = atan(vLocal.z / 0.76, x);
  float visible = 1.0 - smoothstep(0.16, 0.76, fwidth(a));
  float rib = cos(6.0*a + 0.27*sin(4.0*t));
  float seam = 1.0 - smoothstep(0.01, 0.17, abs(sin(a + 0.16*t)));
  float rough = snoise(vec3(cos(a)*5.0, sin(a)*5.0, 6.0*t + 43.0*vRand));
  float fall = 1.0 - smoothstep(1.41, 1.97, vWorld.y);
  float ripe = clamp(0.09*vRand + 0.63*fall + 0.85*uMature, 0.0, 1.0);
  vec3 hull = mix(uColorGreen, uColorGold, ripe);
  hull *= 0.95 + 0.16*vRand + visible * (0.121*rib - 0.23*seam + 0.091*rough);
  hull = mix(hull, uColorTip, 0.65*smoothstep(0.86, 1.0, t));
  vec3 key = normalize(vec3(-0.46, 0.76, 0.53));
  float soft = max(0.0, 0.14 + 0.86*dot(N,key));
  float back = max(0.0, dot(N,L));
  float spec = pow(max(dot(N,normalize(V+key)), 0.0), 22.0);
  float rim = pow(1.0 - clamp(dot(N,V), 0.0, 1.0), 3.0);
  vec3 col = hull * (vec3(0.23, 0.24, 0.19) + 1.06*soft + 0.87*uSunColor*uSunI*back);
  col += vec3(1.0, 0.95, 0.68) * (0.14*spec + 0.031*rim);
  col *= vExposure * (0.49 + 0.51*smoothstep(0.0, 0.39, t));
  gl_FragColor = vec4(applyFog(mix(uFogColor, col, uFade)), 1.0);
}
`;
