import { ENV_UNIFORMS, FOG_VERT, FOG_FRAG, SNOISE } from "./common";

// Hero leaves have signed transverse UVs, age and a per-blade gust phase.
// Field instances retain their own simpler geometry and lighting.
export const BLADE_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute vec3 aFlex;
attribute float aAge;
attribute float aPhase;
uniform vec3 uBendAxis;
uniform float uGust;
uniform float uFlutter;
varying vec2 vBlade;
varying vec2 vTraits;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vExposure;

void main() {
  float t = uv.y;
  // A small difference in compliance and timing per leaf. The angle is
  // shared along its length, so the wind never travels up it in waves.
  float give = 0.91 + 0.16*aAge + 0.09*cos(aPhase);
  float bend = give * (uGust + uFlutter*sin(1.74*uTime + aPhase));
  vec3 pos = position + bend * cross(uBendAxis, aFlex);
  vec3 n = normal + bend * smoothstep(0.0, 1.0, t) * cross(uBendAxis, normal);
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vBlade = uv;
  vTraits = vec2(aAge, sin(aPhase * 8.3));
  vNormal = mat3(modelMatrix) * n;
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

  // A pale, translucent flag leaf has a darker folded sheath and a
  // partially dry margin. Keep the fibres in blade space as it twists.
  float pale = clamp(0.12 + 0.44*t + 0.16*tint + 0.22*age, 0.0, 1.0);
  vec3 tissue = mix(vec3(0.22, 0.30, 0.121), vec3(0.67, 0.73, 0.421), pale);
  // Let the older blades and tips warm to straw first, keeping green at the collar.
  float straw = (0.09 + 0.10*age + 0.07*uMature) * smoothstep(0.0, 0.56, t);
  tissue = mix(tissue, vec3(0.81, 0.68, 0.22), straw);
  float vein = 0.058*veins + 0.022*fibres + 0.048*mottling;
  tissue *= 1.0 + vein + 0.055 * vBlade.x;
  tissue = mix(tissue, vec3(0.80, 0.83, 0.48), 0.34*midrib + 0.18*edge);
  float dry = age * (0.46 + 0.54*uMature);
  float tip = smoothstep(0.988 - 0.13*dry + tint*0.015, 1.0, t);
  tissue = mix(tissue, vec3(0.69, 0.49, 0.20), tip + 0.14*dry*(1.0 - tip));

  float collar = 0.57 + 0.43*smoothstep(0.0, 0.21, t);
  float shade = mix(0.32, 1.0, vExposure) * collar;
  float crowd = smoothstep(0.025, 0.31, length(vWorld.xz));
  shade *= mix(0.53 + 0.47*crowd, 1.0, smoothstep(0.85, 1.93, vWorld.y));
  // Soft bounced light on the facing plane, with the sun passing through
  // the thin margins. The denser midrib transmits less of the backlight.
  vec3 key = normalize(vec3(-0.48, 0.64, 0.62));
  float wrap = clamp(0.38 + 0.62 * dot(N, key), 0.0, 1.0);
  float sun = max(light, 0.0) + 0.85*max(-light, 0.0)*(1.0-0.68*midrib);
  vec3 col = tissue * (vec3(0.35, 0.36, 0.32) + 0.55*wrap
    + uSunColor * uSunI * sun * vec3(1.15, 0.98, 0.73));
  float grazing = pow(1.0 - clamp(dot(N,V), 0.0, 1.0), 3.0);
  float wax = pow(max(0.0, dot(N, normalize(key+V))), 20.0);
  col += (0.088*wax + 0.030*grazing + 0.025*edge) * vec3(0.99, 1.0, 0.80);
  col *= shade * (1.0 - 0.77*uDepth);
  gl_FragColor = vec4(applyFog(mix(uFogColor, col, uFade)), 1.0);
}
`;
