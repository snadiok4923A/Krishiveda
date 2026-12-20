import { ENV_UNIFORMS, SNOISE, SUBSOIL } from "./common";

// Only atmospheric haze is projected on the sky. The crop is world geometry.

export const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const SKY_FRAG = /* glsl */ `
${ENV_UNIFORMS}
${SNOISE}
${SUBSOIL}
uniform float uHaze;
varying vec3 vDir;

/* Multi-octave fractal noise for natural volumetric cloud billows */
float cloudFbm(vec3 p) {
  float f = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    f += amp * (snoise(p) * 0.5 + 0.5);
    p = p * 2.22 + vec3(0.17, 0.31, 0.23);
    amp *= 0.47;
  }
  return f;
}

/* High-detail fine cloud turbulence for billow edges */
float cloudDetail(vec3 p) {
  float n1 = snoise(p * 3.5) * 0.5 + 0.5;
  float n2 = snoise(p * 7.5 + vec3(1.2, 0.8, 2.1)) * 0.5 + 0.5;
  float n3 = snoise(p * 15.0) * 0.5 + 0.5;
  return n1 * 0.55 + n2 * 0.32 + n3 * 0.13;
}

void main() {
  // A broad defocused band of sunset above the green field. It only
  // reaches the lens as the seed becomes visible around the helix.
  float dusk = smoothstep(0.907, 0.96, uProgress);
  if (dusk > 0.0) {
    vec2 coord = vDir.xy / max(0.12, -vDir.z);
    float cloud = snoise(vec3(coord * 4.8, 2.1));
    float ray = coord.y + 0.17 * coord.x - 0.238 + 0.013 * cloud;
    float sun = exp(-58.0 * ray * ray - 4.9 * pow(abs(coord.x - 0.12), 2.0));
    float crown = exp(-135.0 * ray * ray - 14.0 * coord.x * coord.x);
    float leaf = exp(-16.0 * dot(coord - vec2(0.16, -0.145), coord - vec2(0.16, -0.145)));
    vec3 shade = vec3(0.0013,0.0045,0.0038)
      + vec3(0.0015,0.017,0.009) * leaf * (0.85 + 0.25 * cloud);
    vec3 light = vec3(0.285,0.083,0.041) * sun + vec3(0.21,0.102,0.027) * crown;
    // Soft out-of-focus glints at the bottom edge of the field.
    vec2 base = coord * 5.4;
    vec2 cell = floor(base);
    float glint = snoise(vec3(cell, 3.4));
    float d = length(fract(base) - 0.5 - 0.22 * vec2(glint, sin(cell.x - cell.y)));
    shade += vec3(0.023,0.035,0.017) * smoothstep(0.14,0.78,glint)
      * (1.0 - smoothstep(0.04, 0.29, d)) * (1.0 - smoothstep(-0.28, -0.057, coord.y));
    gl_FragColor = vec4(mix(subsoil(vDir), shade + light, dusk), 1.0);
    return;
  }
  // Match the unlit soil at the top and bottom of the chamber.
  float chamber = (1.0 - smoothstep(-0.025, 0.0, cameraPosition.y))
                * (1.0 - smoothstep(0.89, 0.922, uProgress));
  if (chamber >= 1.0) {
    gl_FragColor = vec4(subsoil(vDir), 1.0);
    return;
  }
  float above = smoothstep(-0.22, 0.0, cameraPosition.y);
  vec3 haze = mix(vec3(0.0028, 0.0034, 0.0036), vec3(0.00048, 0.00061, 0.00072),
                  smoothstep(0.0, 0.62, vDir.y));
  float beam = pow(max(0.0, dot(normalize(vDir), normalize(vec3(-0.14, 0.31, -1.0)))), 18.0);
  haze += vec3(0.0023, 0.0022, 0.0019) * beam;
  haze += vec3(0.00052) * snoise(vDir * vec3(4.0, 6.0, 4.0) + uTime * 0.008);
  haze *= 0.44;
  if (above == 1.0) {
    gl_FragColor = vec4(haze, 1.0);
    return;
  }
  float up = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 sunDir = normalize(uSunDir);

  /* ── Dark fallback: for underground / deep biology chapters ── */
  vec3 darkHorizon = uFogColor;
  vec3 darkZenith  = uSkyColor * 1.15;
  vec3 darkGround  = uFogColor * 0.5;
  vec3 darkCol = mix(darkGround, darkHorizon, smoothstep(0.0, 0.5, up));
  darkCol = mix(darkCol, darkZenith, smoothstep(0.5, 1.0, up));

  /* Low mist banding for deep subterranean sections */
  float darkBand = snoise(vec3(vDir.x * 2.4, vDir.y * 5.5, vDir.z * 2.4) + uTime * 0.008) * 0.5 + 0.5;
  darkCol += uSkyColor * darkBand * 0.14 * uHaze * (1.0 - smoothstep(0.35, 0.9, up));

  /* ── Detailed Moody Cloudy Sky (Paddy Field Chapters) ── */
  /* Deeper, more atmospheric sky background */
  vec3 horizonBase = mix(
    vec3(0.045, 0.065, 0.055),
    vec3(0.065, 0.085, 0.075),
    smoothstep(0.0, 0.2, up)
  );

  vec3 horizonWarm = mix(
    horizonBase,
    vec3(0.095, 0.085, 0.065),
    smoothstep(0.1, 0.3, up) * (1.0 - smoothstep(0.3, 0.5, up))
  );

  vec3 midSky = mix(
    vec3(0.04, 0.065, 0.08),
    vec3(0.025, 0.045, 0.065),
    smoothstep(0.0, 1.0, up)
  );

  vec3 naturalCol = mix(horizonWarm, midSky, smoothstep(0.18, 0.58, up));
  naturalCol = mix(naturalCol, uSkyColor * 0.85, smoothstep(0.55, 1.0, up));

  /* Horizon atmospheric haze */
  float horizonHaze = exp(-up * 4.2) * 0.28;
  vec3 hazeColor = mix(vec3(0.08, 0.08, 0.065), vec3(0.06, 0.075, 0.065), 0.6);
  naturalCol = mix(naturalCol, hazeColor, horizonHaze * uHaze);

  /* Sun forward scattering / subtle atmospheric halo */
  float sunScatter = max(dot(vDir, sunDir), 0.0);
  float scatter = pow(sunScatter, 3.5) * 0.055 + pow(sunScatter, 14.0) * 0.065;
  naturalCol += uSunColor * scatter * uSunI * uHaze;

  /* ── Multi-Layer Detailed Cloud Formations ── */
  if (up > 0.02 && uHaze > 0.05) {
    /* 1. Main Cumulus / Stratocumulus Banks */
    vec3 p1 = vec3(
      vDir.x * 2.4 + uTime * 0.0035,
      vDir.y * 1.6 / max(vDir.y * 0.65 + 0.35, 0.18),
      vDir.z * 2.4 + uTime * 0.0025
    );

    /* Domain warp for natural organic vortices and billow shapes */
    float warpX = snoise(p1 * 1.4 + vec3(uTime * 0.002)) * 0.35;
    float warpZ = snoise(p1 * 1.4 + vec3(4.3, 1.1, uTime * 0.002)) * 0.35;
    vec3 warpedP1 = p1 + vec3(warpX, 0.0, warpZ);

    float fbm1 = cloudFbm(warpedP1 * 1.15);
    float det1 = cloudDetail(warpedP1 * 1.8);
    float billows = fbm1 * 0.68 + det1 * 0.32;

    /* Altitude mask for lower/mid cloud deck */
    float deckMask = smoothstep(0.03, 0.18, up) * (1.0 - smoothstep(0.85, 0.98, up));
    float cloudAlpha = smoothstep(0.38, 0.65, billows) * deckMask * uHaze;

    if (cloudAlpha > 0.003) {
      /* Volumetric lighting & edge transmission */
      float sunOnCloud = pow(sunScatter, 2.0) * 0.55 + 0.45;
      float silverLining = pow(sunScatter, 4.5) * (1.0 - smoothstep(0.5, 0.75, billows)) * 0.65;
      float underDarkening = smoothstep(0.05, 0.45, up) * 0.4 + 0.6;

      /* Moody, realistic overcast palette */
      vec3 cloudBaseShade = vec3(0.045, 0.06, 0.07) * underDarkening;
      vec3 cloudMidLit    = vec3(0.13, 0.14, 0.13);
      vec3 cloudSunRim    = vec3(0.20, 0.19, 0.15);

      vec3 cCol = mix(cloudBaseShade, cloudMidLit, sunOnCloud * uSunI);
      cCol = mix(cCol, cloudSunRim, silverLining * uSunI);

      naturalCol = mix(naturalCol, cCol, cloudAlpha * 0.88);
    }

    /* 2. Altocumulus ripple wave sheets (mid sky) */
    vec3 p2 = vec3(vDir.x * 4.8 + uTime * 0.005, vDir.y * 3.4, vDir.z * 4.8);
    float rippleWaves = sin(p2.x * 3.2 + p2.z * 2.8 + snoise(p2) * 2.0) * 0.5 + 0.5;
    float altocumulus = rippleWaves * snoise(p2 * 1.8) * 0.5 + 0.25;
    float altoMask = smoothstep(0.22, 0.65, up) * (1.0 - smoothstep(0.75, 0.95, up));
    float altoAlpha = smoothstep(0.42, 0.72, altocumulus) * altoMask * uHaze * 0.35;
    if (altoAlpha > 0.005) {
      vec3 altoCol = mix(vec3(0.06, 0.08, 0.09), vec3(0.12, 0.13, 0.12), sunScatter * 0.5 + 0.5);
      naturalCol = mix(naturalCol, altoCol, altoAlpha);
    }

    /* 3. High Cirrus filament streaks */
    vec3 p3 = vec3(vDir.x * 6.5 + uTime * 0.007, vDir.y * 4.2, vDir.z * 6.5);
    float cirrusFbm = snoise(p3 * 0.8) * 0.6 + snoise(p3 * 2.4) * 0.4;
    float cirrusMask = smoothstep(0.4, 0.85, up);
    float cirrusAlpha = smoothstep(0.48, 0.78, cirrusFbm) * cirrusMask * uHaze * 0.28;
    if (cirrusAlpha > 0.005) {
      vec3 cirrusCol = vec3(0.12, 0.13, 0.13) * (0.85 + 0.4 * sunScatter);
      naturalCol = mix(naturalCol, cirrusCol, cirrusAlpha);
    }
  }

  /* ── Blend: natural cloudy sky → deep dark subterranean ── */
  vec3 col = mix(darkCol, naturalCol, uHaze);

  /* Sun disc (filtered through overcast atmosphere) */
  float s = max(dot(vDir, sunDir), 0.0);
  col += uSunColor * pow(s, 160.0) * 0.55 * uSunI;
  col += uSunColor * pow(s, 12.0) * 0.08 * uSunI;
  col += uSunColor * pow(s, 4.0) * 0.03 * uSunI * uHaze;

  if (above > 0.0) col = mix(col, haze, above);
  if (chamber > 0.0) col = mix(col, subsoil(vDir), chamber);
  gl_FragColor = vec4(col, 1.0);
}
`;
