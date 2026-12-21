import { ENV_UNIFORMS, SNOISE, SUBSOIL } from "./common";

// The surface rotates with the rice. Sample the same relief in both stages
// so the visible crumb texture follows the displaced silhouette at any angle.
const LOAM = /* glsl */ `
uniform sampler2D uLoam;
centroid varying vec2 vLocal;
centroid varying vec3 vWorld;
centroid varying float vContact;
centroid varying float vHeight;
// Let the viewer see the stem meet the roots as the lens passes through
// the surface. Leave headroom for the camera's gentle idle movement.
float surfaceWeight() {
  return smoothstep(0.016,0.10,abs(cameraPosition.y - 0.001));
}
vec2 loamUv(vec2 xz) {
  return xz * 0.78 + vec2(0.23, 0.52);
}
`;

export const GROUND_VERT = /* glsl */ `
${ENV_UNIFORMS}
${LOAM}
attribute float aContact;

void main() {
  vec3 pos = position;
  float r = length(pos.xz);
  float bank = 1.0 - smoothstep(0.68, 1.24, r);
  float crown = 1.0 - smoothstep(0.05, 0.43, r);
  float clump = textureLod(uLoam, loamUv(pos.xz), 2.0).b;
  // A low bank of loose earth meets the stems. Keep the track where the
  // lens crosses the surface level, and never move the ground with the wind.
  vHeight = 0.049*(clump - 0.29) + 0.019*crown;
  pos.y = 0.001 + bank * max(0.0, vHeight) * surfaceWeight();
  vContact = aContact;
  vLocal = pos.xz;
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const GROUND_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SNOISE}
${SUBSOIL}
${LOAM}
uniform mat4 modelMatrix;
uniform vec3 uColorMud;
uniform vec3 uColorWet;
uniform vec3 uColorAlgae;
uniform float uGroundReveal;

void main() {
  vec3 ray = vWorld - cameraPosition;
  float opacity = surfaceWeight();
  if (opacity <= 0.0) discard;
  vec3 darkness = subsoil(ray);
  // No lit plane overhead as the camera crosses into the root chamber.
  if (!gl_FrontFacing || cameraPosition.y <= 0.001) {
    gl_FragColor = vec4(darkness, opacity);
    return;
  }

  vec2 xz = vLocal;
  float r = length(xz);
  vec4 clod = texture2D(uLoam, loamUv(xz));
  mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  vec4 silt = texture2D(uLoam, turn * xz * 3.72);
  float grit = clod.a - 0.5;
  float h = vHeight + 0.030*(clod.b-0.39) + 0.013*(silt.b-0.4);
  float pool = 1.0 - smoothstep(-0.012, 0.003, h);
  float damp = 1.0 - smoothstep(-0.013, 0.035, h);
  vec2 slope = (clod.rg*255.0-128.0)/128.0 + (silt.rg*255.0-128.0)*turn/220.0;
  // Water fills the lowest hollows. Only the reflection ripples.
  vec2 ripple = 0.011 * sin(xz*vec2(31.0,24.0)+uTime*vec2(0.37,-0.46));
  slope = mix(slope, ripple, pool*0.97);
  vec3 N = normalize(mat3(modelMatrix)*vec3(slope.x, 1.0, slope.y));
  vec3 V = -normalize(ray);
  vec3 L = normalize(vec3(-0.57, 0.54, -0.62));
  vec3 H = normalize(L+V);
  float key = max(0.0, dot(N,L));
  float nh = clamp(dot(N,H), 0.0, 1.0);
  float edge = 1.0 - clamp(dot(N,V), 0.0, 1.0);

  // Dark humus in the crevices, warmer, rougher earth along broken edges.
  float ao = (0.32 + 0.68*smoothstep(0.03,0.75,clod.b)) * (0.60 + 0.77*silt.b);
  vec3 earth = mix(uColorMud, uColorWet, 0.38 + 0.62*clod.b);
  earth = mix(earth, uColorAlgae, 0.16*damp + 0.07);
  earth *= (0.71 + 1.13*grit + 0.78*silt.b) * (1.0-0.56*damp);
  vec3 color = earth * (0.23 + key*1.79) * ao;
  // Soft glancing reflections on damp facets, with a few tighter catches
  // where crumbs break the surface of the water.
  float wet = (0.32 + damp*0.68) * (0.5 + clod.a);
  float sheen = pow(nh, 24.0)*0.024 + pow(nh, 100.0)*0.14;
  color += vec3(1.0,0.84,0.64) * sheen*wet * (0.20 + 0.80*ao);
  color += vec3(0.009,0.010,0.010) * edge*edge * pool;
  float grains = smoothstep(0.65,0.92,silt.b) * smoothstep(0.62,0.86,clod.a);
  color += vec3(0.075,0.060,0.041) * grains * ao * (1.0-pool);
  color *= 1.0 - 0.74*vContact;

  // The light falls away before it reaches the frame edges or the lens.
  float bank = 1.0 - smoothstep(0.18, 1.15, r);
  float grazing = smoothstep(0.003,0.148,cameraPosition.y);
  float focus = grazing * (0.04 + 0.96*bank) * (1.0-smoothstep(1.25,3.5,r));
  color *= mix(1.0, 0.17, smoothstep(0.55,1.28,cameraPosition.y));
  gl_FragColor = vec4((darkness + color*focus) * uGroundReveal, opacity);
}
`;

export const SOIL_VERT = /* glsl */ `
${ENV_UNIFORMS}
varying vec3 vWorld;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
}
`;

export const SOIL_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SNOISE}
${SUBSOIL}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uFloor;
varying vec3 vWorld;

void main() {
  // Almost-black loam, with just enough variation to give the hairs depth.
  float envelope = smoothstep(uFloor, uFloor + 0.8, vWorld.y)
                 * (1.0 - smoothstep(-0.9, -0.04, vWorld.y));
  float grain = snoise(vWorld * 13.0) * 0.5 + 0.5;
  float soil = smoothstep(-0.35, 0.7, snoise(vWorld * 2.0) + 0.17 * grain);
  vec3 col = subsoil(vWorld - cameraPosition)
           + vec3(0.0011, 0.00094, 0.00070) * soil * envelope;
  gl_FragColor = vec4(col, 1.0);
}
`;
