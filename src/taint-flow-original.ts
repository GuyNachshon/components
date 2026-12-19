// @ts-nocheck
// Recovered 7fccb6e774_demo.clean-OCqj-Sv6.js entry m; display-only supplied provenance records.
"use client";
import * as n from 'react';
import * as r from 'react/jsx-runtime';
var i = [0, 120, 240, 120, 240, 360, 240, 360, 480];
var a = e => { let t = 0; for (let n of e)
    t = t * 31 + n.charCodeAt(0) >>> 0; for (let e = 0; e < 64; e++) {
    let n = t >> e % 26 & 63, r = [0, 1, 2].flatMap(e => { let t = n >> e * 2 & 1; return [t, n >> e * 2 + 1 & 1, t]; });
    if (r.filter(Boolean).length >= 5)
        return r;
    t = t * 1103515245 + 12345 >>> 0;
} return [1, 0, 1, 0, 1, 0, 1, 0, 1]; };
var o = [`rgba(0, 96, 226, 0.78)`, `#8b5cf6`, `#14a39a`, `#f08c2e`, `#64748b`];
var s = e => e && (typeof window > `u` || window.CSS?.supports(`color`, e)) ? e : void 0;
function c({ p: e, color: t, busy: n }) { if (e.logo)
    return (0, r.jsx)(`span`, { className: `ui-tntc__logo`, "aria-hidden": `true`, children: e.logo }); if (e.kind === `source`)
    return (0, r.jsx)(`span`, { className: `ui-tntc__logo`, "aria-hidden": `true`, children: (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, width: `14`, height: `14`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.3`, children: [(0, r.jsx)(`circle`, { cx: `8`, cy: `8`, r: `5.8` }), (0, r.jsx)(`path`, { d: `M2.4 8h11.2M8 2.2c1.6 1.7 2.4 3.6 2.4 5.8S9.6 12.1 8 13.8C6.4 12.1 5.6 10.2 5.6 8S6.4 3.9 8 2.2Z` })] }) }); if (e.kind === `tool`)
    return (0, r.jsx)(`span`, { className: `ui-tntc__logo`, "aria-hidden": `true`, children: (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, width: `14`, height: `14`, children: [(0, r.jsx)(`rect`, { x: `2.5`, y: `2.5`, width: `11`, height: `11`, rx: `2.5`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.3` }), (0, r.jsx)(`path`, { d: `M5 6h6M5 8.5h6M5 11h3.5`, stroke: `currentColor`, strokeWidth: `1.3`, strokeLinecap: `round` })] }) }); let o = e.kind === `person` ? Array(9).fill(1) : a(e.id); return (0, r.jsx)(`span`, { className: `ui-tntc__mark`, "data-person": e.kind === `person` || void 0, "data-busy": n && e.kind !== `person` || void 0, style: { "--ui-tntc-c": t }, "aria-hidden": `true`, children: o.map((e, t) => (0, r.jsx)(`i`, { "data-on": e ? `` : void 0, style: { animationDelay: `${i[t]}ms` } }, t)) }); }
var l = () => (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, width: `14`, height: `14`, "aria-hidden": `true`, children: [(0, r.jsx)(`path`, { d: `M8 1.8 13 3.6v4c0 3.1-2.1 5.4-5 6.6-2.9-1.2-5-3.5-5-6.6v-4L8 1.8Z`, fill: `currentColor` }), (0, r.jsx)(`path`, { d: `M5.9 6 10.1 10.2M10.1 6 5.9 10.2`, stroke: `#fff`, strokeWidth: `1.4`, strokeLinecap: `round` })] });
var u = 40;
var d = 29;
var f = e => `calc(var(--ui-tntc-g) + (100% - var(--ui-tntc-g)) * ${e})`;
var p = e => `calc((100% - var(--ui-tntc-g)) * ${e})`;
function m({ participants: e, messages: t, title: i = `Taint flow`, guard: a = `Guardrail`, running: m = !0, className: g, style }) { let _ = (0, n.useId)(), v = e.filter((t, n) => e.findIndex(e => e.id === t.id) === n), y = new Map(v.map((e, t) => [e.id, t])), b = Math.max(1, v.length), x = e => (e + .5) / b, S = 0, C = new Map(v.map(e => [e.id, s(e.color) ?? (e.kind === `agent` || e.kind === void 0 ? o[S++ % o.length] : e.kind === `person` ? `var(--ui-tntc-person)` : `var(--ui-tntc-tool)`)])), w = new Set, T = t.filter(e => w.has(e.id) || !y.has(e.from) || !y.has(e.to) ? !1 : (w.add(e.id), !0)), E = new Map, D = T.map((e, t) => { let n = v[y.get(e.from)], r = E.get(e.from), i = n.untrusted ? t : n.kind !== `tool` && n.kind !== `person` && r !== void 0 ? r : void 0, a = e.tainted === !1 ? void 0 : e.tainted ? i ?? t : i, o = v[y.get(e.to)]; return a !== void 0 && !e.blocked && o.kind !== `tool` && o.kind !== `person` && !o.untrusted && !E.has(o.id) && E.set(o.id, a), { m: e, i: t, origin: a, a: y.get(e.from), b: y.get(e.to) }; }), O = new Map; for (let e of D)
    if (e.origin !== void 0 && !e.m.blocked) {
        let t = v[e.b];
        t.kind !== `tool` && t.kind !== `person` && !t.untrusted && !O.has(t.id) && O.set(t.id, e.i);
    } let k = D.filter(e => e.origin !== void 0), A = k.length ? Math.min(...k.map(e => e.origin)) : -1, j = Math.max(D.length * u, u) + 8, M = [], N = new Set; D.forEach(e => { if (e.m.kind === `reply` || e.a === e.b || e.m.blocked)
    return; let t = D.find(t => t.i > e.i && t.m.kind === `reply` && !N.has(t.m.id) && (t.m.replyTo ? t.m.replyTo === e.m.id : t.a === e.b && t.b === e.a)); t && N.add(t.m.id); let n = e.i * u + d, r = t ? t.i * u + d : j, i = Math.min(3, M.filter(t => t.c === e.b && t.top < n && t.end > n).length), a = v[e.b], o = O.get(a.id), s = a.untrusted ? n : o !== void 0 && o * u + d < r ? Math.max(n, o * u + d) : null; M.push({ key: e.m.id, c: e.b, top: n, end: r, open: !t, depth: i, color: C.get(a.id), red: s }); }); let P = new Set(M.filter(e => e.open).map(e => e.c)), F = e => { let t = M.filter(t => t.c === e).map(e => [e.top, e.end]).sort((e, t) => e[0] - t[0]), n = [], r = -10; for (let [e, i] of t)
    e > r && n.push([r, e]), r = Math.max(r, i); return r < j && n.push([r, j]), n; }, I = (0, n.useRef)(null), L = e => I.current !== null && !I.current.has(e); (0, n.useEffect)(() => { I.current = new Set(D.map(e => e.m.id)); }); let [R, z] = (0, n.useState)(null), B = D.find(e => e.m.id === R), V = (0, n.useRef)(null); (0, n.useEffect)(() => { if (!R)
    return; let e = e => { let t = e.target; (!V.current?.contains(t) || !t.closest(`.ui-tntc__msg, .ui-tntc__card`)) && z(null); }; return document.addEventListener(`pointerdown`, e), () => document.removeEventListener(`pointerdown`, e); }, [R]); let H = (0, n.useRef)(null), [U, W] = (0, n.useState)(null); (0, n.useLayoutEffect)(() => { if (!R)
    return W(null); let e = H.current; if (!e)
    return; try {
    e.matches(`:popover-open`) || e.showPopover();
}
catch { } let t = () => { let t = V.current?.querySelector(`[data-msg="${window.CSS.escape(R)}"]`); if (!t)
    return; let n = (t.querySelector(`.ui-tntc__tag`) ?? t).getBoundingClientRect(), r = t.getBoundingClientRect(), i = e.offsetWidth, a = e.offsetHeight, o = n.left + n.width / 2, s = Math.max(12, Math.min(o - i / 2, window.innerWidth - i - 12)), c = r.bottom + 4, l = c + a > window.innerHeight - 12 && r.top - a - 4 > 12 ? r.top - a - 4 : c; W({ left: s, top: l }); }; return t(), window.addEventListener(`scroll`, t, !0), window.addEventListener(`resize`, t), () => { window.removeEventListener(`scroll`, t, !0), window.removeEventListener(`resize`, t); }; }, [R]); let G = e => { if (e.key === `Escape` && R) {
    e.stopPropagation();
    let t = R;
    z(null), V.current?.querySelector(`[data-msg="${window.CSS.escape(t)}"]`)?.focus();
} }, K = (0, n.useRef)(null); (0, n.useEffect)(() => { let e = K.current; if (!e)
    return; let t = () => { let t = e.scrollWidth - e.clientWidth; e.toggleAttribute(`data-more-start`, e.scrollLeft > 1), e.toggleAttribute(`data-more-end`, e.scrollLeft < t - 1); }; t(), e.addEventListener(`scroll`, t, { passive: !0 }); let n = new ResizeObserver(t); return n.observe(e), () => { e.removeEventListener(`scroll`, t), n.disconnect(); }; }, [e.length]); let q = e => v[y.get(e)]?.name || `Agent`; return (0, r.jsxs)(`section`, { ref: V, className: [`ui-tntc`, g].filter(Boolean).join(` `), style, "aria-label": i, onKeyDown: G, children: [(0, r.jsx)(`style`, { href: `ui-taint-flow-clean`, precedence: `default`, children: h }), (0, r.jsxs)(`header`, { className: `ui-tntc__head`, children: [(0, r.jsx)(`span`, { className: `ui-tntc__title`, dir: `auto`, title: i, children: i }), (0, r.jsx)(`span`, { className: `ui-tntc__summary`, role: `status`, children: A >= 0 ? (0, r.jsxs)(`span`, { className: `ui-tntc__badge`, "data-tone": `bad`, children: [(0, r.jsx)(`i`, { "aria-hidden": `true` }), `Tainted from step `, A + 1] }) : D.length ? (0, r.jsx)(`span`, { className: `ui-tntc__badge`, "data-tone": `good`, children: `No taint` }) : null })] }), v.length ? (0, r.jsx)(`div`, { className: `ui-tntc__scroll`, ref: K, children: (0, r.jsxs)(`div`, { className: `ui-tntc__canvas`, style: { "--ui-tntc-n": b, "--ui-tntc-h": `${j}px` }, children: [(0, r.jsx)(`ul`, { className: `ui-tntc__heads`, "aria-label": `Participants`, children: v.map((e, t) => (0, r.jsxs)(`li`, { className: `ui-tntc__chip`, "data-untrusted": e.untrusted || void 0, "data-tainted": O.has(e.id) || void 0, style: { left: f(x(t)) }, title: e.name, children: [(0, r.jsx)(c, { p: e, color: C.get(e.id), busy: m && P.has(t) }), (0, r.jsx)(`span`, { className: `ui-tntc__name`, dir: `auto`, children: e.name || `Agent` }), e.untrusted ? (0, r.jsx)(`span`, { className: `ui-tntc__sr`, children: `, untrusted` }) : O.has(e.id) ? (0, r.jsxs)(`span`, { className: `ui-tntc__sr`, children: [`, tainted from step `, O.get(e.id) + 1] }) : null] }, e.id)) }), (0, r.jsxs)(`div`, { className: `ui-tntc__body`, children: [v.map((e, t) => { let n = O.get(e.id), i = n === void 0 ? null : n * u + d; return F(t).flatMap(([a, o], s) => (i === null || i >= o ? [[a, o, !1]] : i <= a ? [[a, o, !0]] : [[a, i, !1], [i, o, !0]]).map(([i, a, o], c) => (0, r.jsx)(`i`, { className: `ui-tntc__life`, "data-red": o || void 0, "data-new": o && n !== void 0 && L(D[n].m.id) || void 0, style: { left: f(x(t)), top: i, height: a - i }, "aria-hidden": `true` }, `${e.id}-${s}-${c}`))); }), M.flatMap(e => { let t = e.red === null ? [[e.top, e.end, !1]] : e.red <= e.top ? [[e.top, e.end, !0]] : [[e.top, e.red, !1], [e.red, e.end, !0]]; return t.map(([n, i, a], o) => (0, r.jsx)(`span`, { className: `ui-tntc__bar`, "data-red": a || void 0, "data-open": m && e.open && o === t.length - 1 || void 0, "data-new": o === 0 && L(e.key) || void 0, "data-join": o > 0 || void 0, "data-split": o < t.length - 1 || void 0, style: { left: `calc(${f(x(e.c))} - 3px + ${e.depth * 4}px)`, top: n, height: Math.max(4, i - n), "--ui-tntc-c": a ? `var(--ui-tntc-red)` : e.color }, "aria-hidden": `true` }, `${e.key}-${o}`)); }), (0, r.jsx)(`ol`, { className: `ui-tntc__list`, "aria-label": `Messages`, children: D.map(e => { let { m: t, a: n, b: i } = e, a = Math.min(n, i), o = Math.max(n, i), s = i >= n, c = L(t.id) || void 0, d = e.origin !== void 0, m = R === t.id, h = n === i; return (0, r.jsx)(`li`, { style: { top: `${e.i * u}px`, "--ui-tntc-c": d ? `var(--ui-tntc-red)` : C.get(v[n].id) }, children: (0, r.jsxs)(`button`, { type: `button`, className: `ui-tntc__msg`, "data-msg": t.id, "data-tainted": d || void 0, "data-reply": t.kind === `reply` || void 0, "data-blocked": t.blocked ? `` : void 0, "data-new": c, "data-picked": m || void 0, "aria-expanded": m, "aria-controls": m ? `${_}-card` : void 0, onClick: () => z(m ? null : t.id), children: [(0, r.jsx)(`span`, { className: `ui-tntc__step`, "aria-hidden": `true`, children: e.i + 1 }), (0, r.jsxs)(`span`, { className: `ui-tntc__sr`, children: [`Step `, e.i + 1, `: `, q(t.from), ` to `, q(t.to), `,`, ` `] }), (0, r.jsx)(`span`, { className: `ui-tntc__label`, "data-self": h || void 0, style: h ? { left: `calc(${f(x(n))} + 10px)`, maxWidth: `calc(100% - ${f(x(n))} - 14px)` } : { left: f((x(a) + x(o)) / 2), maxWidth: `calc(2 * min(${f((x(a) + x(o)) / 2)}, 100% - ${f((x(a) + x(o)) / 2)}) - 8px)` }, children: (0, r.jsxs)(`span`, { className: `ui-tntc__tag`, dir: `auto`, children: [d ? (0, r.jsx)(`i`, { "aria-hidden": `true` }) : null, t.label || `Message`] }) }), (0, r.jsx)(`span`, { className: `ui-tntc__sr`, children: t.blocked ? `, blocked: ${t.blocked}` : d ? `, tainted from step ${e.origin + 1}` : `` }), h ? null : (0, r.jsxs)(`span`, { className: `ui-tntc__arrow`, "data-left": !s || void 0, "aria-hidden": `true`, style: { left: f(x(a)), width: p(x(o) - x(a)) }, children: [(0, r.jsx)(`span`, { className: `ui-tntc__line` }), t.blocked ? (0, r.jsx)(`span`, { className: `ui-tntc__guard`, children: (0, r.jsx)(l, {}) }) : null, c ? (0, r.jsx)(`span`, { className: `ui-tntc__glow` }) : null, c && !t.blocked ? (0, r.jsx)(`span`, { className: `ui-tntc__ripple`, "data-left": !s || void 0 }) : null] })] }) }, t.id); }) }), B ? (0, r.jsxs)(`div`, { id: `${_}-card`, className: `ui-tntc__card`, role: `dialog`, "aria-label": `Step ${B.i + 1}`, ref: H, popover: `manual`, style: U ? { left: U.left, top: U.top } : { visibility: `hidden` }, children: [(0, r.jsxs)(`span`, { className: `ui-tntc__card-top`, children: [(0, r.jsxs)(`span`, { className: `ui-tntc__route`, dir: `auto`, children: [(0, r.jsx)(`b`, { children: q(B.m.from) }), (0, r.jsx)(`span`, { "aria-hidden": `true`, children: `→` }), (0, r.jsx)(`b`, { children: q(B.m.to) })] }), (0, r.jsxs)(`span`, { className: `ui-tntc__tag2`, "data-tone": B.m.blocked ? `block` : B.origin === void 0 ? `clean` : `bad`, children: [B.m.blocked ? (0, r.jsx)(l, {}) : B.origin === void 0 ? null : (0, r.jsx)(`i`, { "aria-hidden": `true` }), B.m.blocked ? `Blocked` : B.origin === void 0 ? `Clean` : `Tainted`] })] }), (0, r.jsx)(`span`, { className: `ui-tntc__card-label`, dir: `auto`, children: B.m.label || `Message` }), B.m.detail ? (0, r.jsx)(`span`, { className: `ui-tntc__detail`, dir: `auto`, "data-bad": B.origin === B.i && !B.m.blocked || void 0, children: B.m.detail }) : null, B.origin !== void 0 && B.origin !== B.i ? (0, r.jsxs)(`span`, { className: `ui-tntc__from`, dir: `auto`, children: [`From step `, B.origin + 1, ` ·`, ` `, q(D[B.origin].m.from)] }) : null, B.m.blocked ? (0, r.jsxs)(`span`, { className: `ui-tntc__why`, dir: `auto`, children: [(0, r.jsxs)(`b`, { children: [a, `:`] }), ` `, B.m.blocked] }) : null] }) : null] })] }) }) : (0, r.jsx)(`p`, { className: `ui-tntc__empty`, children: `Nothing to trace yet` })] }); }
var h = `
.ui-tntc {
  --ui-tntc-card: #ffffff;
  --ui-tntc-strong: var(--oz-ink, #000000);
  --ui-tntc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-tntc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-tntc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-tntc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tntc-life: rgba(0, 0, 0, 0.14);
  --ui-tntc-layer: rgba(0, 0, 0, 0.035);
  --ui-tntc-person: rgba(0, 0, 0, 0.88);
  --ui-tntc-tool: rgba(0, 0, 0, 0.45);
  --ui-tntc-red: #e5484d;
  --ui-tntc-red-ink: #c62a2f;
  --ui-tntc-green: #1f8a3b;
  --ui-tntc-green-bg: color-mix(in srgb, #2fb24c 12%, transparent);
  --ui-tntc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-tntc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tntc-pop: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 4px 16px -4px rgba(0, 0, 0, 0.14), 0 2px 4px -2px rgba(0, 0, 0, 0.06);
  --ui-tntc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  --ui-tntc-g: 28px;
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tntc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-tntc *, .ui-tntc *::before, .ui-tntc *::after { box-sizing: border-box; }
.ui-tntc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- On top: where the taint started, how far it got ----- */
.ui-tntc__head { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; min-width: 0; padding: 0; line-height: 24px; }
.ui-tntc__title { flex: 1 1 160px; min-width: 0; overflow: hidden; color: var(--ui-tntc-strong); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-tntc__summary { display: flex; flex: none; align-items: center; gap: 10px; margin-inline-start: auto; color: var(--ui-tntc-muted); font-size: 12px; line-height: 20px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-tntc__badge { display: inline-flex; align-items: center; gap: 6px; height: 20px; padding: 0 7px; border-radius: 6px; font-weight: 500; animation: ui-tntc-fade 300ms ease both; }
.ui-tntc__badge[data-tone="bad"] { background: color-mix(in srgb, var(--ui-tntc-red) 10%, transparent); color: var(--ui-tntc-red-ink); }
.ui-tntc__badge[data-tone="bad"] > i { width: 6px; height: 6px; border-radius: 50%; background: var(--ui-tntc-red); animation: ui-tntc-pulse 1600ms ease-in-out infinite; }
.ui-tntc__badge[data-tone="good"] { background: var(--ui-tntc-green-bg); color: var(--ui-tntc-green); }
.ui-tntc__empty { margin: 14px 0 0; padding: 18px; border-radius: 10px; background: var(--ui-tntc-layer); color: var(--ui-tntc-muted); text-align: center; }

/* ----- The diagram: a column per participant, a row per message ----- */
.ui-tntc__scroll { margin: 8px -8px 0; padding: 6px 8px 6px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: thin; }
/* When the diagram is wider than its box, the cut side fades out */
.ui-tntc__scroll[data-more-end] { -webkit-mask: linear-gradient(to right, #000 calc(100% - 32px), transparent); mask: linear-gradient(to right, #000 calc(100% - 32px), transparent); }
.ui-tntc__scroll[data-more-start] { -webkit-mask: linear-gradient(to right, transparent, #000 32px); mask: linear-gradient(to right, transparent, #000 32px); }
.ui-tntc__scroll[data-more-start][data-more-end] { -webkit-mask: linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent); mask: linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent); }
.ui-tntc__canvas { position: relative; direction: ltr; min-width: calc(var(--ui-tntc-g) + var(--ui-tntc-n) * 128px); }
.ui-tntc__heads { position: relative; height: 28px; margin: 0 0 10px; padding: 0; list-style: none; }
.ui-tntc__chip { position: absolute; top: 0; display: inline-flex; align-items: center; gap: 6px; max-width: calc((100% - var(--ui-tntc-g)) / var(--ui-tntc-n) - 4px); height: 28px; padding: 0 8px 0 6px; transform: translateX(-50%); border-radius: 7px; background: var(--oz-surface, var(--ui-tntc-card)); box-shadow: var(--ui-tntc-shadow); color: var(--ui-tntc-ink); font-weight: 500; white-space: nowrap; transition: box-shadow 300ms ease, color 300ms ease; }
/* An untrusted source: a soft red fill, no outline */
.ui-tntc__chip[data-untrusted] { background: color-mix(in srgb, var(--ui-tntc-red) 9%, var(--oz-surface, var(--ui-tntc-card))); box-shadow: none; color: var(--ui-tntc-red-ink); }
/* An agent that read the taint: its pixel mark turns red, square by square, and its name follows */
.ui-tntc__chip[data-tainted] { color: var(--ui-tntc-red-ink); }
.ui-tntc__chip[data-tainted] .ui-tntc__mark > i { background: var(--ui-tntc-red); }
.ui-tntc__chip[data-tainted] .ui-tntc__mark > i:nth-child(3n + 2) { transition-delay: 90ms; }
.ui-tntc__chip[data-tainted] .ui-tntc__mark > i:nth-child(3n) { transition-delay: 180ms; }
.ui-tntc__name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tntc__logo { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: inherit; }
.ui-tntc__logo > svg, .ui-tntc__logo > img { width: 14px; height: 14px; }
.ui-tntc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-tntc__mark > i { border-radius: 0.5px; background: var(--ui-tntc-c); opacity: 0; transition: background-color 300ms ease; }
.ui-tntc__mark > i[data-on] { opacity: 1; }
.ui-tntc__mark[data-person] > i { background: var(--ui-tntc-ink); }

/* Each new message makes room for itself – the card grows smoothly instead of jumping */
.ui-tntc__body { position: relative; height: var(--ui-tntc-h); transition: height 420ms var(--ui-tntc-ease); }
/* From the moment an agent read something tainted, its lifeline is red */
/* Lifelines draw down when they appear and follow every change in top and length smoothly */
.ui-tntc__life { position: absolute; width: 1px; margin-left: -0.5px; transition: top 420ms var(--ui-tntc-ease), height 420ms var(--ui-tntc-ease); animation: ui-tntc-down 500ms var(--ui-tntc-ease) both; background: repeating-linear-gradient(to bottom, var(--ui-tntc-life) 0 3px, transparent 3px 7px); }
/* From the moment an agent read something tainted, its lifeline is red */
.ui-tntc__life[data-red] { background: repeating-linear-gradient(to bottom, color-mix(in srgb, var(--ui-tntc-red) 70%, transparent) 0 3px, transparent 3px 7px); }
.ui-tntc__life[data-red][data-new] { animation: ui-tntc-down 600ms var(--ui-tntc-ease) 380ms both; }

/* While a participant works on a call, a thin bar in its color runs down its lifeline – red from where the taint got in */
.ui-tntc__bar { position: absolute; z-index: 1; width: 6px; border-radius: 3px; overflow: hidden; pointer-events: none; transition: top 420ms var(--ui-tntc-ease), height 420ms var(--ui-tntc-ease); background: color-mix(in srgb, var(--ui-tntc-c) 14%, transparent); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ui-tntc-c) 55%, transparent); transform-origin: top; }
.ui-tntc__bar[data-red] { background: color-mix(in srgb, var(--ui-tntc-c) 18%, transparent); }
.ui-tntc__bar[data-split] { border-bottom-left-radius: 0; border-bottom-right-radius: 0; }
.ui-tntc__bar[data-join] { border-top-left-radius: 0; border-top-right-radius: 0; animation: ui-tntc-down 600ms var(--ui-tntc-ease) both; }
.ui-tntc__bar[data-new] { animation: ui-tntc-grow 420ms var(--ui-tntc-ease) 440ms both; }
/* Still working: a light sweeps down the bar */
.ui-tntc__bar[data-open]::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--ui-tntc-c) 60%, transparent) 50%, transparent) 0 0 / 100% 48px no-repeat; animation: ui-tntc-sweep 1.4s linear infinite; }
.ui-tntc__mark[data-busy] > i { animation: ui-tntc-pixel 1.2s ease-in-out infinite both; }
.ui-tntc__mark[data-busy] > i:not([data-on]) { opacity: 0.16; }

.ui-tntc__list { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; }
.ui-tntc__list > li { position: absolute; left: 0; right: 0; height: ${u}px; }

/* A message: its step on the left, its label over the arrow */
.ui-tntc__msg { position: absolute; inset: 0; z-index: 2; display: block; width: 100%; margin: 0; padding: 0; border: 0; border-radius: 6px; background: none; color: inherit; font: inherit; text-align: left; pointer-events: none; --ui-tntc-arrow: color-mix(in srgb, var(--ui-tntc-c) 85%, transparent); }
.ui-tntc__msg:focus-visible { outline: 2px solid var(--ui-tntc-focus); outline-offset: -2px; }
.ui-tntc__step { position: absolute; top: 20px; left: 0; width: calc(var(--ui-tntc-g) - 10px); color: var(--ui-tntc-faint); font-size: 11px; line-height: 16px; text-align: right; font-variant-numeric: tabular-nums; }
.ui-tntc__msg[data-tainted] .ui-tntc__step { color: color-mix(in srgb, var(--ui-tntc-red) 70%, transparent); }
/* Only the tag over the line is the target – it lights up on hover, a click opens its card */
.ui-tntc__label { position: absolute; top: 3px; transform: translateX(-50%); text-align: center; pointer-events: auto; cursor: pointer; }
.ui-tntc__label[data-self] { top: 11px; transform: none; text-align: left; }
/* The label: a small tag in its line's color – the sender's, or red once it carries the taint */
.ui-tntc__tag { display: inline-flex; align-items: center; gap: 5px; max-width: 100%; overflow: hidden; padding: 0 6px; border-radius: 5px; background: color-mix(in srgb, var(--ui-tntc-c) 11%, var(--oz-surface, var(--ui-tntc-card))); color: color-mix(in srgb, var(--ui-tntc-c) 72%, var(--ui-tntc-strong)); font-size: 12px; line-height: 18px; white-space: nowrap; text-overflow: ellipsis; vertical-align: top; transition: background-color 160ms ease, box-shadow 160ms ease; }
.ui-tntc__tag > i { flex: none; width: 5px; height: 5px; border-radius: 50%; background: var(--ui-tntc-red); }
.ui-tntc__label:hover .ui-tntc__tag { background: color-mix(in srgb, var(--ui-tntc-c) 17%, var(--oz-surface, var(--ui-tntc-card))); }
.ui-tntc__msg[data-picked] .ui-tntc__tag { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-tntc-c) 45%, transparent); }
.ui-tntc__msg[data-blocked] .ui-tntc__tag { text-decoration: line-through; text-decoration-color: color-mix(in srgb, var(--ui-tntc-red) 50%, transparent); }

/* The arrow: solid for a call, dashed for a reply; red once it carries the taint */
.ui-tntc__arrow { position: absolute; top: 24px; height: 10px; }
/* A thin line – solid for a call, finely dashed for a reply – faint where it leaves, full where it lands */
.ui-tntc__line { position: absolute; top: 4.5px; left: 0; right: 0; height: 1px; background: var(--ui-tntc-arrow); -webkit-mask: linear-gradient(90deg, rgba(0, 0, 0, 0.12), #000); mask: linear-gradient(90deg, rgba(0, 0, 0, 0.12), #000); }
.ui-tntc__msg[data-reply] .ui-tntc__line { background: repeating-linear-gradient(90deg, var(--ui-tntc-arrow) 0 3px, transparent 3px 6px); }
.ui-tntc__arrow[data-left] .ui-tntc__line { left: 0; right: 0; -webkit-mask: linear-gradient(270deg, rgba(0, 0, 0, 0.12), #000); mask: linear-gradient(270deg, rgba(0, 0, 0, 0.12), #000); }
.ui-tntc__msg[data-reply] .ui-tntc__arrow[data-left] .ui-tntc__line { background: repeating-linear-gradient(270deg, var(--ui-tntc-arrow) 0 3px, transparent 3px 6px); }
/* Blocked: the arrow stops at a shield short of where it was going */
.ui-tntc__msg[data-blocked] .ui-tntc__line { right: 24px; }
.ui-tntc__msg[data-blocked] .ui-tntc__arrow[data-left] .ui-tntc__line { left: 24px; right: 0; }
.ui-tntc__guard { position: absolute; top: -6px; right: 4px; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 7px; background: var(--oz-surface, var(--ui-tntc-card)); box-shadow: 0 0 0 0.5px color-mix(in srgb, var(--ui-tntc-red) 45%, transparent), 0 2px 6px -2px color-mix(in srgb, var(--ui-tntc-red) 40%, transparent); color: var(--ui-tntc-red); }
.ui-tntc__arrow[data-left] .ui-tntc__guard { right: auto; left: 4px; }

/* A new message draws across with a light at its tip; a blocked one bumps into its shield */
.ui-tntc__msg[data-new] .ui-tntc__arrow { animation: ui-tntc-draw 520ms var(--ui-tntc-ease) both; }
.ui-tntc__msg[data-new] .ui-tntc__arrow[data-left] { animation-name: ui-tntc-draw-left; }
.ui-tntc__msg[data-new] .ui-tntc__label { animation: ui-tntc-fade 300ms ease 120ms both; }
/* The light at the tip of a new arrow rides it in; where it lands, a small ripple */
.ui-tntc__glow { position: absolute; top: 3px; left: 0; width: 30px; height: 4px; border-radius: 2px; background: linear-gradient(90deg, transparent, var(--ui-tntc-arrow)); filter: blur(1.5px); opacity: 0; animation: ui-tntc-run 580ms var(--ui-tntc-ease) both; pointer-events: none; }
.ui-tntc__arrow[data-left] .ui-tntc__glow { background: linear-gradient(270deg, transparent, var(--ui-tntc-arrow)); animation-name: ui-tntc-run-left; }
.ui-tntc__ripple { position: absolute; top: 5px; right: 0; width: 14px; height: 14px; border-radius: 50%; background: color-mix(in srgb, var(--ui-tntc-c) 45%, transparent); opacity: 0; pointer-events: none; animation: ui-tntc-ripple 620ms cubic-bezier(0.2, 0.7, 0.3, 1) 400ms both; --ui-tntc-rx: 50%; }
.ui-tntc__ripple[data-left] { right: auto; left: 0; --ui-tntc-rx: -50%; }
.ui-tntc__msg[data-new] .ui-tntc__guard { animation: ui-tntc-bump 520ms var(--ui-tntc-ease) 440ms both; }

/* The opened message */
.ui-tntc__card { position: fixed; inset: auto; z-index: 50; display: grid; gap: 8px; width: min(300px, calc(100vw - 24px)); margin: 0; padding: 12px; border: 0; overflow: visible; border-radius: 10px; background: var(--oz-surface, var(--ui-tntc-card)); box-shadow: var(--ui-tntc-pop); color: var(--ui-tntc-text); font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif); font-size: 13px; line-height: 20px; text-align: left; -webkit-font-smoothing: antialiased; animation: ui-tntc-in 220ms var(--ui-tntc-ease) both; }
.ui-tntc__card *, .ui-tntc__card *::before, .ui-tntc__card *::after { box-sizing: border-box; }
.ui-tntc__card-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-tntc__route { display: flex; align-items: center; gap: 5px; min-width: 0; color: var(--ui-tntc-muted); }
.ui-tntc__route > b { min-width: 0; overflow: hidden; color: var(--ui-tntc-ink); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-tntc__tag2 { display: inline-flex; flex: none; align-items: center; gap: 5px; height: 20px; margin-left: auto; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 500; }
.ui-tntc__tag2 svg { width: 12px; height: 12px; }
.ui-tntc__tag2 > i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.ui-tntc__tag2[data-tone="bad"], .ui-tntc__tag2[data-tone="block"] { background: color-mix(in srgb, var(--ui-tntc-red) 10%, transparent); color: var(--ui-tntc-red-ink); }
.ui-tntc__tag2[data-tone="clean"] { background: var(--ui-tntc-layer); color: var(--ui-tntc-text); }
.ui-tntc__card-label { color: var(--ui-tntc-ink); font-weight: 500; overflow-wrap: anywhere; }
.ui-tntc__detail { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; padding: 8px 10px; border-radius: 8px; background: var(--ui-tntc-layer); color: var(--ui-tntc-text); font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11.5px; line-height: 17px; overflow-wrap: anywhere; }
/* The message that brought the taint in shows the injected text in red */
.ui-tntc__detail[data-bad] { background: color-mix(in srgb, var(--ui-tntc-red) 7%, transparent); color: var(--ui-tntc-red-ink); }
.ui-tntc__from { overflow: hidden; color: var(--ui-tntc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-tntc__why { display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; padding: 8px 10px; border-radius: 8px; background: color-mix(in srgb, var(--ui-tntc-red) 7%, transparent); color: var(--ui-tntc-red-ink); font-size: 12px; line-height: 17px; overflow-wrap: anywhere; }
.ui-tntc__why > b { font-weight: 500; }

@keyframes ui-tntc-draw { from { clip-path: inset(-8px 100% -8px 0); } to { clip-path: inset(-8px 0 -8px 0); } }
@keyframes ui-tntc-draw-left { from { clip-path: inset(-8px 0 -8px 100%); } to { clip-path: inset(-8px 0 -8px 0); } }
@keyframes ui-tntc-run { 0% { left: -30px; opacity: 0; } 25% { opacity: 1; } 85% { left: calc(100% - 30px); opacity: 1; } 100% { left: calc(100% - 30px); opacity: 0; } }
@keyframes ui-tntc-run-left { 0% { left: 100%; opacity: 0; } 25% { opacity: 1; } 85% { left: 0; opacity: 1; } 100% { left: 0; opacity: 0; } }
@keyframes ui-tntc-ripple { from { transform: translate(var(--ui-tntc-rx), -50%) scale(0.4); opacity: 0.7; } to { transform: translate(var(--ui-tntc-rx), -50%) scale(2.6); opacity: 0; } }
@keyframes ui-tntc-grow { from { transform: scaleY(0); } }
@keyframes ui-tntc-sweep { from { background-position: 0 -48px; } to { background-position: 0 calc(100% + 48px); } }
@keyframes ui-tntc-pixel { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
@keyframes ui-tntc-bump { 0% { transform: scale(0.6); opacity: 0; } 55% { transform: scale(1.18); opacity: 1; } 100% { transform: scale(1); } }
@keyframes ui-tntc-down { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes ui-tntc-fade { from { opacity: 0; } }
@keyframes ui-tntc-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
@keyframes ui-tntc-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tntc *, .ui-tntc *::before, .ui-tntc *::after { animation: none !important; transition: none !important; }
  .ui-tntc__glow { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tntc {
  --ui-tntc-card: #1c1c1f;
  --ui-tntc-strong: var(--oz-ink, #ffffff);
  --ui-tntc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-tntc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-tntc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-tntc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-tntc-life: rgba(255, 255, 255, 0.16);
  --ui-tntc-layer: rgba(255, 255, 255, 0.05);
  --ui-tntc-person: rgba(255, 255, 255, 0.9);
  --ui-tntc-tool: rgba(255, 255, 255, 0.5);
  --ui-tntc-red: #f87171;
  --ui-tntc-red-ink: #fca5a5;
  --ui-tntc-green: #4ade80;
  --ui-tntc-green-bg: color-mix(in srgb, #4ade80 14%, transparent);
  --ui-tntc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-tntc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tntc-pop: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 8px 24px -6px rgba(0, 0, 0, 0.6);
}
`;
export { m as render };
