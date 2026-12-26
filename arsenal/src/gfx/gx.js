/* gx.js — what every lit material of an arena gets on top of the renderer's own shader: the sun's shadow of the whole arena, light from the sky and from sunlit walls at that place, haze that lies low and glows round the sun, relief of the surfaces, wet ground. Off (key '') nothing changes, so the arsenal and the menus stay as they are. */
import { Material, ShaderChunk, Vector2, Vector3, Vector4, Matrix4, Color } from 'three';
export const GX = { key: '', soft: 2, fog: 0, probe: 0, sun: 0, wet: 0,
  uni: { gxSun: { value: null }, gxSM: { value: new Matrix4() }, gxSI: { value: new Vector4(1 / 2048, 1, 0, .1) } /* texel, on, bias, normal offset */, gxDyn: { value: null }, gxDM: { value: new Matrix4() }, gxDI: { value: new Vector4(1 / 1024, 0, .0008, .03) }, gxP0: { value: null }, gxP1: { value: null }, gxPO: { value: new Vector3() }, gxPS: { value: new Vector3(1, 1, 1) }, gxPK: { value: new Vector4(0, .3, 1, 1) } /* how much, floor, bounce, in the open */, gxSD: { value: new Vector3(0, 1, 0) }, gxSC: { value: new Color(1, 1, 1) }, gxF: { value: new Vector4(0, 4, .3, 0) } /* density, height, glow, ground */, gxW: { value: new Vector4(0, 0, 0, 0) } /* wet, puddles, snow, time */, gxRM: { value: new Matrix4() }, gxRain: { value: null } } };
export const setKey = () => { GX.key = GX.on ? `gx${GX.sun ? GX.soft + (GX.dyn ? 'd' : '') : 0}${GX.probe}${GX.fog}${GX.wet}${GX.mir ? 'm' : ''}` : ''; };
const PARS = () => `
uniform vec4 gxPK, gxF, gxW; uniform vec3 gxSD, gxSC;
${GX.mir ? 'float gxMir = 0.;' : ''}
${GX.sun ? `${GX.dyn ? 'uniform highp sampler2DShadow gxDyn; uniform mat4 gxDM; uniform vec4 gxDI; /* round the player: finer, with everything that stands or moves. x: light, y: how much this map counts here */ vec2 gxNear(vec3 P, vec3 N){ if (gxDI.y < .5) return vec2(1., 0.); float nl = clamp(dot(N, gxSD), 0., 1.); vec3 c = (gxDM * vec4(P + N * gxDI.w * (1.25 - nl), 1.)).xyz * .5 + .5; vec2 q = abs(c.xy - .5) * 2.; float k = 1. - smoothstep(.82, .97, max(q.x, q.y)); if (k <= 0. || c.z > 1. || c.z < 0.) return vec2(1., 0.); c.z -= gxDI.z; float s = 0., a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a)); for (int i = 0; i < 10; i++) { float r = sqrt((float(i) + .5) / 10.), t = float(i) * 2.3999632; s += texture(gxDyn, vec3(c.xy + m * vec2(cos(t), sin(t)) * r * gxDI.x * 2.1, c.z)); } return vec2(s * .1, k); }' : ''} uniform highp sampler2DShadow gxSun; uniform mat4 gxSM; uniform vec4 gxSI;
float gxIgn(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float gxShade(vec3 P, vec3 N){ if (gxSI.y < .5) return 1.; float nl = clamp(dot(N, gxSD), 0., 1.); vec4 q = gxSM * vec4(P + N * gxSI.w * (1.15 - nl), 1.); vec3 c = q.xyz * .5 + .5; if (c.x < .001 || c.x > .999 || c.y < .001 || c.y > .999 || c.z > 1.) return 1.; c.z -= gxSI.z; float s = 0.;
 ${GX.soft <= 1 ? 'vec2 e = vec2(gxSI.x * .5); for (int i = 0; i < 4; i++) s += texture(gxSun, vec3(c.xy + (i < 2 ? vec2(i == 0 ? -e.x : e.x, -e.y) : vec2(i == 2 ? -e.x : e.x, e.y)), c.z)); return s * .25;' : `float a = gxIgn(gl_FragCoord.xy) * 6.2831853; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a)); float w = gxSI.x * ${GX.soft >= 3 ? '3.2' : '2.'}; for (int i = 0; i < ${GX.soft >= 3 ? 14 : 8}; i++) { float r = sqrt((float(i) + .5) / ${GX.soft >= 3 ? '14.' : '8.'}), t = float(i) * 2.3999632; s += texture(gxSun, vec3(c.xy + m * vec2(cos(t), sin(t)) * r * w, c.z)); } return s / ${GX.soft >= 3 ? '14.' : '8.'};`} }` : 'float gxShade(vec3 P, vec3 N){ return 1.; }'}
${GX.probe ? 'uniform highp sampler3D gxP0, gxP1; uniform vec3 gxPO, gxPS;' : ''}
${GX.wet ? 'uniform highp sampler2DShadow gxRain; uniform mat4 gxRM; float gxOpen(vec3 P){ vec3 c = (gxRM * vec4(P + vec3(0., .12, 0.), 1.)).xyz * .5 + .5; return texture(gxRain, vec3(c.xy, c.z - .001)); } float gxn1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float gxn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(gxn1(i), gxn1(i + vec2(1., 0.)), f.x), mix(gxn1(i + vec2(0., 1.)), gxn1(i + 1.), f.x), f.y); }' : ''}

#ifdef FLAT_SHADED
#define GXGN normal
#else
#define GXGN normalize(vNormal)
#endif
vec3 gxAt(){ return cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz; } vec3 gxUp(vec3 n){ return normalize((vec4(n, 0.) * viewMatrix).xyz); }
`;
/* the relief of one surface out of its second picture. The lie of the picture comes from how it changes across the screen */
const SURF = `
vec4 gxB; vec3 gxNb; void gxFrame(){ vec3 p = -vViewPosition, dx = dFdx(p), dy = dFdy(p); vec2 ux = dFdx(vMapUv), uy = dFdy(vMapUv); vec3 n = GXGN; vec3 a = cross(dy, n), b = cross(n, dx); vec3 T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y; float k = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12)); vec3 t = vec3(gxB.xy * 2. - 1., 0.); t.z = sqrt(max(0., 1. - dot(t.xy, t.xy))); gxNb = normalize(T * k * t.x + B * k * t.y + n * t.z); }`;
export function gx(sh, m) {
  if (!GX.key || !sh.fragmentShader.includes('#include <lights_fragment_begin>')) return; Object.assign(sh.uniforms, GX.uni); const s = m.gxs, rel = s && s.b; /* the same holder for every version of the shader: the renderer goes back to an earlier version without asking for its values again */ if (s) sh.uniforms.gxTB = s.u; let f = sh.fragmentShader;
  f = f.replace('#include <common>', '#include <common>\n' + (rel ? 'uniform sampler2D gxTB;\n' : ''));
  f = f.replace('void main() {', PARS() + (rel ? SURF : '') + 'void main() {');
  if (s) { f = f.replace('#include <map_fragment>', `vec4 sA = texture2D(map, vMapUv); diffuseColor.rgb *= sA.rgb * sA.rgb; ${rel ? 'gxB = texture2D(gxTB, vMapUv);' : ''}
 { /* the same tile never looks the same twice: slow changes of tone over the whole wall */ vec3 q = gxAt() * .23; float v = sin(q.x * 1.7 + q.z * 1.1) * sin(q.z * 1.9 - q.y * 1.3 + .7) + .5 * sin(q.x * 4.1 - q.z * 3.3 + q.y * 2.7); diffuseColor.rgb *= 1. + v * .07; }`);
    f = f.replace('#include <color_fragment>', `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n diffuseColor.rgb *= mix(vColor.rgb, vec3(1.), gxPK.x * .55);\n #endif`);
    if (rel) f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * gxB.z / .85; roughnessFactor = clamp(roughnessFactor, .06, 1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = clamp(gxB.w, 0., 1.);').replace('#include <normal_fragment_maps>', 'gxFrame(); normal = gxNb;');
    if (GX.wet) f = f.replace('#include <lights_physical_fragment>', `{ vec3 P = gxAt(), U = gxUp(normal); vec3 Ug = gxUp(GXGN); if (gxW.x + gxW.z > .01) { float op = gxOpen(P); float up = smoothstep(.55, .95, Ug.y); float w = gxW.x * op * mix(.45, 1., up); float pud = smoothstep(.56, .66, gxn2(P.xz * .42) * .65 + gxn2(P.xz * 1.3 + 7.) * .35 + ${rel ? '(.5 - gxB.z) * .1' : '0.'}) * up * gxW.y * op * step(P.y, 40.); diffuseColor.rgb *= 1. - w * .34 - pud * .16; roughnessFactor = mix(roughnessFactor, roughnessFactor * .42 + .05, w); roughnessFactor = mix(roughnessFactor, .05, pud); metalnessFactor *= 1. - pud; ${GX.mir ? 'gxMir = max(gxMir, max(pud, w * up * .25));' : ''} float rp = 0.; if (pud > .01) { vec2 q = P.xz * 2.2, i = floor(q), g = fract(q) - .5; float t = fract(gxW.w * 1.3 + gxn1(i)), d = length(g) - t * .45; rp = sin(d * 60.) * smoothstep(.06, 0., abs(d)) * (1. - t) * gxW.x; vec2 dv = normalize(g + 1e-4) * rp * .22; normal = normalize(mix(normal, GXGN, pud * .97) + (viewMatrix * vec4(dv.x, 0., dv.y, 0.)).xyz * pud); }
 float sn = gxW.z * op * smoothstep(.5, .82, U.y + (gxn2(P.xz * 2.1) - .5) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .83, .88), sn); roughnessFactor = mix(roughnessFactor, .8, sn); metalnessFactor *= 1. - sn; } }\n#include <lights_physical_fragment>`); }
  /* how much of a mirror lies here: smooth floors and puddles. Kept in the fourth channel for the pass that looks up what they show (post.js) */
  if (GX.mir) { if (s && rel) f = f.replace('#include <lights_fragment_begin>', 'if (gxUp(GXGN).y > .95) gxMir = max(gxMir, smoothstep(.42, .2, roughnessFactor) * .6);\n#include <lights_fragment_begin>'); f = f.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n#ifdef OPAQUE\n gl_FragColor.a = 1. - clamp(gxMir, 0., 1.) * .9;\n#endif'); }
  f = f.replace('#include <lights_fragment_begin>', 'vec3 gxPw = gxAt(), gxNw = gxUp(normal), gxNg = gxUp(GXGN); float gxS = gxShade(gxPw, gxNg);' + (GX.sun && GX.dyn ? ' { vec2 q = gxNear(gxPw, gxNg); gxS = mix(gxS, q.x, q.y); }' : '') + '\n' + ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= gxS;'));
  f = f.replace('#include <lights_fragment_end>', `${GX.probe ? `#if defined( RE_IndirectDiffuse )
 { vec3 u = (gxPw + gxNg * .55 - gxPO) * gxPS; vec4 q = texture(gxP0, u); vec3 L = q.xyz * 2. - 1.; float vis = clamp(q.w * 1.7 + dot(L, gxNw) * 1.35, 0., 1.25), am = mix(1., gxPK.y + (1. - gxPK.y) * vis * gxPK.w, gxPK.x); irradiance *= am; irradiance += texture(gxP1, u).rgb * gxPK.z * gxPK.x * 4. * (1. + max(-gxNg.y, 0.) * 1.5) /* a ceiling lives on what the floor sends up */;
 #if defined( RE_IndirectSpecular )
 vec3 rf = gxUp(reflect(-geometryViewDir, normal)); float rv = clamp(q.w * 1.7 + dot(L, rf) * 1.4, 0., 1.); float ra = mix(1., .16 + .84 * rv, gxPK.x); radiance *= ra;
 #endif
 #if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
 iblIrradiance *= am;
 #endif
 }
#endif` : ''}
#include <lights_fragment_end>`);
  if (GX.fog) f = f.replace('#include <fog_fragment>', `#ifdef USE_FOG
 { vec3 V = gxPw - cameraPosition; float d = length(V), hz = gxF.y; vec3 v = V / max(d, .01); float y0 = cameraPosition.y - gxF.w, k = abs(v.y) < .01 ? 1. : (1. - exp(-v.y * d / hz)) / (v.y * d / hz); float lo = 1. - exp(-gxF.x * d * exp(-max(y0, 0.) / hz) * k), fa = smoothstep(fogNear, fogFar, vFogDepth), gl9 = pow(max(dot(v, gxSD), 0.), 7.); float ff = 1. - (1. - lo) * (1. - fa); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + gxSC * gl9 * gxF.z, ff); }
#endif`);
  /* at the rim of a shape a point can come out as no number; it takes the colour of the haze, or it would spread through glow and night vision */ { const i = f.lastIndexOf('}'); f = f.slice(0, i) + ' if (isnan(gl_FragColor.r + gl_FragColor.g + gl_FragColor.b) || isinf(gl_FragColor.r + gl_FragColor.g + gl_FragColor.b)) gl_FragColor.rgb = ' + (f.includes('#include <fog_pars_fragment>') ? '\n#ifdef USE_FOG\n fogColor;\n#else\n vec3(0.);\n#endif\n' : 'vec3(0.);') + '}' + f.slice(i + 1); }
  sh.fragmentShader = f;
}
Material.prototype.onBeforeCompile = function (sh) { gx(sh, this); };
Material.prototype.customProgramCacheKey = function () { return this.onBeforeCompile.toString() + GX.key + (this.gxs ? (this.gxs.b ? 'r' : 's') : ''); };
void Vector2;
