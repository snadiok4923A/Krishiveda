import { ENV_UNIFORMS, SOFT_POINT } from './common'

/*
 * The ROOTS → PARTICLES → DNA morph. One point cloud; `position` is the point's
 * home in the root system and `aTo` its seat on the helix. `uMorph` (0 → 1)
 * carries it across, staggered per particle, bulging outward mid-flight so the
 * cloud reads as matter reorganising rather than a straight lerp.
 */

export const MORPH_VERT = /* glsl */ `
${ENV_UNIFORMS}
attribute vec3 aTo;
attribute float aSeed;
attribute float aScale;
uniform float uMorph;
uniform float uSize;
uniform float uViewH;
uniform float uOpacity;
uniform float uSpread;
uniform float uDrift;
varying float vAlpha;
varying float vMix;
varying float vFogDepth;
varying float vSeed;

void main() {
  /* stagger: some particles leave the soil early, some hang back */
  float delay = aSeed * 0.42;
  float m = clamp((uMorph - delay) / 0.58, 0.0, 1.0);
  m = m * m * m * (m * (m * 6.0 - 15.0) + 10.0);

  vec3 p = mix(position, aTo, m);

  /* mid-flight swirl */
  float arc = sin(m * 3.14159265);
  float ang = aSeed * 6.2831853 + uTime * 0.26 + m * 2.4;
  p.x += cos(ang) * arc * uSpread * (0.35 + aSeed * 0.9);
  p.z += sin(ang) * arc * uSpread * (0.35 + aSeed * 0.9);
  p.y += arc * uSpread * (0.35 + aSeed * 0.5);

  /* never completely still */
  float s = aSeed * 37.0;
  p += vec3(sin(uTime * 0.5 + s), cos(uTime * 0.43 + s * 1.3), sin(uTime * 0.61 + s * 0.7))
       * uDrift * (0.4 + 0.6 * m);

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;

  gl_PointSize = clamp(
    uSize * aScale * (0.7 + arc * 0.8) * projectionMatrix[1][1] * uViewH * 0.5 / dist,
    0.7,
    54.0
  );
  gl_Position = projectionMatrix * mv;

  vMix = m;
  vSeed = aSeed;
  /* brightest in flight — that is the "biological signal" beat of the story */
  vAlpha = uOpacity * (0.35 + 0.65 * arc) * smoothstep(0.05, 0.5, dist);
}
`

export const MORPH_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SOFT_POINT}
uniform vec3 uColorSoil;
uniform vec3 uColorBio;
uniform vec3 uColorHot;
varying float vAlpha;
varying float vMix;
varying float vFogDepth;
varying float vSeed;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = softPoint(gl_PointCoord, 0.92);

  vec3 col = mix(uColorSoil, uColorBio, vMix);
  /* a hot core on the ones in transit */
  float heat = sin(vMix * 3.14159265);
  col = mix(col, uColorHot, heat * 0.45 * (0.4 + 0.6 * vSeed));
  col += col * pow(1.0 - d, 5.0) * 1.5;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vAlpha * (1.0 - clamp(f, 0.0, 1.0)));
}
`
