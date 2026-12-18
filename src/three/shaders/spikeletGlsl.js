import { ENV_UNIFORMS, FOG_VERT, FOG_FRAG, WIND_BEND } from "./common";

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
  // Correct normals for the wider low-resolution hulls.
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
  float a = atan(vLocal.z, vLocal.x);
  float ripe = clamp(0.06 + 0.24*vRand + uMature*(0.78 + 0.14*vRand) + 0.08*t, 0.0, 1.0);
  float ridges = cos(5.0*a) * (1.0 - smoothstep(0.2, 0.82, fwidth(a)));
  float seam = 1.0 - smoothstep(0.0, 0.12, abs(sin(a)));
  vec3 straw = mix(uColorGold, vec3(0.82, 0.393, 0.062), 0.54*vRand);
  vec3 hull = mix(uColorGreen, straw, ripe);
  hull *= 0.85 + 0.24*vRand + 0.07*ridges - 0.12*seam;
  hull = mix(hull, uColorTip, 0.74*smoothstep(0.82, 1.0, t));

  float diffuse = clamp((dot(N,L) + 0.36) / 1.36, 0.0, 1.0);
  float sheen = pow(max(dot(N, normalize(V + L)), 0.0), 16.0);
  float rim = pow(1.0 - clamp(dot(N,V), 0.0, 1.0), 2.5);
  vec3 light = vec3(0.50, 0.47, 0.35) + uSunColor * uSunI * (0.19 + 1.7*diffuse);
  vec3 col = hull * light + vec3(1.0, 0.89, 0.54) * (0.12*sheen + 0.046*rim);
  col = mix(col, vec3(1.04, 1.01, 0.77) * dot(col, vec3(0.30, 0.64, 0.06)), 0.25);
  col *= vExposure * (0.53 + 0.47*smoothstep(0.0, 0.35, t));
  gl_FragColor = vec4(applyFog(mix(uFogColor, col, uFade)), 1.0);
}
`;
