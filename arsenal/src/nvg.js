/* nvg.js — night vision goggles for the first-person range.
   The room is first drawn into a linear picture, then looked at through one, two or four intensifier tubes: gain, grain that gets worse with less light, bloom around bright things,
   limited resolution, tube edges and the wash-out of too much light. The goggles come down over the view in half a second and the tubes warm up.
   Whether a sight can be used behind them is not decided here: AMMO.nv(id, parts) holds the table measured from the 3D sight pictures. */
import { WebGLRenderTarget, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, ShaderMaterial, Mesh, BufferGeometry, BufferAttribute, Scene, Camera, Vector2, Vector3 } from 'three';
import { FX } from './forge.js';
export const TUBES = ['bino', 'mono', 'pano'], PHOS = { green: [.42, 1, .36], white: [.72, .95, 1] };
const FS = `precision highp float; varying vec2 vUv; uniform sampler2D tS; uniform vec2 uR; uniform float uK, uG, uT, uW, uM, uI, uL, uQ; uniform vec3 uC;
float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float lum(vec2 u){ return dot(min(texture2D(tS, u).rgb, vec3(24.)), vec3(.38, .5, .12)); }
float lb(vec2 u, float k){ return dot(min(texture2D(tS, u, k).rgb, vec3(24.)), vec3(.38, .5, .12)); }
float tube(vec2 p, float x, float r){ return length(p - vec2(x, 0.)) - r; }
/* goggles for a match at night. Every part of the picture is brought to its own middle brightness, so shadows open while lamps stay readable; fine edges are drawn a little stronger; hardly any grain; the tubes take in almost the whole screen */
void match9(vec2 p, float as){ vec2 q = vec2(p.x * 1.78 / max(as, 1.25), p.y); float d; if (uM < .5) d = min(tube(q, -.66, 1.2), tube(q, .66, 1.2)); else if (uM < 1.5) d = tube(q, 0., 1.34); else d = min(min(tube(q, -.5, 1.3), tube(q, .5, 1.3)), min(tube(q, -1.2, 1.24), tube(q, 1.2, 1.24)));
  float l = lum(vUv), a = lb(vUv, 5.2) * .3 + lb(vUv, 7.) * .7, n = lb(vUv, 1.6); l = max(0., l + (l - n) * .55); float v = l / (l + uG + a * 1.05); v = clamp((v - .06) * 1.3, 0., 1.); v = mix(v, v * v * (3. - 2. * v), .45);
  float b = 0.; for (int i = 0; i < 4; i++) { float t = float(i) * 1.5708 + .6; b += max(0., lb(vUv + vec2(cos(t) / as, sin(t)) * .014, 4.) - .5); } v += min(b * .05, .16) * (1. - v); v = mix(v, .9, uW * .55);
  float g = h2(floor(vUv * uR * .8) + floor(uT * 24.) * 17.3) - .5; v += g * .035; v *= mix(.72, 1., smoothstep(0., -.3, d)) * smoothstep(.5, 1., uK); float m = smoothstep(.02, -.012, d); gl_FragColor = vec4(mix(vec3(.004, .005, .005), pow(max(v, 0.), .86) * uC, m), 1.); }
void main(){ float as = uR.x / uR.y; vec2 p = (vUv * 2. - 1.) * vec2(as, 1.);
  if (uK < .5) { float e = 1. - uK * 4.4; float a = smoothstep(e, e + .05, p.y + .22 * p.x * p.x / (as * as)); gl_FragColor = vec4(.004, .005, .005, a); return; }
  if (uQ > .5) { match9(p, as); return; }
  float s = min(1., as / 1.25), r = .92 * s, d; if (uM < .5) d = min(tube(p, -.34 * s, r), tube(p, .34 * s, r)); else if (uM < 1.5) d = tube(p, .1 * s, .9 * s); else d = min(min(tube(p, -.36 * s, r), tube(p, .36 * s, r)), min(tube(p, -1.12 * s, r * .92), tube(p, 1.12 * s, r * .92)));
  float on = smoothstep(.5, 1., uK), l = lum(vUv) * uG; vec2 px = 1. / uR; float b = 0.;
  for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472 + .4; vec2 o2 = vec2(cos(a) / as, sin(a)); b += max(0., lb(vUv + o2 * .008, 3.) * uG - 1.2) * .06 + max(0., lb(vUv + o2 * .02, 4.5) * uG - 1.) * .05 + max(0., lb(vUv + o2 * .05, 6.) * uG - .8) * .035; }
  l += min(b, 1.6); l *= 1. + uI * 1.3 * exp(-dot(p, p) * 3.2);
  float v = 1. - exp(-l * 1.25), g = h2(floor(vUv * uR * .8) + floor(uT * 24.) * 17.3) - .5; v += g * (.05 + .2 * uL * (1. - v)); v += .035 * step(.9993, h2(floor(vUv * uR * .4) + floor(uT * 30.) * 7.7)); v = mix(v, .93 + g * .05, uW);
  float edge = smoothstep(0., -.16, d); v *= mix(.55, 1., edge) * on; vec3 c = pow(max(v, 0.), .72) * uC; float m = smoothstep(.012, -.006, d);
  vec3 o = vec3(.004, .005, .005) + vec3(.02) * smoothstep(.05, 0., abs(d - .02)); if (uM > .5 && uM < 1.5) { vec3 e = texture2D(tS, vUv).rgb; e = e / (1. + e); o = mix(pow(e, vec3(1. / 2.2)), o, smoothstep(.09, .07, d)); }
  gl_FragColor = vec4(mix(o, c, m), 1.); }`;
/* One point that comes out endless or as no number at all (a lamp mirrored in polished metal can do that) would fill every small copy of the picture made from it, and the glow then shows as a bright block with steps. So the picture is cleaned before the small copies are made. */
const CL = 'precision highp float; varying vec2 vUv; uniform sampler2D tS; bool bad(vec3 c){ return isnan(c.r + c.g + c.b) || isinf(c.r + c.g + c.b); } void main(){ vec3 c = texture2D(tS, vUv).rgb; if (bad(c)) { /* from beside it */ vec2 e = 1. / vec2(textureSize(tS, 0)); vec3 s = vec3(0.); float n = 0.; for (int i = 0; i < 4; i++) { vec3 q = texture2D(tS, vUv + (i < 2 ? vec2(i == 0 ? -2. : 2., 0.) : vec2(0., i == 2 ? -2. : 2.)) * e).rgb; if (!bad(q)) { s += q; n += 1.; } } c = n > 0. ? s / n : vec3(0.); } gl_FragColor = vec4(clamp(c, 0., 24.), 1.); }';
export function createNvg(R, touch, keep) {
  let rt = null, r0 = null; const tri = keep(new BufferGeometry()); tri.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const sz = new Vector2(), S = new Scene(), C = new Camera();
  const u = { tS: { value: null }, uR: { value: new Vector2(1, 1) }, uK: { value: 0 }, uG: { value: 10 }, uT: { value: 0 }, uW: { value: 0 }, uM: { value: 0 }, uI: { value: 0 }, uL: { value: 1 }, uQ: { value: 0 }, uC: { value: new Vector3() } };
  const q = new Mesh(tri, keep(new ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }))); q.frustumCulled = false; S.add(q);
  const cq = new Mesh(tri, keep(new ShaderMaterial({ uniforms: { tS: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: CL, depthTest: false, depthWrite: false, toneMapped: false }))), cS = new Scene(); cq.frustumCulled = false; cS.add(cq);
  let sv = {}; try { sv = JSON.parse(localStorage.getItem('pcmNv') || '{}') || {}; } catch (_) {}
  const N = { on: false, k: 0, drv: null /* the hand moves the goggles: the clip says how far they are */, wash: 1, tube: TUBES.includes(sv.t) ? sv.t : 'bino', phos: PHOS[sv.p] ? sv.p : 'green',
    set(t, p) { if (TUBES.includes(t)) N.tube = t; if (PHOS[p]) N.phos = p; try { localStorage.setItem('pcmNv', JSON.stringify({ t: N.tube, p: N.phos })); } catch (_) {} },
    /* light = how much too much light there is right now, 0…1. The tubes shut down at once and come back slowly */
    step(dt, now, light, dark, ir, moon) { N.k = N.drv != null ? N.drv : Math.max(0, Math.min(1, N.k + (N.on ? dt : -dt) / .5)); N.wash = light > N.wash ? light : N.wash + (light - N.wash) * Math.min(1, dt * 3.2); u.uT.value = now % 97; u.uW.value = N.wash; u.uL.value = dark ? 1 : .2; /* moon: outdoors at night there is far more light than in the closed range, so the tubes turn themselves down */ u.uG.value = moon ? 3.4 : dark ? 9 : 2.2; u.uQ.value = moon ? 1 : 0; if (moon) u.uG.value = .006; u.uI.value = ir && dark ? 1 : 0; },
    /* true = the picture was drawn here */
    draw(scene, cam, warm) { if (N.k < .5) return false; R.getDrawingBufferSize(sz); const k = Math.min(1, (u.uQ.value ? touch ? 720 : 1080 : touch ? 620 : 860) / Math.max(1, Math.min(sz.x, sz.y))), w = Math.max(8, Math.round(sz.x * k)), h = Math.max(8, Math.round(sz.y * k)); if (!rt || rt.width !== w || rt.height !== h) { if (rt) { rt.dispose(); r0.dispose(); } r0 = new WebGLRenderTarget(w, h, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, samples: touch ? 0 : 2 }); rt = new WebGLRenderTarget(w, h, { type: HalfFloatType, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, magFilter: LinearFilter, depthBuffer: false }); }
      FX.uAOn.value = 0; if (warm) warm(true); R.setRenderTarget(r0); R.render(scene, cam); if (warm) warm(false); cq.material.uniforms.tS.value = r0.texture; R.setRenderTarget(rt); R.render(cS, C); R.setRenderTarget(null); u.tS.value = rt.texture; u.uR.value.set(w, h); N.cover(); return true; },
    cover() { if (N.k <= 0) return; u.uK.value = N.k; u.uM.value = TUBES.indexOf(N.tube); u.uC.value.set(...PHOS[N.phos]); const a = R.autoClear; R.autoClear = false; R.render(S, C); R.autoClear = a; },
    dispose() { if (rt) { rt.dispose(); r0.dispose(); } rt = r0 = null; } };
  return N;
}
