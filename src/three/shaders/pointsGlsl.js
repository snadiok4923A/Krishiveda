import { ENV_UNIFORMS, FOG_VERT, SOFT_POINT, HASH } from './common'

/*
 * One point-cloud shader for every drifting particle system: airborne dust and
 * pollen above ground, soil motes underground, and the ambient biological
 * specks around the DNA. Additively blended, so fog attenuates alpha instead of
 * mixing toward the fog colour.
 *
 *   uSpan   height of the local box — particles wrap inside it
 *   uRise   vertical drift speed (negative sinks)
 *   uDrift  lateral wander radius
 */

export const POINTS_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute float aSeed;
attribute float aScale;
attribute float aTint;
uniform float uSize;
uniform float uViewH;
uniform float uOpacity;
uniform float uDrift;
uniform float uRise;
uniform float uSpan;
uniform float uFlicker;
varying float vAlpha;
varying float vTint;
varying float vSeed;

void main() {
  vec3 p = position;
  float s = aSeed * 6.2831853;

  p.x += sin(uTime * 0.24 + s) * uDrift + sin(uTime * 0.11 + s * 2.3) * uDrift * 0.6;
  p.z += cos(uTime * 0.19 + s * 1.7) * uDrift + cos(uTime * 0.09 + s * 3.1) * uDrift * 0.5;
  p.y += sin(uTime * 0.31 + s * 1.3) * uDrift * 0.35;

  /* wrap vertically inside the cloud's own box */
  float halfSpan = uSpan * 0.5;
  float y = p.y + uTime * uRise * (0.45 + aSeed * 0.9) + halfSpan;
  p.y = mod(mod(y, uSpan) + uSpan, uSpan) - halfSpan;

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;

  gl_PointSize = clamp(
    uSize * aScale * projectionMatrix[1][1] * uViewH * 0.5 / dist,
    0.7,
    72.0
  );
  gl_Position = projectionMatrix * mv;

  float flick = 0.6 + 0.4 * sin(uTime * (1.1 + aSeed * 2.4) + s * 3.0);
  vAlpha = uOpacity * mix(1.0, flick, uFlicker) * smoothstep(0.06, 0.5, dist);
  vTint = aTint;
  vSeed = aSeed;
}
`

export const POINTS_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SOFT_POINT}
${HASH}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uGlow;
varying float vAlpha;
varying float vTint;
varying float vSeed;
varying float vFogDepth;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = softPoint(gl_PointCoord, 0.9);

  vec3 col = mix(uColorA, uColorB, vTint);
  col += col * pow(1.0 - d, 5.0) * uGlow * 1.6;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vAlpha * (1.0 - clamp(f, 0.0, 1.0)));
}
`
