import { ENV_UNIFORMS, FOG_VERT, FOG_FRAG, SNOISE } from "./common";

/*
 * Rice grain anatomy (section 9). One shader for all four layers; each one is a
 * closed shell, and `uCut` slides a plane through them so the section opens up
 * as the camera arrives — a real cutaway, not a modelled half.
 *
 * The scene has no sun this deep, so the grain carries its own studio key light.
 */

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
uniform float uCut;
uniform float uCutStart;
uniform float uWire;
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
  /* longitudinal cutaway */
  float plane = mix(uCutStart, 0.0, uCut);
  if (vLocal.z > plane) discard;

  vec3 N = normalize(vNrm);
  bool inside = !gl_FrontFacing;
  if (inside) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uKeyDir);

  vec3 base = mix(uColorA, uColorB, smoothstep(0.0, 1.0, vT));

  /* husk / bran surface texture */
  if (uGrainNoise > 0.001) {
    /* 5 longitudinal lemma/palea ribs */
    float angle = atan(vLocal.z, vLocal.x);
    float nerveWave = cos(angle * 5.0);
    float nerveRib = smoothstep(0.25, 0.85, nerveWave);
    base *= 0.94 + 0.12 * nerveRib * uGrainNoise;

    /* micro-tuberculate texture */
    float cellRows = 0.5 + 0.5 * sin(vT * 80.0);
    float cellCols = 0.5 + 0.5 * sin(angle * 16.0);
    base *= 0.96 + 0.08 * (cellRows * cellCols) * uGrainNoise;

    float n = snoise(vec3(vUv * vec2(38.0, 9.0), vT * 3.0));
    base *= 1.0 + n * 0.06 * uGrainNoise;
  }

  float ndl = dot(N, L);
  float wrap = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  vec3 col = base * (uAmbient * uAmbientI * 1.4 + uKeyColor * uKeyI * wrap);
  /* the inner faces of the shell read as bounce, not shadow */
  if (inside) col = base * (uAmbient * uAmbientI * 1.2 + uKeyColor * uKeyI * 0.42);

  /* starchy translucency for the endosperm */
  col += base * uTranslucent * pow(clamp(dot(-N, L) * 0.5 + 0.5, 0.0, 1.0), 2.0) * 0.55;
  col += uKeyColor * pow(max(dot(N, normalize(L + V)), 0.0), 40.0) * 0.35 * uKeyI;
  col += uEdgeColor * fres * (0.35 + uGlow * 0.9);
  col += base * uGlow * 0.5;

  /* thin technical contour lines, in the spirit of the reference plate */
  if (uWire > 0.001) {
    float lat = abs(fract(vUv.y * 14.0) - 0.5) * 2.0;
    float lon = abs(fract(vUv.x * 20.0) - 0.5) * 2.0;
    float line = (1.0 - smoothstep(0.86, 1.0, lat)) + (1.0 - smoothstep(0.9, 1.0, lon));
    col += uEdgeColor * (1.0 - clamp(line, 0.0, 1.0)) * uWire * 0.35;
  }

  /* bright hairline exactly on the cut */
  float edge = 1.0 - smoothstep(0.0, 0.006, plane - vLocal.z);
  col += uEdgeColor * edge * 1.6 * uCut;

  col *= uReveal;
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`;
