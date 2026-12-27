/* camo_move.js — finishes that move, and finishes that answer to the gun being fired. Small pieces of shader for camo.js, one program per kind however many finishes use it.
   There: vOP place on the weapon, cm (x runs to the muzzle) · base colour of the painted pattern, cM its mask · uA, uB glow colours · T seconds · H heat 0…1 · SN rounds fired, 0…23 round and round · ST seconds since the last one · w3, q3 for looking the pattern up again.
   Nothing flashes: whatever a shot does comes on at once but softly and fades over half a second or more; nothing glows brighter than the sights. */
const again = (off) => `vec3 q4 = q3 + ${off}; vec4 c5 = texture2D(uCam, q4.zy) * w3.x + texture2D(uCam, q4.xz + .37) * w3.y + texture2D(uCam, q4.xy) * w3.z;`;
export const MOVE = {
  /* ---- moving ---- */
  scan: 'float x = fract((vOP.x + 60.) / 130. - T * .16), l = exp(-x * 26.) + .5 * exp(-(1. - x) * 90.); glow = mix(uB, uA, l) * (l * (.25 + .75 * cM) + .05 * cM);',
  fall: 'vec2 g = vec2(floor(vOP.x * 1.5), vOP.y * 1.1); float k = h31(vec3(g.x, 3., 7.)), y = fract(g.y * .09 + T * (.1 + .22 * k) + k * 9.), l = pow(y, 5.); glow = mix(uB, uA, pow(y, 18.)) * l * cM * 1.2;',
  tidal: 'float h = 1.2 * sin(vOP.x * .16 + T * .8) + .7 * sin(vOP.x * .31 - T * 1.1) + 3.2 * sin(T * .27); float d = h - vOP.y, w = smoothstep(0., .25, d); base = mix(base, base * .35 + uB * .22, w); glow = uA * exp(-abs(d) * 5.) * .55;',
  pool: 'vec3 q = vOP * .34; float a = abs(vn(q + vec3(T * .22, 0., T * .1)) - .5), b = abs(vn(q * 1.7 - vec3(T * .17, T * .12, 0.)) - .5), l = pow(1. - min(1., a * 3.4), 6.) * .7 + pow(1. - min(1., b * 3.4), 7.) * .6; glow = mix(uB, uA, l) * l * .55; base *= .85 + .3 * l;',
  plasma: 'float w = sin(vOP.x * .14 + T * .5) + sin(vOP.y * .4 - T * .7) + sin((vOP.x + vOP.y * 2.) * .11 + T * .35) + 2. * vn(vOP * .12 + T * .1); base = mix(base, mix(uB, uA, .5 + .5 * sin(w * 1.8)) * .8, uK * (.45 + .55 * cM));',
  aurora: 'float c = vn(vec3(vOP.x * .22 + T * .12, 2., T * .06)), f = pow(vn(vec3(vOP.x * .5 - T * .2, 9., T * .11)), 2.) * smoothstep(-7., 5., vOP.y + 5. * c); glow = mix(uA, uB, smoothstep(-2., 6., vOP.y + 3. * c)) * f * 1.3;',
  crust: 'vec3 q = vOP * .17; float a = vn(q * 2. + vec3(T * .07, 0., 0.)), f = vn(q * 5. + a * 2. + vec3(T * .05, -T * .04, 0.)), e = smoothstep(.16, .02, abs(f - .5)); glow = mix(uB, uA, e * a) * e * (.6 + .5 * sin(T * .9 + a * 8.)); base *= .6 + .5 * a;',
  sweep: 'vec2 p = (vOP.xy - vec2(4., 0.)) * vec2(1., 1.6); float a = fract(atan(p.y, p.x) / 6.2832 - T * .12), r = length(p), l = pow(a, 9.) * smoothstep(46., 6., r), g = smoothstep(.12, .02, abs(fract(r * .16) - .5)) * .35; glow = uA * (l * (.35 + cM) + g * (.12 + l)); ',
  belt: `${again('vec3(T * .035, 0., T * .02)')} base = c5.rgb * .7; cM = c5.a; glow = uA * cM * .07;`,
  signal: 'vec3 c = floor(vOP * .55); float k = h31(c), t = T * .35 + k * 7., n = floor(t), on = step(.72, h31(c + n)), f = smoothstep(0., .25, fract(t)) * smoothstep(1., .6, fract(t)); glow = mix(uB, uA, k) * on * f * cM * .8;',
  comet: 'float k = floor(vOP.y * .9) + floor(vOP.z * .9) * 7., s = h31(vec3(k, 1., 5.)), x = fract((vOP.x + 50.) / 110. - T * (.12 + .2 * s) + s * 5.), l = pow(x, 14.) * step(.35, s); glow = mix(uB, uA, pow(x, 60.)) * l * 1.1;',
  mist: 'vec3 q = vOP * .11 + vec3(T * .1, T * .015, 0.); float f = vn(q * 2.) * .6 + vn(q * 4.6 + T * .06) * .4; base = mix(base, uA * .8, smoothstep(.42, .72, f) * uK);',
  silk: 'float w = vOP.x * .2 + vOP.y * .5 + 2.4 * vn(vOP * .14 + T * .09) - T * .25, l = pow(.5 + .5 * sin(w * 3.), 5.); base = mix(base, mix(uB, uA, .5 + .5 * sin(w)), .3 * uK) * (.8 + .5 * l);',
  star: 'vec3 c = floor(vOP * 1.5), o = fract(vOP * 1.5) - .5; float s = h31(c), l = step(.8, s) * smoothstep(.34, .02, length(o)); glow = mix(uB, uA, fract(s * 31.)) * l * (.35 + .65 * pow(.5 + .5 * sin(T * (.6 + 1.6 * fract(s * 17.)) + s * 50.), 3.)) * 1.3;',
  /* ---- answering: a gun at rest shows the still finish ---- */
  shock: 'float d = 46. - vOP.x - ST * 150., l = exp(-d * d * .012) * exp(-ST * 2.2); glow = mix(uB, uA, l) * l * (.25 + .9 * cM); base *= 1. + .3 * l;',
  heatup: 'float x = smoothstep(-34., 44., vOP.x), h = clamp(H * 1.9 - (1. - x) * 1.05, 0., 1.) * (.8 + .35 * vn(vOP * .5)); vec3 k = h < .35 ? mix(base, vec3(.52, .36, .1), h / .35) : h < .65 ? mix(vec3(.52, .36, .1), vec3(.32, .1, .36), (h - .35) / .3) : mix(vec3(.32, .1, .36), vec3(.1, .22, .5), (h - .65) / .35); base = mix(base, k, smoothstep(.02, .2, h)); glow = uA * smoothstep(.82, 1.1, h) * .3;',
  fill: 'float n = clamp((SN + min(1., ST * 6.)) / 24., 0., 1.), x = (vOP.x + 38.) / 84., e = smoothstep(.02, -.02, x - n) * step(.5, SN + 1.) * smoothstep(9., 6., ST); base = mix(base, mix(uB, uA, clamp(x, 0., 1.)) * .75, e * (.35 + .65 * cM)); glow = uA * e * exp(-abs(x - n) * 40.) * .7;',
  light: 'vec3 c = floor(vOP * .7); float on = step(.7, h31(c + SN * 1.7)), l = on * exp(-ST * 2.4); glow = mix(uB, uA, h31(c)) * l * (.2 + .8 * cM) * .9;',
  hue: 'float a = (SN + smoothstep(0., .3, ST)) * .2618; vec3 k = vec3(.57735); float c = cos(a), s = sin(a); base = clamp(base * c + cross(k, base) * s + k * dot(k, base) * (1. - c), 0., 1.);',
  ink: 'float f = vn(vOP * .26) * .65 + vn(vOP * .9) * .35, h = smoothstep(f - .1, f + .06, H * 1.35); base = mix(base, uB * .5, h); glow = uA * h * (1. - h) * 1.6;',
  melt: 'float f = vn(vOP * .34) * .6 + vn(vOP * 1.3) * .4, h = smoothstep(f - .12, f + .1, H * 1.5 * smoothstep(-40., 20., vOP.x) + H * .25); base = mix(base, base * vec3(.2, .24, .28), h); roughnessFactor = mix(roughnessFactor, .1, h);',
  veins: 'float g = smoothstep(.0, .5, H * 1.2 - vn(vOP * .2) * .5); glow = mix(uB, uA, g) * cM * (g * (.8 + .2 * sin(T * 3. + vOP.x * .3)) + .05); base *= 1. - .3 * g;',
  turn: 'float n = floor(SN / 6.), t = smoothstep(0., .5, ST + step(.5, mod(SN, 6.))), a = mod(n, 2.), b = mod(n + 3., 2.), k = mix(b, a, t); base = mix(base, mix(uA, uB, cM) * (.25 + .75 * dot(base, vec3(.5))) * 1.3, k * uK);',
  season: 'float f = vn(vOP * .2) * .7 + vn(vOP * .7) * .3, h = smoothstep(f - .15, f + .15, H * 1.4); vec3 g = vec3(dot(base, vec3(.3, .59, .11))); base = mix(base, g * uA * 2., h);',
  coil: 'float r = smoothstep(.18, .04, abs(fract(vOP.x * .22) - .5)), n = floor(vOP.x * .22) + 9., l = r * exp(-abs(n - (19. - ST * 34.)) * .7) * exp(-ST * 1.6); glow = mix(uB, uA, l) * (l * 1.2 + r * H * .5);',
  dust: 'float f = vn(vOP * .8) * .5 + vn(vOP * 3.2) * .5, h = smoothstep(f - .06, f + .06, 1.05 - H * 1.7); base = mix(base, uA * .62, h * .72); roughnessFactor = mix(roughnessFactor, .95, h * .7); metalnessFactor *= 1. - .8 * h;',
  sonarr: 'vec2 p = vOP.xy - vec2(PX, 0.); float r = length(p * vec2(1., 1.7)), l = 0.; for (int i = 0; i < 3; i++) { float d = r - ST * 60. + float(i) * 9.; l += exp(-d * d * .16) * step(0., ST * 60. - float(i) * 9.); } glow = uA * l * exp(-ST * 1.5) * (.3 + .6 * cM);'.replace('PX', '6.')
};
export const REACT = new Set(['react', 'shock', 'heatup', 'fill', 'light', 'hue', 'ink', 'melt', 'veins', 'turn', 'season', 'coil', 'dust', 'sonarr']);
