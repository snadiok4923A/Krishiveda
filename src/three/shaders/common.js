/* Reusable GLSL chunks. Kept as plain strings so there is no build step. */

/** Uniform declarations that pair with `envU` from lib/env.js. */
export const ENV_UNIFORMS = /* glsl */ `
uniform float uTime;
uniform float uProgress;
uniform float uDepth;
uniform vec3  uFogColor;
uniform float uFogDensity;
uniform vec3  uSunDir;
uniform vec3  uSunColor;
uniform float uSunI;
uniform vec3  uSkyColor;
uniform vec3  uAmbient;
uniform float uAmbientI;
uniform float uSoilLight;
uniform float uBioLight;
`

export const FOG_VERT = /* glsl */ `
varying float vFogDepth;
`

export const FOG_FRAG = /* glsl */ `
varying float vFogDepth;
vec3 applyFog(vec3 col) {
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  return mix(col, uFogColor, clamp(f, 0.0, 1.0));
}
`

/* ------------------------------------------------------------------ */
/* hashes + simplex noise (Ashima / Gustavson, trimmed)               */
/* ------------------------------------------------------------------ */

export const HASH = /* glsl */ `
float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
vec2  hash21(float p){ vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3  hash31(float p){ vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }
`

export const SNOISE = /* glsl */ `
vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

float fbm(vec3 p){
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { f += a * snoise(p); p *= 2.02; a *= 0.5; }
  return f;
}
`

/** Soft round sprite for point clouds, no texture needed. */
export const SOFT_POINT = /* glsl */ `
float softPoint(vec2 uv, float feather) {
  float d = length(uv - 0.5) * 2.0;
  return smoothstep(1.0, 1.0 - feather, d);
}
`

// The surrounding hills lean together. The field supplies a small time
// offset per clump, so every point on a given stalk shares one wind phase.
export const WIND_BEND = /* glsl */ `
vec2 windBend(float y, float wind, float t) {
  float breeze = 0.6 * sin(0.97 * t) + 0.17 * sin(1.56 * t + 0.28);
  return vec2(0.92, 0.44) * (0.21 * wind * breeze * max(y, 0.0));
}
`

/** Warm soil bounce + cool biological glow, shared by every lit surface. */
export const SUB_LIGHT = /* glsl */ `
vec3 subsurfaceLight(vec3 N, vec3 V, float fres) {
  vec3 warm = vec3(0.85, 0.55, 0.26);
  vec3 bio  = vec3(0.28, 0.78, 0.7);
  float up = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  return warm * uSoilLight * (0.18 + 0.42 * up)
       + bio * uBioLight * (0.12 + 0.5 * fres);
}
`

// Use one background across the buried field, soil walls and sky, so there
// is no visible horizon when the camera follows the fibres below the loam.
export const SUBSOIL = /* glsl */ `
vec3 subsoil(vec3 ray) {
  float genome = smoothstep(0.73,0.82,uProgress) * (1.0 - smoothstep(0.886,0.918,uProgress));
  vec3 dir = normalize(ray);
  float pool = pow(max(0.0, dot(dir, normalize(vec3(-0.12,0.14,-1.0)))), 9.0);
  vec3 dusk = vec3(0.00039,0.00050,0.00077)
            + vec3(0.00078,0.00110,0.00142) * pool * (0.89 + 0.11 * snoise(dir * 2.8));
  return mix(vec3(0.00064,0.00072,0.00065), dusk, genome);
}
`

// Filter the key across a small area. Thin rice leaves still transmit light.
export const SHOOT_LIGHT = /* glsl */ `
uniform vec3 uKeyLight;
uniform mat4 uKeySpace;
uniform highp sampler2DShadow uKeyDepth;
vec3 gradeShoot(vec3 light) {
  float luma = dot(light, vec3(0.2126, 0.7152, 0.0722));
  // Lift the main shoot, rolling off the boost on sunlit grain edges.
  float exposure = mix(1.17, 0.98, smoothstep(0.18, 0.90, luma));
  return max(vec3(0.0), exposure * mix(light, vec3(luma), 0.17));
}
float keyVisibility(vec3 world, vec3 N) {
  vec3 q = (uKeySpace * vec4(world, 1.0)).xyz * 0.5 + 0.5;
  q.z -= 0.00125 + 0.0016 * (1.0 - abs(dot(N, uKeyLight)));
  vec2 d = vec2(0.0012);
  return 0.25 * (texture(uKeyDepth, q + vec3(d, 0.0)) +
                 texture(uKeyDepth, q - vec3(d, 0.0)) +
                 texture(uKeyDepth, q + vec3(d.x, -d.y, 0.0)) +
                 texture(uKeyDepth, q - vec3(d.x, -d.y, 0.0)));
}
`
