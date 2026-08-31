import { ENV_UNIFORMS, FOG_VERT, WIND_BEND } from './common'

/*
 * Hairline LineSegments: root hairs, husk bristles and the thin technical
 * connectors that tie HUD nodes to the plant. Additive, so they read as glowing
 * filaments rather than wireframe.
 *
 *   uReveal  strands are drawn where aT < uReveal (they grow, and un-grow)
 *   uTipBias 0 = brightest at the base, 1 = brightest at the tip
 */

export const STRAND_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
${WIND_BEND}
attribute float aT;
attribute float aRand;
uniform float uWind;
uniform float uSway;
uniform float uLife;
varying float vT;
varying float vRand;
varying float vDist;

void main() {
  vec3 p = position;
  p.xz += windBend(p.y, uWind, uTime) * uSway;

  /* slow organic drift — soil water moving, not wind */
  float s = aRand * 42.0;
  float k = aT * uLife;
  p.x += sin(uTime * 0.62 + s + aT * 3.1) * 0.014 * k;
  p.y += cos(uTime * 0.51 + s * 1.3) * 0.008 * k;
  p.z += cos(uTime * 0.57 + s * 0.7 + aT * 2.4) * 0.014 * k;

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  vDist = -mv.z;
  vT = aT;
  vRand = aRand;
  gl_Position = projectionMatrix * mv;
}
`

export const STRAND_FRAG = /* glsl */ `
${ENV_UNIFORMS}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uFlowColor;
uniform float uOpacity;
uniform float uReveal;
uniform float uTipBias;
uniform float uFlow;
uniform float uFlowSpeed;
varying float vT;
varying float vRand;
varying float vDist;
varying float vFogDepth;

void main() {
  float grow = 1.0 - smoothstep(uReveal, uReveal + 0.18, vT);
  if (grow <= 0.001) discard;

  float ramp = mix(1.0 - vT * 0.62, 0.25 + vT * 0.75, uTipBias);
  vec3 col = mix(uColorA, uColorB, vT);
  col *= 0.75 + 0.5 * vRand;

  if (uFlow > 0.001) {
    float w = fract(vT * 1.5 - uTime * uFlowSpeed + vRand * 3.7);
    col += uFlowColor * pow(1.0 - abs(w * 2.0 - 1.0), 9.0) * uFlow;
  }

  col += vec3(0.85, 0.55, 0.26) * uSoilLight * 0.25;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  float a = uOpacity * ramp * grow * (1.0 - clamp(f, 0.0, 1.0));
  /* keep very distant hairs from aliasing into shimmer */
  a *= smoothstep(0.05, 0.4, vDist);
  gl_FragColor = vec4(col, a);
}
`
