import { SNOISE } from './common'
import { EMBRYO_FOCUS, FLAT } from '../geometry/grain'

export const SEED_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW, vWorld, vLocal;
void main() {
  vUv = uv;
  vLocal = position;
  vNormalW = normalize((vec4(normalMatrix * normal, 0.0) * viewMatrix).xyz);
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

// The long axis is Y. A camera-facing section in the basal third exposes
// the bran, starchy tissue and embryo without cutting off the tip of the hull.
export const SEED_FRAG = /* glsl */ `
${SNOISE}
uniform vec2 uView;
uniform float uSection, uReveal;
varying vec2 vUv;
varying vec3 vNormalW, vWorld, vLocal;

void main() {
  vec2 radial = normalize(vec2(vLocal.x, vLocal.z / ${FLAT}) + vec2(0.0000001));
  float side = dot(radial, vec2(uView.y, -uView.x));
  float t = vLocal.y + 0.5;
  float lip = 0.0;
  float shadow = 1.0;
  float top = 0.315 + 0.104 * side + 0.012 * side * side;
  #if defined(HULL) || defined(BRAN)
    float facing = dot(radial, uView);
    float section = max(t - top, 0.031 - t);
    #ifdef BRAN
      section += 0.032;
      float gap = 0.605;
    #else
      float gap = 0.41;
    #endif
    // Only open the lower cutaway around the embryo, keeping the tip intact.
    section -= (1.0 - uSection) * 0.095;
    float edge = max(section, 0.21 * (gap - facing));
    if (edge < 0.0) discard;
    lip = 1.0 - smoothstep(0.0, 0.007, edge);
  #endif

  vec3 N = normalize(vNormalW);
  if (!gl_FrontFacing) N *= -1.0;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 base;
  float tooth = snoise(vLocal * 113.0);
  float glint = 0.068;
  #if defined(HULL) || defined(SCALE) || defined(AWN)
    // Winding veins, shorter straw fibres, and the shadows at their edges.
    float a = atan(radial.y, radial.x);
    float grain = snoise(vec3(radial * 4.0, t * 6.0));
    float rib = 9.0 * (a + 0.036 * sin(8.0 * t + a) + 0.022 * grain);
    float fibre = snoise(vec3(radial * 21.0, 12.0 * t + grain * 0.7));
    float phase = 65.0 * a + 1.6 * grain + 0.65 * sin(t*19.0 + 3.0*a);
    float thread = sin(phase) * (1.0 - smoothstep(1.2, 3.0, fwidth(phase)));
    float groove = pow(0.5 - 0.5 * cos(rib), 5.0);
    base = mix(vec3(0.24,0.110,0.036), vec3(0.86,0.64,0.35), 0.49 + 0.39*grain + 0.18*t);
    base *= 1.0 + 0.20*fibre + 0.055*thread - 0.44*groove + 0.06*tooth;
    #ifndef SIMPLE
      float stria = snoise(vec3(48.0 * radial, 22.0*t + grain));
      stria *= 1.0 - smoothstep(0.44, 1.32, length(fwidth(radial)) * 35.0);
      base *= 1.0 + 0.09 * stria;
      N = normalize(N + cross(N, vec3(0.0, 1.0, 0.0)) * (0.10 * stria + 0.04 * thread));
    #endif
    #ifdef HULL
      float end = smoothstep(0.82, 1.0, t) + (1.0 - smoothstep(0.0, 0.14, t));
      base *= 1.0 - 0.44 * end;
    #endif
    #ifdef SCALE
      base *= 1.13 - 0.44 * pow(max(0.0, sin(3.14159 * vUv.x)), 3.0);
    #endif
  #elif defined(BRAN)
    base = vec3(0.57,0.293,0.105) * (0.90 + tooth * 0.17);
    shadow = 0.55 + 0.45 * smoothstep(0.0, 0.022, top - t);
  #elif defined(GERM)
    // Warm cotyledon and a recessed crease running along the embryo.
    float mid = 0.50 + 0.08 * sin(7.0 * vUv.y);
    float crease = 1.0 - smoothstep(0.02, 0.145, abs(vUv.x - mid));
    base = mix(vec3(0.38,0.177,0.046), vec3(0.90,0.59,0.214), vUv.y);
    float bud = length((vUv - vec2(0.5, 0.33)) * vec2(4.4, 5.2));
    base *= 1.0 - 0.60 * crease + 0.07 * tooth - 0.35 * exp(-15.0 * pow(abs(bud - 0.87), 2.0));
  #else
    base = vec3(0.86,0.72,0.51) * (1.0 + 0.14*tooth);
    // Shade the recess around the embryo and the edge of the bran.
    float distanceToRim = min(top - t - 0.032, 0.12 * (0.80 - abs(side)));
    float recess = length(vec2((side-0.055)*1.8, (t-0.15)*9.0));
    shadow = mix(1.0, (0.55 + 0.45*smoothstep(0.0,0.038,distanceToRim))
      * (0.53 + 0.47*smoothstep(0.65,1.27,recess)), uSection);
  #endif

  vec3 L = normalize(vec3(-0.76, 0.53, 0.47));
  float key = max(0.0, (dot(N,L) + 0.22) / 1.22);
  float back = max(0.0, dot(N, normalize(vec3(0.94,0.34,-0.20))));
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.8);
  vec3 amber = vec3(1.0,0.59,0.25);
  vec3 colour = base * (vec3(0.178,0.155,0.126) + vec3(0.83,0.88,0.87) * key + 1.43 * amber * back);
  colour += glint * pow(max(dot(N, normalize(L + V)), 0.0), 19.0);
  colour += amber * (0.22 * lip + 0.32 * rim + 0.40 * back * back);
  float alpha = uReveal + (1.0 - uReveal) * rim * smoothstep(0.0, 0.25, uReveal);
  #ifdef GERM
    // A softly lit, translucent pocket in the fold closes around the helix.
    // Work in tissue coordinates so the glow follows the rotating cutaway.
    vec2 centre = vec2(${EMBRYO_FOCUS.x}, ${EMBRYO_FOCUS.y});
    vec2 q = (vLocal.xy - centre) / vec2(0.028, 0.049);
    float fold = length(q) + 0.016 * tooth;
    float boundary = 1.0 - 0.79 * uSection;
    float d = fold - boundary;
    float soft = max(0.012, fwidth(d));
    float edge = 1.0 - smoothstep(0.0, soft * 1.7, abs(d));
    float aura = exp(-5.0 * abs(d));
    float openAmount = 1.0 - smoothstep(0.71, 1.0, uSection);
    float speckle = snoise(vLocal * 590.0);
    float glints = smoothstep(0.48, 0.89, speckle) * exp(-10.0 * abs(d));
    vec3 interior = vec3(0.013, 0.004, 0.002) * (1.0 + 0.36 * tooth);
    colour *= 1.0 - openAmount * (0.27 + 0.07 * speckle);
    colour = mix(colour, interior, openAmount * (1.0 - smoothstep(-0.08, 0.29, d)));
    float light = 0.85 + 0.31 * tooth + 0.42 * q.x * q.y;
    colour += amber * openAmount * (0.57 * edge + 0.20 * aura + 0.73 * glints) * light;
    colour += vec3(1.0,0.48,0.11) * exp(-12.0 * dot(q,q)) * 1.8 * uSection * openAmount;
    alpha = uReveal;
  #endif
  gl_FragColor = vec4(colour * shadow, alpha);
}
`
