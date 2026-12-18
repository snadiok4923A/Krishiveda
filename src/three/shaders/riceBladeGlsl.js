import { ENV_UNIFORMS, FOG_VERT, FOG_FRAG, WIND_BEND, SNOISE } from "./common";

// Hero leaves have signed transverse UVs, age and a per-blade gust phase.
// Field instances retain their own simpler geometry and lighting.
export const BLADE_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
${WIND_BEND}
attribute float aAge;
attribute float aPhase;
uniform float uWind;
varying vec2 vBlade;
varying vec2 vTraits;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vExposure;

void main() {
  float t = uv.y;
  vec3 pos = position;
  // Match the stem at the collar. The free end responds a little later.
  pos.xz += windBend(pos.y, uWind, uTime);
  float gust = sin(1.7*uTime + aPhase - 2.4*t) + 0.24*sin(3.9*uTime + 2.0*aPhase - 4.6*t);
  pos += vec3(0.55, 0.18, 0.26) * (gust * uWind * t*t * (0.64 + aAge));
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vBlade = uv;
  vTraits = vec2(aAge, sin(aPhase * 8.3));
  vNormal = mat3(modelMatrix) * normal;
  vWorld = world.xyz;
  vExposure = smoothstep(0.1, 1.95, position.y + 0.56 * length(position.xz));
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const BLADE_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${SNOISE}
uniform float uFade;
uniform float uMature;
varying vec2 vBlade;
varying vec2 vTraits;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vExposure;

void main() {
  vec3 N = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);
  float side = abs(vBlade.x);
  float t = vBlade.y;
  float age = vTraits.x;
  float tint = vTraits.y;
  float light = dot(N, L);
  float width = fwidth(vBlade.x);

  // Work in blade coordinates so the fibres stay put as the plant sways.
  // Attenuate fine lines before they become subpixel during the orbit.
  float midrib = 1.0 - smoothstep(0.0, 0.07 + 0.38 * width, side);
  float veins = cos(25.133 * side) * (1.0 - smoothstep(0.055, 0.25, width));
  float fibres = sin(91.1 * side + tint) * (1.0 - smoothstep(0.018, 0.068, width));
  float mottling = snoise(vec3(vBlade * vec2(4.0, 8.0), tint));
  float edge = smoothstep(0.86, 1.0, side);

  vec3 deep = vec3(0.026, 0.144, 0.030);
  vec3 lime = vec3(0.221, 0.463, 0.058);
  float chlorophyll = clamp(0.13 + 0.41*t + 0.21*tint + 0.28*age, 0.0, 1.0);
  vec3 tissue = mix(deep, lime, chlorophyll);
  tissue *= 1.0 + 0.048*veins + 0.025*fibres + 0.09*mottling;
  tissue = mix(tissue, vec3(0.52, 0.67, 0.165), 0.43*midrib + 0.26*edge);
  float senescence = age * (0.3 + 0.7*uMature);
  float dry = smoothstep(0.99 - 0.19*senescence + tint*0.016, 1.02, t);
  tissue = mix(tissue, vec3(0.59, 0.354, 0.079), dry + 0.07*senescence*(1.0 - dry));

  float exposure = mix(0.40, 1.0, vExposure);
  float collar = 0.45 + 0.55*smoothstep(0.0, 0.24, t);
  float shade = exposure * collar;
  // Diffuse occlusion inside the clump, strongest on older basal leaves.
  shade *= mix(0.55, 1.0, smoothstep(0.06, 0.44, length(vWorld.xz)));
  shade = mix(shade, exposure * collar, smoothstep(1.0, 1.9, vWorld.y));
  float wrap = clamp((light + 0.3) / 1.3, 0.0, 1.0);
  vec3 sky = vec3(0.21, 0.255, 0.225) + uSkyColor * 2.4;
  vec3 sun = uSunColor * uSunI;
  vec3 col = tissue * (sky + sun * (1.65*wrap + 0.12));
  // Thin tissue transmits a warm green from the back. The central vein is denser.
  col += tissue * vec3(1.16, 1.0, 0.34) * sun * max(-light, 0.0) * (1.0 - 0.63*midrib);
  float grazing = pow(1.0 - clamp(dot(N,V), 0.0, 1.0), 3.0);
  float spec = pow(max(0.0, dot(N, normalize(L+V))), 28.0);
  col += (0.095*spec + 0.028*grazing) * vec3(0.95, 1.0, 0.76);
  // Diffused key light along the main leaves against the shaded canopy.
  col += tissue * vec3(0.25, 0.21, 0.17) + vec3(0.046, 0.054, 0.018) * (edge + midrib);
  col = mix(col, vec3(1.0, 1.02, 0.81) * dot(col, vec3(0.30, 0.64, 0.06)), 0.29);
  col *= shade * (1.0 - 0.66*uDepth);
  gl_FragColor = vec4(applyFog(mix(uFogColor, col, uFade)), 1.0);
}
`;
