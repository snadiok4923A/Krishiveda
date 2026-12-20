import {
    ENV_UNIFORMS,
    FOG_VERT,
    FOG_FRAG,
    SNOISE,
    HASH,
    SUB_LIGHT,
    SUBSOIL,
} from "./common";

/* The flooded field surface, and the soil volume we drop into behind it. */

export const GROUND_VERT = /* glsl */ `
${ENV_UNIFORMS}
${FOG_VERT}
attribute float aT;
attribute float aContact;
varying float vT;
varying float vContact;
varying vec3 vLocal;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  vec3 pos = position;
  /* subtle natural water ripple in depressions, gentle near center */
  float damp = 1.0 - smoothstep(0.85, 1.0, aT);
  float ripple = (sin(pos.x * 2.8 + uTime * 0.45) * 0.0028 + cos(pos.z * 2.1 - uTime * 0.38) * 0.0032) * damp;
  float center = 1.0 - smoothstep(0.10, 0.52, length(pos.xz));
  pos.y = mix(pos.y + ripple, 0.005, center);

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vT = aT;
  vContact = aContact;
  vLocal = pos;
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
${SUBSOIL}
${SUB_LIGHT}
uniform vec3 uColorMud;
uniform vec3 uColorWet;
uniform vec3 uColorAlgae;
varying float vT;
varying float vContact;
varying vec3 vLocal;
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
  bool under = !gl_FrontFacing;
  // Once the lens crosses the surface there is no lit ceiling over the crown.
  if (under) {
    gl_FragColor = vec4(subsoil(vWorld - cameraPosition), 1.0);
    return;
  }
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  /* Distance from camera for LOD detail falloff */
  float dist = length(vWorld - cameraPosition);
  float detailFactor = 1.0 - smoothstep(1.5, 14.0, dist);
  float closeDetail = 1.0 - smoothstep(0.4, 6.5, dist);

  /* Compute water mask */
  float waterRaw = waterPools(vLocal);
  float waterMask = smoothstep(0.48, 0.74, waterRaw);
  float wetTransition = smoothstep(0.35, 0.64, waterRaw);

  /* Multi-scale procedural soil normal perturbation for genuine 3D texture */
  if (detailFactor > 0.01) {
    float eps = 0.016 * (1.0 + dist * 0.22);
    float hC = soilHeight(vLocal);
    float hX = soilHeight(vLocal + vec3(eps, 0.0, 0.0));
    float hZ = soilHeight(vLocal + vec3(0.0, 0.0, eps));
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
  float nMacro = fbm(vec3(vLocal.x * 0.45, 0.0, vLocal.z * 0.45));
  float nMid   = snoise(vec3(vLocal.x * 2.8, 1.2, vLocal.z * 2.8)) * 0.5 + 0.5;
  float nClod  = snoise(vec3(vLocal.x * 9.5, 0.7, vLocal.z * 9.5)) * 0.5 + 0.5;
  float nFine  = snoise(vec3(vLocal.x * 32.0, 3.1, vLocal.z * 32.0)) * 0.5 + 0.5;
  float nMicro = snoise(vec3(vLocal.x * 82.0, 5.7, vLocal.z * 82.0)) * 0.5 + 0.5;

  /* Cellular aggregate texture for realistic soil granules & crumbs */
  vec3 cell1 = soilCellular(vLocal.xz * 16.0);
  vec3 cell2 = soilCellular(vLocal.xz * 48.0);
  vec3 cell3 = soilCellular(vLocal.xz * 110.0);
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
  float crackNoise = abs(snoise(vec3(vLocal.x * 24.0, 0.0, vLocal.z * 24.0)));
  float cracks = smoothstep(0.02, 0.08, crackNoise) * (1.0 - wetTransition) * closeDetail;
  base = mix(organicHumus, base, 0.75 + 0.25 * cracks);

  /* Individual mineral & sand particles */
  float sandSpecks = smoothstep(0.74, 0.94, nMicro) * closeDetail;
  base = mix(base, mineralQuartz, sandSpecks * 0.65);

  /* Organic humus flecks */
  float humusSpecks = smoothstep(0.76, 0.96, snoise(vLocal * 58.0)) * closeDetail;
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
  vec2 shadowCoord = vLocal.xz + sunShadowOffset;
  float heroDist = length(shadowCoord);
  float heroShadow = 1.0 - exp(-heroDist * heroDist * 2.8) * 0.52;

  /* Directional sunlight calculation */
  float ndl = dot(N, L);
  float diffuseSun = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);

  /* Ambient sky fill & ground bounce */
  vec3 ambientLight = uAmbient * uAmbientI * 1.15 + vec3(0.05, 0.04, 0.03);
  vec3 directSun = uSunColor * (uSunI * diffuseSun * heroShadow * 1.10);
  vec3 col = base * (ambientLight + directSun);

  {
    /* Halfway vector for specular highlights */
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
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
  }

  /* Subsurface soil light bounce */
  col += base * subsurfaceLight(N, V, 0.0) * 0.5;

  /* ──── Soft horizon integration ──── */
  float rimFade = smoothstep(0.72, 0.98, vT);
  vec3 horizonHaze = mix(uSkyColor * 1.1, uFogColor * 1.1 + vec3(0.03, 0.04, 0.03), 0.5);
  col = mix(col, horizonHaze, rimFade);

  /* Distance fog with soft atmospheric blending */
  col = applyFog(col);

  {
    // Soft contact shade and a low, cool sheen between planted hills.
    float rim = smoothstep(0.2, 2.4, length(vLocal.xz));
    float gloss = smoothstep(0.34, 0.69, waterRaw) * pow(1.0 - clamp(dot(V, N), 0.0, 1.0), 2.0);
    col = col * mix(0.42, 0.15, rim) + vec3(0.018, 0.028, 0.021) * (0.24 + 0.7 * gloss);
    col *= 1.0 - 0.75 * vContact;
    float nearCrown = 1.0 - smoothstep(0.65, 2.0, cameraPosition.y);
    col *= mix(0.28, 0.84, nearCrown * (1.0 - rim));
    col = mix(col, vec3(0.0011, 0.0016, 0.0014), smoothstep(2.0, 8.0, vFogDepth));
  }
  gl_FragColor = vec4(col, 1.0);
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
${SUBSOIL}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uFloor;
varying vec3 vWorld;
varying vec3 vNrm;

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
