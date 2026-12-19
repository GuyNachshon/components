// @ts-nocheck
"use client";
import * as n from 'react';
import * as r from 'react/jsx-runtime';
var i = [{ id: `q4`, label: `Q4`, bits: 4.8 }, { id: `q5`, label: `Q5`, bits: 5.7 }, { id: `q8`, label: `Q8`, bits: 8.5 }, { id: `f16`, label: `F16`, bits: 16 }];
var a = `cubic-bezier(0.32, 0.72, 0.24, 1)`;
var o = .6;
var s = .5;
var c = .8;
var l = (e, t = 0) => typeof e == `number` && Number.isFinite(e) ? e : t;
var u = () => typeof window < `u` && !!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;
var d = e => e >= 1e3 ? `${new Intl.NumberFormat(`en`, { maximumFractionDigits: 1 }).format(e / 1e3)} TB` : e >= 100 || Math.abs(e - Math.round(e)) < .05 ? `${Math.round(e)} GB` : `${e.toFixed(1)} GB`;
var f = e => e >= 1 ? `${Number.isInteger(e) ? e : e.toFixed(1)}B` : `${Math.round(e * 1e3)}M`;
var p = { fast: `Runs fast`, well: `Runs well`, tight: `Tight`, no: `Won't fit` };
function m(e, motion=true) { let [t, r] = (0, n.useState)(() => !motion || u() ? e : 0), i = (0, n.useRef)(!motion || u() ? e : 0); return (0, n.useEffect)(() => { if (!motion || u()) {
    i.current = e, r(e);
    return;
} let t = performance.now(), n = i.current, a = 0, o = s => { let c = Math.min(1, (s - t) / 520), l = 1 - (1 - c) ** 3, u = n + (e - n) * l; i.current = u, r(u), c < 1 && (a = requestAnimationFrame(o)); }; return a = requestAnimationFrame(o), () => cancelAnimationFrame(a); }, [e,motion]), t; }
function h({ value: e, of: t, motion }) { let n = m(e,motion); return n >= 1e3 == t >= 1e3 ? (0, r.jsx)(r.Fragment, { children: n >= 1e3 ? d(n).replace(` TB`, ``) : n >= 100 ? Math.round(n) : n.toFixed(1) }) : (0, r.jsx)(r.Fragment, { children: d(n) }); }
function g() { return (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.2`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`rect`, { x: `3.5`, y: `3.5`, width: `9`, height: `9`, rx: `2` }), (0, r.jsx)(`rect`, { x: `6`, y: `6`, width: `4`, height: `4`, rx: `0.8` }), (0, r.jsx)(`path`, { d: `M6 1.5v2M10 1.5v2M6 12.5v2M10 12.5v2M1.5 6h2M1.5 10h2M12.5 6h2M12.5 10h2`, strokeLinecap: `round` })] }); }
function _() { return (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.2`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`path`, { d: `M8 1.8 13.5 4.9v6.2L8 14.2 2.5 11.1V4.9L8 1.8Z` }), (0, r.jsx)(`path`, { d: `M2.7 5 8 8l5.3-3M8 8v6` })] }); }
function v({ models: e, machine: t, quants: a = i, quant: u, onQuantChange: m, title: v = `Model fit`, className: C, style, motion=true }) { let w = a.length ? a : i, [T, E] = (0, n.useState)(w[0].id), D = w.find(e => e.id === (u ?? T)) ?? w[0], O = e => { u === void 0 && E(e), m?.(e); }, k = Math.max(0, l(t.total)), A = Math.max(0, Math.min(l(t.free, k), k || 1 / 0)), j = Math.max(.1, A), M = e.filter((t, n) => e.findIndex(e => e.id === t.id) === n), N = e => { let t = e.sizes?.[D.id]; return typeof t == `number` && Number.isFinite(t) && t > 0 ? t : Math.max(.1, Math.max(0, l(e.params)) * D.bits / 8 + o); }, P = e => A <= 0 ? `no` : e <= j * s ? `fast` : e <= j * c ? `well` : e <= j ? `tight` : `no`, F = M.map(e => ({ m: e, n: N(e), f: P(N(e)) })), I = F.filter(e => e.f !== `no`).length, L = e => { let t = w.findIndex(e => e.id === D.id), n = e.key === `ArrowRight` || e.key === `ArrowDown` ? 1 : e.key === `ArrowLeft` || e.key === `ArrowUp` ? -1 : 0; if (!n && e.key !== `Home` && e.key !== `End`)
    return; e.preventDefault(); let r = getComputedStyle(e.currentTarget).direction === `rtl`, i = e.key === `Home` ? 0 : e.key === `End` ? w.length - 1 : (t + (r && (e.key === `ArrowLeft` || e.key === `ArrowRight`) ? -n : n) + w.length) % w.length; O(w[i].id), e.currentTarget.children[i]?.focus(); }, R = j / .62, z = e => Math.min(100, e / R * 100); return (0, r.jsxs)(`section`, { className: [`ui-mfitc`, C].filter(Boolean).join(` `), "aria-label": v, style: { "--ui-mfitc-free": `${z(j)}%`, ...style }, children: [(0, r.jsx)(`style`, { href: `ui-model-fit-clean`, precedence: `default`, children: S }), (0, r.jsxs)(`div`, { className: `ui-mfitc__head`, children: [(0, r.jsx)(`span`, { className: `ui-mfitc__chip`, "aria-hidden": `true`, children: t.icon ?? (0, r.jsx)(g, {}) }), (0, r.jsxs)(`span`, { className: `ui-mfitc__who`, children: [(0, r.jsx)(`span`, { className: `ui-mfitc__name`, dir: `auto`, children: [t.name || `This machine`, t.detail].filter(Boolean).join(` `) }), k ? (0, r.jsxs)(`span`, { className: `ui-mfitc__role`, dir: `auto`, children: [d(k), ` memory`] }) : null] }), (0, r.jsx)(`div`, { className: `ui-mfitc__seg-ctl`, role: `radiogroup`, "aria-label": `Quantization`, onKeyDown: L, children: w.map(e => (0, r.jsx)(`button`, { type: `button`, role: `radio`, "aria-checked": e.id === D.id, tabIndex: e.id === D.id ? 0 : -1, className: `ui-mfitc__opt`, onClick: () => O(e.id), children: e.label }, e.id)) })] }), F.length ? (0, r.jsx)(`ul`, { className: `ui-mfitc__grid`, children: F.map(({ m: e, n: t, f: n }, i) => (0, r.jsxs)(`li`, { className: `ui-mfitc__cell`, "data-fit": n, style: { "--i": i }, children: [(0, r.jsxs)(`span`, { className: `ui-mfitc__top`, children: [(0, r.jsx)(`span`, { className: `ui-mfitc__logo`, "aria-hidden": `true`, children: e.icon ?? (0, r.jsx)(_, {}) }), (0, r.jsx)(`span`, { className: `ui-mfitc__mname`, dir: `auto`, title: [e.name, f(Math.max(0, l(e.params))), e.context].filter(Boolean).join(` · `), children: e.name || `Unnamed model` }), (0, r.jsx)(y, { share: t / j }), (0, r.jsxs)(`span`, { className: `ui-mfitc__gb`, dir: `ltr`, children: [(0, r.jsx)(`b`, { children: (0, r.jsx)(h, { value: t, of: A, motion }) }), (0, r.jsxs)(`span`, { className: `ui-mfitc__of`, children: [` / `, d(A)] })] })] }), (0, r.jsx)(`span`, { className: `ui-mfitc__track`, "aria-hidden": `true`, children: (0, r.jsx)(`span`, { className: `ui-mfitc__bar`, style: { "--w": `${z(t)}%`, "--cut": `${Math.min(100, z(j) / z(t) * 100)}%` }, "data-over": t > R || void 0 }) }), (0, r.jsx)(`span`, { className: `ui-mfitc__sr`, children: `, ${f(Math.max(0, l(e.params)))}, needs ${d(t)} of ${d(A)} free at ${D.label} – ${p[n]}` })] }, e.id)) }) : (0, r.jsx)(`p`, { className: `ui-mfitc__empty`, children: `No models yet` }), (0, r.jsxs)(`p`, { className: `ui-mfitc__sum`, hidden: !F.length, children: [(0, r.jsxs)(`span`, { className: `ui-mfitc__sum-k`, children: [(0, r.jsx)(b, {}), (0, r.jsxs)(`span`, { dir: `auto`, children: [I, ` of `, F.length, ` fit at `, D.label] })] }), (0, r.jsxs)(`span`, { className: `ui-mfitc__sum-v`, children: [(0, r.jsx)(x, {}), (0, r.jsxs)(`span`, { dir: `auto`, children: [d(A), ` free`] })] })] })] }); }
function y({ share: e }) { let t = e > 1 ? 4 : Math.max(1, Math.ceil(Math.max(0, e) * 4 - .001)); return (0, r.jsx)(`span`, { className: `ui-mfitc__meter`, "aria-hidden": `true`, children: [0, 1, 2, 3].map(e => (0, r.jsx)(`i`, { "data-on": e < t || void 0 }, e)) }); }
function b() { return (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.25`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`path`, { d: `M8 2.2 14 5.2 8 8.2 2 5.2 8 2.2Z` }), (0, r.jsx)(`path`, { d: `m2 8 6 3 6-3M2 10.8l6 3 6-3`, strokeLinecap: `round` })] }); }
function x() { return (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.25`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`rect`, { x: `1.8`, y: `4.2`, width: `12.4`, height: `6.3`, rx: `1.2` }), (0, r.jsx)(`path`, { d: `M4.6 10.5v2.1M7 10.5v2.1M9.4 10.5v2.1M11.8 10.5v2.1M5 6.6v1.5M8 6.6v1.5M11 6.6v1.5`, strokeLinecap: `round` })] }); }
var S = `
.ui-mfitc {
  --ui-mfitc-card: var(--oz-surface, #ffffff);
  --ui-mfitc-strong: var(--oz-ink, #000000);
  --ui-mfitc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-mfitc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-mfitc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-mfitc-line: var(--oz-border, rgba(0, 0, 0, 0.06));
  --ui-mfitc-track: rgba(0, 0, 0, 0.04);
  --ui-mfitc-well: rgba(0, 0, 0, 0.04);
  --ui-mfitc-mark: rgba(0, 0, 0, 0.35);
  --ui-mfitc-green: var(--oz-green, #5fc88a);
  --ui-mfitc-amber: var(--oz-amber, #e8b000);
  --ui-mfitc-red: var(--oz-red, #f04438);
  --ui-mfitc-blue: var(--oz-blue, #0190fe);
  --ui-mfitc-focus: rgba(0, 96, 226, 0.7);
  --ui-mfitc-shadow: 0 0 0 0.5px var(--oz-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-mfitc-ease: ${a};
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  padding: 16px;
  border-radius: calc(var(--oz-radius-lg, 10px) + 4px);
  background: var(--oz-surface, var(--ui-mfitc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-mfitc-shadow));
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-mfitc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  font-variant-numeric: tabular-nums;
  container: ui-mfitc / inline-size;
}
.ui-mfitc *, .ui-mfitc *::before, .ui-mfitc *::after { box-sizing: border-box; }
.ui-mfitc svg { display: block; flex: none; }
.ui-mfitc p { margin: 0; }
.ui-mfitc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ui-mfitc [data-fit="fast"] { --k: var(--ui-mfitc-green); }
.ui-mfitc [data-fit="well"] { --k: var(--ui-mfitc-blue); }
.ui-mfitc [data-fit="tight"] { --k: var(--ui-mfitc-amber); }
.ui-mfitc [data-fit="no"] { --k: var(--ui-mfitc-red); }

/* ----- The machine and the quantization ----- */
.ui-mfitc__head { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-mfitc__chip { display: grid; flex: none; place-items: center; width: 30px; height: 30px; border-radius: 8px; background: var(--ui-mfitc-card); box-shadow: var(--ui-mfitc-shadow); color: var(--ui-mfitc-ink); }
.ui-mfitc__chip > svg { width: 16px; height: 16px; }
.ui-mfitc__who { display: grid; flex: 1; min-width: 0; }
.ui-mfitc__name { min-width: 0; overflow: hidden; color: var(--ui-mfitc-strong); font-weight: 500; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mfitc__role { min-width: 0; overflow: hidden; color: var(--ui-mfitc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mfitc__seg-ctl { display: flex; flex: none; gap: 2px; padding: 2px; border-radius: 8px; background: var(--ui-mfitc-well); }
.ui-mfitc__opt { min-width: 34px; height: 24px; margin: 0; padding: 0 7px; border: 0; border-radius: 6px; background: none; font: inherit; font-size: 12px; font-weight: 500; color: var(--ui-mfitc-muted); cursor: pointer; transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease; }
.ui-mfitc__opt:hover { color: var(--ui-mfitc-ink); }
.ui-mfitc__opt[aria-checked="true"] { background: var(--ui-mfitc-card); color: var(--ui-mfitc-ink); box-shadow: var(--ui-mfitc-shadow); }
.ui-mfitc__opt:focus-visible { outline: 2px solid var(--ui-mfitc-focus); outline-offset: -2px; }

/* ----- The models: two columns, a bar under each ----- */
.ui-mfitc__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 28px; margin: 12px 0; padding: 0; list-style: none; }
.ui-mfitc__cell { display: grid; gap: 8px; min-width: 0; animation: ui-mfitc-in 480ms var(--ui-mfitc-ease) calc(var(--i, 0) * 60ms) both; }
.ui-mfitc__cell .ui-mfitc__bar { animation: ui-mfitc-grow 900ms var(--ui-mfitc-ease) calc(120ms + var(--i, 0) * 60ms) both; }
.ui-mfitc__head, .ui-mfitc__sum { animation: ui-mfitc-in 480ms var(--ui-mfitc-ease) both; }
.ui-mfitc__sum { animation-delay: 360ms; }
.ui-mfitc__top { display: flex; align-items: center; gap: 7px; min-width: 0; height: 22px; }
.ui-mfitc__logo { display: grid; flex: none; place-items: center; width: 22px; height: 22px; border-radius: 6px; background: var(--ui-mfitc-card); box-shadow: var(--ui-mfitc-shadow); color: var(--ui-mfitc-muted); }
.ui-mfitc__logo > svg, .ui-mfitc__logo > img { width: 13px; height: 13px; }
.ui-mfitc__mname { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-mfitc-strong); font-weight: 500; }
.ui-mfitc__meter { display: inline-flex; flex: none; align-items: flex-end; gap: 1.5px; height: 9px; padding: 0 1px; }
.ui-mfitc__meter i { width: 2.5px; border-radius: 0.75px; background: color-mix(in srgb, var(--ui-mfitc-strong) 14%, transparent); transition: background-color 300ms ease; }
.ui-mfitc__meter i:nth-child(1) { height: 40%; }
.ui-mfitc__meter i:nth-child(2) { height: 60%; }
.ui-mfitc__meter i:nth-child(3) { height: 80%; }
.ui-mfitc__meter i:nth-child(4) { height: 100%; }
.ui-mfitc__meter i[data-on] { background: var(--k); }
.ui-mfitc__gb { flex: none; margin-left: auto; color: var(--ui-mfitc-muted); white-space: nowrap; }
.ui-mfitc__gb b { color: var(--ui-mfitc-strong); font-weight: 500; }

/* The bar: full fill in its fit's color; past the free mark a red bar turns lighter */
.ui-mfitc__track { position: relative; height: 6px; border-radius: 3px; background: var(--ui-mfitc-track); }
.ui-mfitc__bar { position: absolute; inset: 0 auto 0 0; width: var(--w); border-radius: 3px; background: var(--k); transition: width 560ms var(--ui-mfitc-ease), background-color 300ms ease; }
.ui-mfitc__cell[data-fit="no"] .ui-mfitc__bar { background: linear-gradient(90deg, var(--k) 0 var(--cut), color-mix(in srgb, var(--k) 40%, transparent) var(--cut)); }
.ui-mfitc__bar[data-over] { border-top-right-radius: 0; border-bottom-right-radius: 0; -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 24px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 24px), transparent); }
.ui-mfitc__track::after { content: ""; position: absolute; top: -3px; bottom: -3px; left: var(--ui-mfitc-free); z-index: 1; width: 0; border-left: 1px dashed var(--ui-mfitc-mark); pointer-events: none; }

/* ----- What fits, in a quiet well ----- */
.ui-mfitc__sum { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; padding: 9px 12px; border-radius: 8px; background: var(--ui-mfitc-well); }
.ui-mfitc__sum-k { display: flex; align-items: center; gap: 8px; min-width: 0; color: var(--ui-mfitc-ink); }
.ui-mfitc__sum-k > span { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-mfitc__sum-v { display: flex; flex: none; align-items: center; gap: 6px; color: var(--ui-mfitc-muted); }
.ui-mfitc__sum svg { width: 15px; height: 15px; color: var(--ui-mfitc-muted); }
.ui-mfitc__empty { display: flex; align-items: center; justify-content: center; height: 64px; color: var(--ui-mfitc-muted); }

/* Narrow: one column, the switch under the machine */
@container ui-mfitc (max-width: 420px) {
  .ui-mfitc__grid { grid-template-columns: minmax(0, 1fr); gap: 14px; }
}
@container ui-mfitc (max-width: 340px) {
  .ui-mfitc__head { flex-wrap: wrap; row-gap: 12px; }
  .ui-mfitc__seg-ctl { flex: 1 0 100%; }
  .ui-mfitc__opt { flex: 1; }
}

/* Right to left: the bars grow from the right, the meter stays a rising signal */
.ui-mfitc__bar:dir(rtl) { inset: 0 0 0 auto; }
.ui-mfitc__cell[data-fit="no"] .ui-mfitc__bar:dir(rtl) { background: linear-gradient(270deg, var(--k) 0 var(--cut), color-mix(in srgb, var(--k) 40%, transparent) var(--cut)); }
.ui-mfitc__bar[data-over]:dir(rtl) { border-radius: 0 3px 3px 0; -webkit-mask-image: linear-gradient(270deg, #000 calc(100% - 24px), transparent); mask-image: linear-gradient(270deg, #000 calc(100% - 24px), transparent); }
.ui-mfitc__track:dir(rtl)::after { left: auto; right: var(--ui-mfitc-free); }
.ui-mfitc__cell .ui-mfitc__bar:dir(rtl) { animation-name: ui-mfitc-grow-rtl; }
.ui-mfitc__meter { direction: ltr; }
.ui-mfitc__sum[hidden] { display: none; }

@keyframes ui-mfitc-grow-rtl { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0 0 0 0); } }
@keyframes ui-mfitc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-mfitc-grow { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }

@media (prefers-reduced-motion: reduce) {
  .ui-mfitc__bar, .ui-mfitc__meter i, .ui-mfitc__opt { transition: none; }
  .ui-mfitc__cell, .ui-mfitc__cell .ui-mfitc__bar, .ui-mfitc__head, .ui-mfitc__sum { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mfitc {
  --ui-mfitc-card: var(--oz-surface, #1c1c1e);
  --ui-mfitc-strong: var(--oz-ink, #ffffff);
  --ui-mfitc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-mfitc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-mfitc-muted: var(--oz-muted, rgba(255, 255, 255, 0.46));
  --ui-mfitc-line: var(--oz-border, rgba(255, 255, 255, 0.08));
  --ui-mfitc-track: rgba(255, 255, 255, 0.05);
  --ui-mfitc-well: rgba(255, 255, 255, 0.06);
  --ui-mfitc-mark: rgba(255, 255, 255, 0.38);
  --ui-mfitc-green: var(--oz-green, #7dcf9f);
  --ui-mfitc-amber: var(--oz-amber, #e6c24d);
  --ui-mfitc-red: var(--oz-red, #ff6b5f);
  --ui-mfitc-focus: rgba(77, 141, 255, 0.8);
  --ui-mfitc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;
export { v as render };
