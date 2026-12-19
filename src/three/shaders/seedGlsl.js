import { ENV_UNIFORMS, FOG_VERT, FOG_FRAG, SNOISE } from "./common";

// The cutaway follows the eye. The grain and all its ribs rotate through it.
export const SEED_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute float aT;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vT = aT;
  vUv = uv;
  vLocal = position;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const SEED_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${SNOISE}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uEdgeColor;
uniform vec3 uKeyDir;
uniform vec3 uKeyColor;
uniform float uKeyI;
uniform vec2 uView;
uniform float uAperture;
uniform float uGrainNoise;
uniform float uTranslucent;
uniform float uGlow;
uniform float uReveal;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  // The xz section is elliptical. Measure the cut angle in a unit circle.
  vec2 radial = normalize(vec2(vLocal.x, vLocal.z / 0.74) + vec2(0.0000001));
  float facing = dot(radial, uView);
  float cut = 0.0;
  if (uAperture > 0.0) {
    float limit = sqrt(1.0 - uAperture * uAperture);
    if (facing > limit) discard;
    cut = 1.0 - smoothstep(0.0, 0.043, limit - facing);
  }
  vec3 N = normalize(vNrm);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uKeyDir);

  vec3 base = mix(uColorA, uColorB, smoothstep(0.0, 1.0, vT));

  // Longitudinal fibres follow the husk as it turns.
  float a = atan(radial.y, radial.x);
  float ribs = sin(a*8.0 + 0.15*sin(vT*7.0));
  float lines = sin(a*86.0 + 0.84*sin(11.0*vT + a*4.0));
  float n = snoise(vec3(radial * 24.0, vT*19.0));
  float fine = snoise(vLocal * 460.0);
  base *= 1.0 + (0.10*ribs + 0.045*lines + 0.18*n + 0.13*fine) * uGrainNoise;

  float ndl = dot(N, L);
  float wrap = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  vec3 col = base * (vec3(0.26,0.21,0.15) + uKeyColor * uKeyI * (1.08*wrap));
  col += base * uTranslucent * (0.25 + 0.22 * max(-ndl, 0.0));
  col += uKeyColor * pow(max(dot(N, normalize(L + V)), 0.0), 32.0) * 0.15;
  col += uEdgeColor * (fres * (0.24 + uGlow * 0.35) + 0.48*cut);
  col += base * uGlow * 0.34;

  // Light first catches the curved sides. The translucent centre remains
  // open to the helix until the last part of the camera pullback.
  float rim = pow(1.0 - max(0.0, dot(N, V)), 1.35);
  float alpha = uReveal + (1.0 - uReveal) * rim * smoothstep(0.0, 0.25, uReveal);
  gl_FragColor = vec4(col, alpha);
}
`;
