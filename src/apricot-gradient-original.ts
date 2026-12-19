// @ts-nocheck
// Generated from the supplied bundle; public props are typed in ApricotGradient.tsx.
"use client";
import * as n from 'react';
import * as r from 'react/jsx-runtime';
var i = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
var a = `
precision highp float;
uniform vec2 uRes;
uniform float uPhase, uGain, uTilt, uFade, uStrength, uDither;
uniform vec3 uC0, uC1, uC2, uC3, uC4;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec2 grad(vec2 i){ float h = hash(i)*6.2831853; return vec2(cos(h), sin(h)); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*f*(f*(f*6.-15.)+10.);
  float a = dot(grad(i), f), b = dot(grad(i+vec2(1,0)), f-vec2(1,0));
  float c = dot(grad(i+vec2(0,1)), f-vec2(0,1)), d = dot(grad(i+vec2(1,1)), f-vec2(1,1));
  return .5 + .7*mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 r = mat2(.8,.6,-.6,.8);
  for(int i=0;i<2;i++){ v += a*noise(p); p = r*p*2.02 + 17.; a *= .4; }
  return v/.7;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  // where this gradient sits in the noise field – its own shapes
  vec2 p = (gl_FragCoord.xy - .5*uRes) / uRes.y * .75 + vec2(-2.3, 4.1);
  float ph = uPhase;

  // a gentle swirl around a centre that circles near the middle
  vec2 c = vec2(sin(ph)*.25, cos(ph)*.18);
  float d = length(p-c);
  float ang = .5 * exp(-d*d*.6) * sin(ph+1.);
  p = c + mat2(cos(ang),-sin(ang),sin(ang),cos(ang)) * (p-c);

  // two levels of domain warping; each offset moves on a closed orbit
  vec2 o1 = .35*vec2(cos(ph), sin(ph));
  vec2 o2 = .35*vec2(sin(ph+1.3), cos(2.*ph)*.6);
  vec2 o3 = .35*vec2(cos(ph+2.1), sin(ph+.4));
  vec2 o4 = .35*vec2(sin(2.*ph+.7)*.6, cos(ph+3.));
  vec2 q = vec2(fbm(p + o1), fbm(p + vec2(5.2,1.3) + o2));
  vec2 r = vec2(fbm(p + 2.8*q + vec2(1.7,9.2) + o3), fbm(p + 2.8*q + vec2(8.3,2.8) + o4));
  float f = fbm(p + 2.8*r);

  float fc = smoothstep(0., 1., clamp((f-.5)*2.6 + .5 + (.45-uv.y)*.3, 0., 1.));
  float rc = smoothstep(0., 1., clamp((r.x-.5)*2.6 + .5, 0., 1.));

  // the ramp turns lighter again at the very top – no flat plateau of full colour
  vec3 col = uC0;
  col = mix(col, uC1, smoothstep(.12,.42, fc));
  col = mix(col, uC2, smoothstep(.38,.66, fc) * (1. - .35*smoothstep(.9,1.,fc)));
  col = mix(col, uC4, smoothstep(.5,.85, rc) * (1.-smoothstep(.55,.85,fc)) * .7);
  col = mix(col, uC3, smoothstep(.66,.84, fc) * (1. - .55*smoothstep(.9,1.,fc)) * .85);

  // soft paper-coloured creases where the warped field crosses an iso-line
  float crease = (1. - smoothstep(0., .13, abs(f - .52))) * smoothstep(.2,.6, fc*rc + .3);
  col = mix(col, uC0, crease * .9);

  // the regulator: scale the colour's distance from paper, leaning left or right
  col = clamp(uC0 + (col - uC0) * uStrength * uGain * (1. + (uv.x-.5)*uTilt), 0., 1.);

  col = mix(col, uC0, smoothstep(.3, .82, uv.y) * uFade);
  col += (hash(gl_FragCoord.xy + uDither) - .5) / 255.;
  gl_FragColor = vec4(col, 1.);
}`;
var o = Math.PI * 2;
var s = .35;
var c = [`--ui-apg-paper`, `--ui-apg-light`, `--ui-apg-mid`, `--ui-apg-deep`, `--ui-apg-accent`];
function l(e) { let t = e.trim(); if (t.startsWith(`#`)) {
    let e = t.length === 4 ? t.replace(/^#(.)(.)(.)$/, `#$1$1$2$2$3$3`) : t;
    return [1, 3, 5].map(t => parseInt(e.slice(t, t + 2), 16) / 255);
} let n = t.match(/[\d.]+/g); return n ? [n[0] / 255, n[1] / 255, n[2] / 255] : [1, 1, 1]; }
function u({ children: e, colors: t, speed: u = 20, fade: f = 1, intensity: p = .75, className: m, style: h }) { let g = (0, n.useRef)(null); (0, n.useEffect)(() => { let e = g.current; if (!e)
    return; let t = document.createElement(`canvas`); t.className = `ui-apg-canvas`, t.setAttribute(`aria-hidden`, `true`); let n = t.getContext(`webgl`, { antialias: !1, alpha: !1, preserveDrawingBuffer: !1 }); if (!n)
    return; e.insertBefore(t, e.querySelector(`.ui-apg-content`)); let r = (e, t) => { let r = n.createShader(e); return n.shaderSource(r, t), n.compileShader(r), r; }, d = n.createProgram(); if (n.attachShader(d, r(n.VERTEX_SHADER, i)), n.attachShader(d, r(n.FRAGMENT_SHADER, a)), n.linkProgram(d), !n.getProgramParameter(d, n.LINK_STATUS)) {
    t.remove();
    return;
} n.useProgram(d), n.bindBuffer(n.ARRAY_BUFFER, n.createBuffer()), n.bufferData(n.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), n.STATIC_DRAW); let m = n.getAttribLocation(d, `p`); n.enableVertexAttribArray(m), n.vertexAttribPointer(m, 2, n.FLOAT, !1, 0, 0); let h = e => n.getUniformLocation(d, e), _ = { res: h(`uRes`), phase: h(`uPhase`), gain: h(`uGain`), tilt: h(`uTilt`), fade: h(`uFade`), strength: h(`uStrength`), dither: h(`uDither`), c: [0, 1, 2, 3, 4].map(e => h(`uC` + e)) }, v = [1, 1, 1], y = () => { let t = getComputedStyle(e); c.forEach((e, r) => { let i = l(t.getPropertyValue(e) || `#fff`); r === 0 && (v = i), n.uniform3fv(_.c[r], i); }); }, b = (e, r, i, a) => { n.uniform2f(_.res, t.width, t.height), n.uniform1f(_.phase, e), n.uniform1f(_.gain, r), n.uniform1f(_.tilt, i), n.uniform1f(_.fade, f), n.uniform1f(_.strength, Math.max(0, Math.min(1, p))), n.uniform1f(_.dither, a % 97), n.drawArrays(n.TRIANGLES, 0, 3); }, x = new Uint8Array, S = () => { let e = t.width, r = Math.max(1, Math.round(t.height * .7)); x.length !== e * r * 4 && (x = new Uint8Array(e * r * 4)), n.readPixels(0, 0, e, r, n.RGBA, n.UNSIGNED_BYTE, x); let i = v.map(e => e * 255), a = 0, o = 0, s = 0, c = 0; for (let t = 0; t < r; t += 4)
    for (let n = 0; n < e; n += 4) {
        let r = (t * e + n) * 4, l = (Math.abs(x[r] - i[0]) + Math.abs(x[r + 1] - i[1]) + Math.abs(x[r + 2] - i[2])) / 765;
        n < e / 2 ? (a += l, s++) : (o += l, c++);
    } return a /= s || 1, o /= c || 1, { amount: (a + o) / 2, left: a, right: o }; }, C = 0, w = 1, T = 0, E = () => { let e = 0; for (let t = 0; t < 24; t++)
    b(t / 24 * o, 1, 0, t), e += S().amount; C = e / 24; }, D = () => { let e = S(), t = Math.max(e.amount, .005); w = Math.max(.7, Math.min(1.4, w * (1 + (C / t - 1) * .5))), T = Math.max(-.9, Math.min(.9, T - (e.right - e.left) / t * .5)); }, O = () => { let e = t.getBoundingClientRect(), r = Math.min(window.devicePixelRatio || 1, 2) * s; t.width = Math.max(2, Math.round(e.width * r)), t.height = Math.max(2, Math.round(e.height * r)), n.viewport(0, 0, t.width, t.height); }, k = u <= 0 || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches, A = 0, j = 0, M = 0, N = 0, P = 0, F = !1, I = () => { let t = u > 0 ? A / u * o : 0; for (let e = 0; e < 12; e++)
    b(t, w, T, e), D(); b(t, w, T, 0), e.setAttribute(`data-ready`, ``); }, L = () => { O(), y(), E(), w = 1, T = 0, I(); }, R = e => { P = requestAnimationFrame(R), !(e - M < 32) && (A += j ? Math.min(.1, (e - j) / 1e3) : 0, j = e, M = e, N++, b(A / u * o, w, T, N), N % 3 == 0 && D()); }, z = () => { cancelAnimationFrame(P), j = 0, F && !k && (P = requestAnimationFrame(R)); }; L(); let B = !1, V = new ResizeObserver(() => { if (!B) {
    B = !0;
    return;
} O(), (k || !F) && I(); }); V.observe(t); let H = new MutationObserver(() => { L(), z(); }); for (let e of [document.documentElement, document.body])
    H.observe(e, { attributes: !0, attributeFilter: [`class`, `data-theme`, `style`] }); let U; return typeof IntersectionObserver > `u` ? (F = !0, z()) : (U = new IntersectionObserver(([e]) => { F = e.isIntersecting, z(); }), U.observe(e)), () => { cancelAnimationFrame(P), U?.disconnect(), V.disconnect(), H.disconnect(), e.removeAttribute(`data-ready`), n.getExtension(`WEBGL_lose_context`)?.loseContext(), t.remove(); }; }, [u, f, p, t?.join()]); let _ = t ? Object.fromEntries(c.map((e, n) => [e, t[n]])) : void 0; return (0, r.jsxs)(`div`, { ref: g, className: [`ui-apg`, m].filter(Boolean).join(` `), style: { ..._, ...h }, children: [(0, r.jsx)(`style`, { href: `ui-apricot-gradient`, precedence: `default`, children: d }), (0, r.jsx)(`div`, { className: `ui-apg-fallback`, "aria-hidden": `true` }), e != null && (0, r.jsx)(`div`, { className: `ui-apg-content`, children: e })] }); }
var d = `.ui-apg{position: relative;container-type: inline-size;overflow: hidden;isolation: isolate;background: var(--ui-apg-paper)}.ui-apg{--ui-apg-paper: #fff8f1;--ui-apg-light: #ffe2c4;--ui-apg-mid: #ffb47c;--ui-apg-deep: #ec6a3a;--ui-apg-accent: #ffd46a}:where(.dark, [data-theme="dark"]) .ui-apg{--ui-apg-paper: #111113;--ui-apg-light: #221512;--ui-apg-mid: #d2602f;--ui-apg-deep: #ffae72;--ui-apg-accent: #c4466c}.ui-apg-fallback{position: absolute;inset: 0;background: radial-gradient(72% 80% at 14% 100%, color-mix(in srgb, var(--ui-apg-mid) 70%, transparent), transparent 72%), radial-gradient(60% 72% at 86% 100%, color-mix(in srgb, var(--ui-apg-accent) 55%, transparent), transparent 74%), radial-gradient(40% 50% at 50% 100%, color-mix(in srgb, var(--ui-apg-deep) 35%, transparent), transparent 70%)}.ui-apg-canvas{position: absolute;inset: -8%;width: 116%;height: 116%;display: block;filter: blur(clamp(5px, 1.7cqw, 22px));opacity: 0;transition: opacity 0.4s ease-out}.ui-apg[data-ready] .ui-apg-canvas{opacity: 1}.ui-apg-content{position: relative;z-index: 1;height: 100%}@media (prefers-reduced-motion: reduce){.ui-apg-canvas{transition: none}}`;
export { u as render };
