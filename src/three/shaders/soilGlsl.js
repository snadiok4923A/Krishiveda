import { FIELD_FRAG } from "./fieldGlsl";
import {
    ENV_UNIFORMS,
    FOG_VERT,
    FOG_FRAG,
    SNOISE,
    HASH,
    SUB_LIGHT,
} from "./common";

/* The flooded field surface, and the soil volume we drop into behind it. */

export const GROUND_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute float aT;
varying float vT;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  vec3 pos = position;
  /* subtle natural water ripple in depressions, gentle near center */
  float damp = 1.0 - smoothstep(0.85, 1.0, aT);
  float ripple = (sin(pos.x * 2.8 + uTime * 0.45) * 0.0028 + cos(pos.z * 2.1 - uTime * 0.38) * 0.0032) * damp;
  pos.y += ripple;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vT = aT;
  vUv = uv;
  vWorld = world.xyz;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const GROUND_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${HASH}
${SNOISE}
${SUB_LIGHT}
${FIELD_FRAG}
uniform vec3 uColorMud;
uniform vec3 uColorWet;
uniform vec3 uColorAlgae;
varying float vT;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNrm;

/* Cellular / Voronoi distance for soil particle aggregates and pebble granules */
vec3 soilCellular(vec2 p) {
  vec2 ip = floor(p);
  vec2 fp = fract(p);
  float d1 = 1.0;
  float d2 = 1.0;
  vec2 id = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash21(dot(ip + g, vec2(127.1, 311.7)));
      vec2 r = g + o - fp;
      float d = dot(r, r);
      if (d < d1) {
        d2 = d1;
        d1 = d;
        id = ip + g;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }
  return vec3(sqrt(d1), sqrt(d2), hash11(dot(id, vec2(1.0, 57.0))));
}

/* Multi-frequency procedural soil heightfield for 3D micro-relief bump mapping */
float soilHeight(vec3 p) {
  /* Macro till clods & furrows */
  float clods = snoise(p * 4.2) * 0.5 + 0.5;
  /* Medium aggregates / crumbs */
  float crumbs = snoise(p * 14.0) * 0.5 + 0.5;
  /* Granular soil particles & sand */
  float grain = snoise(p * 42.0) * 0.5 + 0.5;
  /* Micro silt & mineral granules */
  float micro = snoise(p * 92.0) * 0.5 + 0.5;
  return clods * 0.40 + crumbs * 0.32 + grain * 0.20 + micro * 0.08;
}

/* Water pooling calculation */
float waterPools(vec3 p) {
  float macro = fbm(vec3(p.x * 0.9, 0.0, p.z * 0.9));
  float puddles = snoise(vec3(p.x * 2.4, 0.0, p.z * 2.4)) * 0.5 + 0.5;
  return clamp(macro * 0.62 + puddles * 0.38, 0.0, 1.0);
}

void main() {
  vec3 N = normalize(vNrm);
  // Still write depth to hide roots until the camera crosses the surface.
  // Keep the distant ground identical to the sky, even at a grazing angle.
  float radius = length(vWorld.xz);
  float descent = 1.0 - smoothstep(0.32, 0.78, cameraPosition.y);
  // Reveal the surface from the bottom of the frame towards the horizon.
  float front = 3.3 * descent;
  float nearSoil = 1.0 - smoothstep(front - 1.25, front, vFogDepth);
  float soil = mix(1.0, nearSoil, smoothstep(-0.055, 0.07, cameraPosition.y));
  vec3 field = vec3(0.0);
  if (soil < 1.0) {
    float contact = mix(0.25, 1.0, smoothstep(0.05, 0.36, radius));
    field = fieldColor() * contact;
    if (soil == 0.0) {
      gl_FragColor = vec4(field, 1.0);
      return;
    }
  }
  bool under = !gl_FrontFacing;
  if (under) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  /* Distance from camera for LOD detail falloff */
  float dist = length(vWorld - cameraPosition);
  float detailFactor = 1.0 - smoothstep(1.5, 14.0, dist);
  float closeDetail = 1.0 - smoothstep(0.4, 6.5, dist);

  /* Compute water mask */
  float waterRaw = waterPools(vWorld);
  float waterMask = smoothstep(0.48, 0.74, waterRaw);
  float wetTransition = smoothstep(0.35, 0.64, waterRaw);

  /* Multi-scale procedural soil normal perturbation for genuine 3D texture */
  if (!under && detailFactor > 0.01) {
    float eps = 0.016 * (1.0 + dist * 0.22);
    float hC = soilHeight(vWorld);
    float hX = soilHeight(vWorld + vec3(eps, 0.0, 0.0));
    float hZ = soilHeight(vWorld + vec3(0.0, 0.0, eps));
    vec3 grad = vec3((hX - hC) / eps, 0.0, (hZ - hC) / eps);
    /* Flatten normal where water is pooling, heighten on rough soil crumbs */
    float bumpWeight = (1.0 - waterMask * 0.9) * detailFactor * 0.42;
    N = normalize(N + vec3(-grad.x, 0.0, -grad.z) * bumpWeight);
  }

  /* Deeper, richer agricultural soil color palette */
  vec3 soilDeepLoam   = vec3(0.10, 0.068, 0.040); // dark fertile humus loam
  vec3 soilWarmBrown  = vec3(0.16, 0.110, 0.068); // rich dark agricultural earth
  vec3 soilOchre      = vec3(0.23, 0.155, 0.090); // moist earthy loam & silt clods
  vec3 soilLightCrumb = vec3(0.30, 0.205, 0.125); // sunlit soil crumb edges
  vec3 soilWetMud     = vec3(0.07, 0.048, 0.030); // saturated dark wet mud
  vec3 mineralQuartz  = vec3(0.34, 0.28, 0.20);   // quartz sand / mineral granules
  vec3 organicHumus   = vec3(0.035, 0.022, 0.012); // decomposed carbonaceous organic flecks
  vec3 algaeFlora     = vec3(0.10, 0.15, 0.08);   // subtle living organic crust

  /* Multi-scale soil noise components */
  float nMacro = fbm(vec3(vWorld.x * 0.45, 0.0, vWorld.z * 0.45));
  float nMid   = snoise(vec3(vWorld.x * 2.8, 1.2, vWorld.z * 2.8)) * 0.5 + 0.5;
  float nClod  = snoise(vec3(vWorld.x * 9.5, 0.7, vWorld.z * 9.5)) * 0.5 + 0.5;
  float nFine  = snoise(vec3(vWorld.x * 32.0, 3.1, vWorld.z * 32.0)) * 0.5 + 0.5;
  float nMicro = snoise(vec3(vWorld.x * 82.0, 5.7, vWorld.z * 82.0)) * 0.5 + 0.5;

  /* Cellular aggregate texture for realistic soil granules & crumbs */
  vec3 cell1 = soilCellular(vWorld.xz * 16.0);
  vec3 cell2 = soilCellular(vWorld.xz * 48.0);
  vec3 cell3 = soilCellular(vWorld.xz * 110.0);
  float particleCrumb = smoothstep(0.08, 0.45, cell1.y - cell1.x);
  float microParticle = smoothstep(0.05, 0.40, cell2.y - cell2.x);
  float nanoGrain     = smoothstep(0.04, 0.35, cell3.y - cell3.x);

  /* Build rich deep base soil color */
  vec3 base = mix(soilDeepLoam, soilWarmBrown, clamp(nMacro * 0.55 + 0.5, 0.0, 1.0));
  base = mix(base, soilOchre, nMid * 0.42);
  base = mix(base, soilLightCrumb, nClod * particleCrumb * 0.32);

  /* Add fine grain & soil particle color variance */
  float grainVar = (cell2.z - 0.5) * 0.35;
  base += vec3(grainVar * 0.05, grainVar * 0.038, grainVar * 0.02);

  /* Micro-cracks in dried soil ridges between wet channels */
  float crackNoise = abs(snoise(vec3(vWorld.x * 24.0, 0.0, vWorld.z * 24.0)));
  float cracks = smoothstep(0.02, 0.08, crackNoise) * (1.0 - wetTransition) * closeDetail;
  base = mix(organicHumus, base, 0.75 + 0.25 * cracks);

  /* Individual mineral & sand particles */
  float sandSpecks = smoothstep(0.74, 0.94, nMicro) * closeDetail;
  base = mix(base, mineralQuartz, sandSpecks * 0.65);

  /* Organic humus flecks */
  float humusSpecks = smoothstep(0.76, 0.96, snoise(vWorld * 58.0)) * closeDetail;
  base = mix(base, organicHumus, humusSpecks * 0.78);

  /* Saturated wet mud in depressions and moisture margins */
  base = mix(base, soilWetMud, wetTransition * 0.78);

  /* Subtle living algae & micro-flora in moist hollows */
  float algaeMask = smoothstep(0.52, 0.82, nMacro) * wetTransition;
  base = mix(base, algaeFlora, algaeMask * 0.38);

  /* Multi-frequency micro grain modulation */
  base *= 0.86 + 0.28 * nFine;
  base *= 0.90 + 0.20 * microParticle;
  base *= 0.94 + 0.12 * nanoGrain;

  /* ── Soft Directional Plant Shadows on Flooded Soil ── */
  /* Hero plant cast shadow offset along the projected sun ray */
  vec2 sunShadowOffset = -uSunDir.xz * 0.08;
  vec2 shadowCoord = vWorld.xz + sunShadowOffset;
  float heroDist = length(shadowCoord);
  float heroShadow = 1.0 - exp(-heroDist * heroDist * 2.8) * 0.52;

  /* Directional sunlight calculation */
  float ndl = dot(N, L);
  float diffuseSun = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);

  /* Ambient sky fill & ground bounce */
  vec3 ambientLight = uAmbient * uAmbientI * 1.15 + vec3(0.05, 0.04, 0.03);
  vec3 directSun = uSunColor * (uSunI * diffuseSun * heroShadow * 1.10);
  vec3 col = base * (ambientLight + directSun);

  if (!under) {
    /* Halfway vector for specular highlights */
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float ndv = max(dot(N, V), 0.0);
    float fres = pow(1.0 - ndv, 4.0);

    /* 1. Water pools: sky reflection and sun specular */
    float waterReflect = waterMask * (1.0 - closeDetail * 0.35);
    vec3 waterSkyColor = mix(uSkyColor * 1.15, vec3(0.12, 0.16, 0.14), 0.5);
    col += waterSkyColor * fres * waterReflect * 0.90;

    /* Sun glint on water surface with canopy shadow attenuation */
    float sunGlintSharp = pow(ndh, 140.0) * 1.1 * uSunI * waterReflect * heroShadow;
    float sunGlintSoft  = pow(ndh, 24.0) * 0.14 * uSunI * waterReflect * heroShadow;
    col += uSunColor * (sunGlintSharp + sunGlintSoft);

    /* 2. Moist soil sheen on damp mud around water */
    float mudSheen = wetTransition * (1.0 - waterMask) * 0.65;
    col += vec3(0.14, 0.11, 0.08) * pow(ndh, 16.0) * mudSheen * uSunI * 0.28 * heroShadow;
    col += uSkyColor * fres * mudSheen * 0.18;

    /* 3. Micro-facet mineral glints on dry quartz sand particles */
    float sandGlint = pow(ndh, 50.0) * sandSpecks * uSunI * 0.45 * heroShadow;
    col += mineralQuartz * sandGlint;
  } else {
    /* Seen from below: lit ceiling of the subterranean world */
    col = base * 0.65 * (0.35 + 1.5 * uSoilLight);
    col += vec3(0.85, 0.55, 0.28) * uSoilLight * 0.4;
  }

  /* Subsurface soil light bounce */
  col += base * subsurfaceLight(N, V, 0.0) * 0.5;

  /* ──── Soft horizon integration ──── */
  float rimFade = smoothstep(0.72, 0.98, vT);
  vec3 horizonHaze = mix(uSkyColor * 1.1, uFogColor * 1.1 + vec3(0.03, 0.04, 0.03), 0.5);
  col = mix(col, horizonHaze, rimFade);

  /* Distance fog with soft atmospheric blending */
  col = applyFog(col);

  gl_FragColor = vec4(mix(field, col, soil), 1.0);
}
`;

export const SOIL_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

export const SOIL_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${FOG_FRAG}
${HASH}
${SNOISE}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uFloor;
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  /* Rich geological strata and sedimentary soil layers */
  float warp = fbm(vec3(vWorld.x * 0.5, vWorld.y * 0.9, vWorld.z * 0.5));
  float subWarp = snoise(vec3(vWorld.x * 2.2, vWorld.y * 4.1, vWorld.z * 2.2));
  float bands = 0.5 + 0.5 * sin(vWorld.y * 3.8 + warp * 2.4 + subWarp * 0.4);

  /* Rich subterranean soil colors */
  vec3 strataDark = mix(uColorA, vec3(0.12, 0.08, 0.05), 0.4);
  vec3 strataMid  = mix(uColorB, vec3(0.24, 0.16, 0.09), 0.35);
  vec3 strataWarm = vec3(0.34, 0.22, 0.12);

  vec3 col = mix(strataDark, strataMid, clamp(bands * 0.75 + warp * 0.25, 0.0, 1.0));
  col = mix(col, strataWarm, smoothstep(0.68, 0.95, subWarp) * 0.35);

  /* Dense mineral grit, pebbles & porous soil particles */
  float grit1 = snoise(vWorld * 14.0) * 0.5 + 0.5;
  float grit2 = snoise(vWorld * 38.0) * 0.5 + 0.5;
  float microGrit = snoise(vWorld * 85.0) * 0.5 + 0.5;

  col *= 0.82 + 0.36 * (grit1 * 0.6 + grit2 * 0.4);
  col *= 0.90 + 0.20 * microGrit;

  /* Sparkling mineral inclusions / quartz crystals in soil */
  float crystal = smoothstep(0.82, 0.98, microGrit);
  col += vec3(0.55, 0.44, 0.30) * crystal * 0.35;

  /* Organic root debris & iron oxide streaks */
  float ironStreak = smoothstep(0.72, 0.92, snoise(vec3(vWorld.x * 1.2, vWorld.y * 12.0, vWorld.z * 1.2)));
  col = mix(col, vec3(0.40, 0.20, 0.10), ironStreak * 0.3);

  /* Light bleeding down from the surface into subterranean earth */
  float fall = exp(vWorld.y * 0.55);
  col *= 0.26 + 1.80 * uSoilLight * fall;

  /* Fade out cleanly at surface line and floor without pitch-black banding */
  float top = smoothstep(0.05, -0.32, vWorld.y);
  float bottom = 1.0 - smoothstep(uFloor + 0.45, uFloor, vWorld.y);
  vec3 soilFog = uFogColor * 1.1 + vec3(0.03, 0.025, 0.018);
  col = mix(soilFog, col, clamp(top * bottom, 0.0, 1.0));
  col = applyFog(col);

  gl_FragColor = vec4(col, 1.0);
}
`;
