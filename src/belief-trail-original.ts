// @ts-nocheck
// Original evidence trajectory; consumer identity/data and optional style/motion.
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
function o({ id: e, busy: t }) { return (0, r.jsx)(`span`, { className: `ui-btrc__mark`, "data-busy": t || void 0, "aria-hidden": `true`, children: a(e).map((e, t) => (0, r.jsx)(`i`, { "data-on": e ? `` : void 0, style: { animationDelay: `${i[t]}ms` } }, t)) }); }
var s = 36;
var c = 112;
var l = 72;
var u = 9;
var d = 420;
var f = .35;
var p = 10;
var m = [62, 48, 70, 44, 56, 66];
var h = typeof window > `u` ? n.useEffect : n.useLayoutEffect;
var g = e => e && (typeof window > `u` || window.CSS?.supports(`color`, e)) ? e : void 0;
var _ = e => typeof e == `number` && Number.isFinite(e) ? Math.max(0, Math.min(100, e)) : void 0;
function ee({ d: e }) { let t = f / p; return (0, r.jsx)(`g`, { className: `ui-btrc__spark`, children: Array.from({ length: p }, (n, i) => (0, r.jsx)(`path`, { d: e, pathLength: 1, style: { strokeDasharray: `${t} 3`, strokeOpacity: 1 - i / p, "--a": `${t * (i + 1)}`, "--b": `${t * (i + 1) - 1 - f}` } }, i)) }); }
var v = 6;
var y = 14;
function b(e, t, n, r) { let i = e => e.toFixed(1); if (Math.abs(n - e) < .5)
    return `M${i(e)} ${i(t)}V${i(r)}`; let a = Math.min(r, t + v), o = Math.min(r, a + y); return `M${i(e)} ${i(t)}V${i(a)}C${i(e)} ${i(a + y * .55)} ${i(n)} ${i(o - y * .5)} ${i(n)} ${i(o)}V${i(r)}`; }
var x = (e, t) => e >= 80 ? t.yes : e >= 60 ? `Likely ${t.yes.toLowerCase()}` : e > 40 ? `Undecided` : e > 20 ? `Likely ${t.no.toLowerCase()}` : t.no;
function S({ sources: e, prior: t = 50, expected: i, labels: a = { no: `No`, yes: `Yes` }, agent: d, title: f = `Belief trail`, question: p, className: v, style, motion = true, emptyLabel = `No sources read yet` }) { let y = { no: a.no || `No`, yes: a.yes || `Yes` }, S = d.name, w = d.id, T = _(t) ?? 50, E = T, D = e.filter((t, n) => e.findIndex(e => e.id === t.id) === n).map(e => e.belief === void 0 || e.belief === null ? e : (E = _(e.belief) ?? E, { ...e, belief: E })), O = D.findIndex(e => _(e.belief) === void 0), k = O < 0 ? D : D.slice(0, O), A = O < 0 ? void 0 : D[O], j = A ? [...k, A] : k, M = Math.max(j.length, Math.min(40, Number.isFinite(i) ? Math.floor(i) : 0)), N = Math.max(0, M - j.length), P = !A && k.length > 0 && N === 0, F = k.length ? _(k[k.length - 1].belief) : T, I = Math.round(F >= 50 ? F : 100 - F), L = g(d.color), R = (0, n.useRef)(null), [z, te] = (0, n.useState)(c); h(() => { let e = R.current; if (!e)
    return; let t = () => te(e.getBoundingClientRect().width < 480 ? l : c); t(); let n = new ResizeObserver(t); return n.observe(e), () => n.disconnect(); }, []); let B = (0, n.useRef)(new Map), V = (0, n.useRef)(!1); (0, n.useEffect)(() => { V.current = !0; }, []); let [, ne] = (0, n.useState)(0), H = typeof performance > `u` ? 0 : performance.now(), U = e => u + e / 100 * (z - 18), W = e => e * s + s / 2, G = [{ x: U(T), y: 0 }, ...k.map((e, t) => ({ x: U(_(e.belief)), y: W(t) }))], K = k.map((e, t) => { let n = G[t], r = G[t + 1], i = b(n.x, n.y, r.x, r.y), a = r.x - n.x > .5 ? `yes` : r.x - n.x < -.5 ? `no` : `flat`; return B.current.has(e.id) || B.current.set(e.id, V.current ? H : -1e9), { s: e, k: t, d: i, dir: a, fresh: motion && H - B.current.get(e.id) < 720 }; }); for (let e of B.current.keys())
    k.some(t => t.id === e) || B.current.delete(e); (0, n.useEffect)(() => { if (!K.some(e => e.fresh))
    return; let e = setTimeout(() => ne(e => e + 1), 770); return () => clearTimeout(e); }); let q = G[G.length - 1], J = (0, n.useRef)(new Map); for (let e of j)
    J.current.has(e.id) || J.current.set(e.id, V.current ? H : -1e9); for (let e of J.current.keys())
    j.some(t => t.id === e) || J.current.delete(e); let Y = A ? { x: q.x, y: W(k.length) } : void 0, X = `ui-btrc-lead-${(0, n.useId)().replace(/:/g, ``)}`, Z = Math.max(1, M) + +!!M, Q = Z * s, $ = j.length ? P ? `${x(F, y)} · ${I}%` : `Reading ${Math.min(k.length + 1, Math.max(M, 1))}/${Math.max(M, 1)}` : `Waiting for sources`; return (0, r.jsxs)(`section`, { ref: R, className: [`ui-btrc`, v].filter(Boolean).join(` `), "data-state": P ? `done` : `open`, "aria-label": f, style: { "--ui-btrc-lane": `${z}px`, ...L ? { "--ui-btrc-a": L } : {}, ...style }, children: [(0, r.jsx)(`style`, { href: `ui-belief-trail-clean`, precedence: `default`, children: C }), (0, r.jsxs)(`header`, { className: `ui-btrc__head`, children: [(0, r.jsx)(`span`, { className: `ui-btrc__title`, dir: `auto`, title: f, children: f }), p ? (0, r.jsx)(`span`, { className: `ui-btrc__question`, dir: `auto`, title: p, children: p }) : null, (0, r.jsxs)(`span`, { className: `ui-btrc__status`, role: `status`, children: [(0, r.jsx)(`span`, { className: `ui-btrc__sr`, children: $ }), P ? (0, r.jsxs)(`span`, { className: `ui-btrc__badge`, "data-dir": F >= 60 ? `yes` : F <= 40 ? `no` : `flat`, "aria-hidden": `true`, children: [x(F, y), ` · `, I, `%`] }) : (0, r.jsxs)(`span`, { className: `ui-btrc__progress`, "aria-hidden": `true`, children: [(0, r.jsxs)(`svg`, { viewBox: `0 0 12 12`, width: `12`, height: `12`, children: [(0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `5.25` }), (0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `1.75`, pathLength: 100, style: { strokeDasharray: `${M ? k.length / M * 100 : 0} 100` } })] }), $] })] })] }), M ? (0, r.jsxs)(`div`, { className: `ui-btrc__body`, dir: `ltr`, children: [(0, r.jsxs)(`div`, { className: `ui-btrc__axis`, "aria-hidden": `true`, children: [(0, r.jsx)(`span`, { dir: `auto`, title: y.no, children: y.no }), (0, r.jsx)(`span`, { dir: `auto`, title: y.yes, children: y.yes })] }), (0, r.jsxs)(`div`, { className: `ui-btrc__log`, style: { height: Q }, children: [(0, r.jsxs)(`svg`, { className: `ui-btrc__rail`, width: z, height: Q, viewBox: `0 0 ${z} ${Q}`, "aria-hidden": `true`, children: [(0, r.jsx)(`line`, { className: `ui-btrc__mid`, x1: U(50), x2: U(50), y1: 0, y2: Q - s / 2 }), j.map((e, t) => { let n = W(t), i = t < k.length ? G[t + 1].x : q.x; return (0, r.jsx)(`line`, { className: `ui-btrc__rung`, "data-new": J.current.get(e.id) > -1e9 || void 0, x1: 0, x2: z, y1: n, y2: n, style: { transformOrigin: `${i}px ${n}px` } }, `r-${e.id}`); }), P ? (0, r.jsx)(`line`, { className: `ui-btrc__rung`, "data-end": ``, x1: 0, x2: z, y1: W(Z - 1), y2: W(Z - 1), style: { transformOrigin: `${q.x}px ${W(Z - 1)}px` } }) : null, K.map(e => (0, r.jsx)(`path`, { className: `ui-btrc__wire`, "data-dir": e.dir, "data-new": e.fresh || void 0, d: e.d, pathLength: 1 }, `l-${e.s.id}`)), Y ? (0, r.jsxs)(`g`, { children: [(0, r.jsx)(`clipPath`, { id: X, children: (0, r.jsx)(`rect`, { className: `ui-btrc__grow`, x: 0, y: q.y, width: z, height: Y.y - q.y }) }), (0, r.jsx)(`line`, { className: `ui-btrc__lead`, x1: q.x, x2: Y.x, y1: q.y, y2: Y.y, clipPath: `url(#${X})` })] }, `lead-${A.id}`) : null, K.map(e => e.fresh ? (0, r.jsx)(`g`, { "data-dir": e.dir, className: `ui-btrc__tone`, children: (0, r.jsx)(ee, { d: e.d }) }, `s-${e.s.id}`) : null), K.map(e => (0, r.jsx)(`g`, { className: `ui-btrc__dot`, "data-dir": e.dir, "data-new": e.fresh || void 0, children: (0, r.jsx)(`circle`, { cx: G[e.k + 1].x, cy: G[e.k + 1].y, r: 3 }) }, `d-${e.s.id}`)), Y ? (0, r.jsxs)(`g`, { className: `ui-btrc__dot`, "data-head": ``, "data-lead": ``, children: [(0, r.jsx)(`circle`, { className: `ui-btrc__pulse`, cx: Y.x, cy: Y.y, r: 3 }), (0, r.jsx)(`circle`, { cx: Y.x, cy: Y.y, r: 3 })] }, `head-${A.id}`) : null, P ? (0, r.jsx)(`g`, { className: `ui-btrc__dot`, "data-end": ``, "data-dir": F >= 60 ? `yes` : F <= 40 ? `no` : `flat`, children: (0, r.jsx)(`circle`, { cx: q.x, cy: W(Z - 1), r: 3 }) }) : null, P ? (0, r.jsx)(`path`, { className: `ui-btrc__wire`, "data-end": ``, "data-dir": F >= 60 ? `yes` : F <= 40 ? `no` : `flat`, d: `M${q.x} ${q.y}L${q.x} ${W(Z - 1)}`, pathLength: 1 }) : null] }), (0, r.jsxs)(`ol`, { className: `ui-btrc__entries`, "aria-label": `Sources`, children: [j.map((e, t) => { let n = _(e.belief), i = t === 0 ? T : _(j[t - 1].belief) ?? T, a = n === void 0 ? void 0 : Math.round(n - i), s = [e.title, e.domain, e.note].filter(Boolean).join(` · `), c = (0, r.jsxs)(r.Fragment, { children: [e.icon ? (0, r.jsx)(`span`, { className: `ui-btrc__icon`, "aria-hidden": `true`, children: e.icon }) : null, (0, r.jsx)(`span`, { className: `ui-btrc__chip-label`, dir: `auto`, children: e.title || e.domain || `Untitled` })] }); return (0, r.jsxs)(`li`, { className: `ui-btrc__entry`, "data-reading": n === void 0 || void 0, title: s, children: [(0, r.jsxs)(`span`, { className: `ui-btrc__line`, children: [(0, r.jsxs)(`span`, { className: `ui-btrc__who`, children: [(0, r.jsx)(o, { id: w, busy: n === void 0 }), (0, r.jsx)(`span`, { className: `ui-btrc__sr`, children: S })] }), (0, r.jsx)(`span`, { className: `ui-btrc__action`, children: n === void 0 ? `is reading` : `read` }), e.href ? (0, r.jsx)(`a`, { className: `ui-btrc__chip`, href: e.href, target: `_blank`, rel: `noreferrer noopener`, children: c }) : (0, r.jsx)(`span`, { className: `ui-btrc__chip`, children: c })] }), (0, r.jsx)(`span`, { className: `ui-btrc__shift`, "data-dir": a === void 0 ? void 0 : a > 0 ? `yes` : a < 0 ? `no` : `flat`, "aria-hidden": `true`, children: n === void 0 ? `` : a === 0 ? `±0` : a > 0 ? `+${a}` : `−${-a}` }), (0, r.jsx)(`span`, { className: `ui-btrc__sr`, children: n === void 0 ? `` : `, now ${Math.round(n)}% ${y.yes.toLowerCase()}${e.note ? `. ${e.note}` : ``}` })] }, e.id); }), Array.from({ length: N }, (e, t) => (0, r.jsx)(`li`, { className: `ui-btrc__entry`, "data-rest": ``, "aria-hidden": `true`, children: (0, r.jsx)(`span`, { className: `ui-btrc__bar`, style: { width: `${m[(j.length + t) % m.length]}%` } }) }, `rest-${t}`)), M ? P ? (0, r.jsx)(`li`, { className: `ui-btrc__entry`, "data-end": ``, children: (0, r.jsxs)(`span`, { className: `ui-btrc__line`, children: [(0, r.jsxs)(`span`, { className: `ui-btrc__who`, children: [(0, r.jsx)(o, { id: w }), (0, r.jsx)(`span`, { className: `ui-btrc__sr`, children: S })] }), (0, r.jsx)(`span`, { className: `ui-btrc__action`, children: `concluded` }), (0, r.jsxs)(`span`, { className: `ui-btrc__badge`, "data-dir": F >= 60 ? `yes` : F <= 40 ? `no` : `flat`, children: [x(F, y), ` · `, I, `%`] })] }) }) : (0, r.jsx)(`li`, { className: `ui-btrc__entry`, "data-rest": ``, "data-last": ``, "aria-hidden": `true`, children: (0, r.jsx)(`span`, { className: `ui-btrc__bar`, style: { width: `34%` } }) }) : null] })] })] }) : (0, r.jsx)(`p`, { className: `ui-btrc__empty`, children: emptyLabel })] }); }
var C = `
.ui-btrc {
  --ui-btrc-card: #ffffff;
  --ui-btrc-agent: var(--ui-btrc-a, rgba(0, 96, 226, 0.78));
  --ui-btrc-strong: var(--oz-ink, #000000);
  --ui-btrc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-btrc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-btrc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-btrc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-btrc-chip: var(--oz-subtle, rgba(0, 0, 0, 0.05));
  --ui-btrc-link: var(--ui-btrc-a, #83c7fe);
  --ui-btrc-head: var(--ui-btrc-a, var(--oz-info, #0070d6));
  --ui-btrc-mid: rgba(0, 0, 0, 0.08);
  --ui-btrc-rung: rgba(0, 0, 0, 0.12);
  /* Toward yes, toward no – the rail takes a light tint of each, its dots the full color */
  --ui-btrc-yes: #1f7fe8;
  --ui-btrc-no: #ee3e9e;
  --ui-btrc-flat: rgba(0, 0, 0, 0.32);
  --ui-btrc-tint: 55%;
  --ui-btrc-skeleton: rgba(0, 0, 0, 0.06);
  --ui-btrc-sheen: rgba(255, 255, 255, 0.9);
  --ui-btrc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-btrc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btrc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  border-radius: calc(var(--oz-radius-lg, 10px) + 2px);
  background: var(--oz-surface, var(--ui-btrc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-btrc-shadow));
  container: ui-btrc / inline-size;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 24px;
  color: var(--ui-btrc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-btrc *, .ui-btrc *::before, .ui-btrc *::after { box-sizing: border-box; }
.ui-btrc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- On top: the title, the question, and where the research stands ----- */
.ui-btrc__head { display: flex; align-items: baseline; gap: 8px; min-width: 0; padding: 12px 16px 0; }
.ui-btrc__title { flex: none; max-width: 40%; overflow: hidden; color: var(--ui-btrc-strong); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-btrc__question { flex: 1 1 0; min-width: 0; overflow: hidden; color: var(--ui-btrc-muted); white-space: nowrap; text-overflow: ellipsis; }
.ui-btrc__status { display: flex; flex: none; align-items: center; align-self: center; margin-inline-start: auto; color: var(--ui-btrc-muted); font-size: 12px; line-height: 20px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-btrc__progress { display: inline-flex; align-items: center; gap: 6px; }
.ui-btrc__progress svg { flex: none; fill: none; stroke: currentColor; }
.ui-btrc__progress circle:first-child { stroke-width: 1.25; }
.ui-btrc__progress circle:last-child { stroke-width: 3.5; transform: rotate(-90deg); transform-origin: 6px 6px; transition: stroke-dasharray 400ms ease; }
.ui-btrc__badge { display: inline-block; max-width: 100%; height: 20px; padding: 0 7px; overflow: hidden; border-radius: 6px; background: color-mix(in srgb, var(--ui-btrc-tone, var(--ui-btrc-head)) 12%, transparent); color: color-mix(in srgb, var(--ui-btrc-tone, var(--ui-btrc-head)) 80%, var(--ui-btrc-strong)); font-size: 12px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; vertical-align: middle; animation: ui-btrc-in 220ms var(--ui-btrc-ease) both; }

/* ----- The log: the rail lane on the left, one sentence per source ----- */
.ui-btrc__empty { margin: 0; padding: 10px 16px 14px; color: var(--ui-btrc-muted); }
.ui-btrc__body { padding: 12px 16px 12px; }
.ui-btrc__axis { display: flex; justify-content: space-between; width: var(--ui-btrc-lane); height: 18px; margin-bottom: 2px; padding: 0 2px; color: var(--ui-btrc-muted); font-size: 11px; line-height: 18px; }
.ui-btrc__axis > span { max-width: 48%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-btrc__log { position: relative; }
.ui-btrc__entries { display: grid; grid-auto-rows: ${s}px; margin: 0; padding: 0 0 0 calc(var(--ui-btrc-lane) + 14px); list-style: none; }

/* The rail: a narrow scale from No to Yes – the trail wanders across it, a dot on every source */
.ui-btrc__rail { position: absolute; top: 0; left: 0; overflow: visible; pointer-events: none; }
.ui-btrc__mid { stroke: var(--ui-btrc-mid); stroke-width: 1; }
.ui-btrc__rung { stroke: var(--ui-btrc-rung); stroke-width: 1; stroke-dasharray: 2 3; }
.ui-btrc__rung[data-new] { animation: ui-btrc-rung 300ms var(--ui-btrc-ease) 220ms both; }
.ui-btrc__rung[data-end] { animation: ui-btrc-rung 300ms var(--ui-btrc-ease) 220ms both; }
.ui-btrc__wire { fill: none; stroke: var(--ui-btrc-wire, var(--ui-btrc-link)); stroke-width: 1.5; stroke-linecap: round; transition: opacity 200ms ease; }
.ui-btrc [data-dir="yes"] { --ui-btrc-tone: var(--ui-btrc-yes); --ui-btrc-wire: color-mix(in srgb, var(--ui-btrc-yes) var(--ui-btrc-tint), var(--oz-surface, var(--ui-btrc-card))); }
.ui-btrc [data-dir="no"] { --ui-btrc-tone: var(--ui-btrc-no); --ui-btrc-wire: color-mix(in srgb, var(--ui-btrc-no) var(--ui-btrc-tint), var(--oz-surface, var(--ui-btrc-card))); }
.ui-btrc [data-dir="flat"] { --ui-btrc-tone: var(--ui-btrc-flat); --ui-btrc-wire: var(--ui-btrc-flat); }
.ui-btrc__wire[data-new] { stroke-dasharray: 1 2; animation: ui-btrc-draw ${d}ms cubic-bezier(0.45, 0, 0.25, 1) both; }
.ui-btrc__wire[data-end] { stroke-dasharray: 1 2; animation: ui-btrc-draw 260ms ease-out both; }
.ui-btrc__lead { stroke: var(--ui-btrc-head); stroke-opacity: 0.6; stroke-width: 1.5; stroke-dasharray: 1.5 3.5; stroke-linecap: round; animation: ui-btrc-flow 900ms linear infinite; }
.ui-btrc__grow { animation: ui-btrc-grow 280ms cubic-bezier(0.45, 0, 0.25, 1) both; }
.ui-btrc__dot[data-lead] { animation: ui-btrc-pop 140ms var(--ui-btrc-ease) 220ms both; }
.ui-btrc__spark { filter: blur(0.4px) drop-shadow(0 0 2.5px var(--ui-btrc-tone, var(--ui-btrc-head))); }
.ui-btrc__spark > path { fill: none; stroke: var(--ui-btrc-tone, var(--ui-btrc-head)); stroke-width: 1.5; stroke-dashoffset: var(--b); animation: ui-btrc-spark ${Math.round(d * 1.35)}ms cubic-bezier(0.45, 0, 0.25, 1) both; }
.ui-btrc__dot { transform-box: fill-box; transform-origin: center; transition: transform 200ms var(--ui-btrc-ease); }
.ui-btrc__dot[data-new] { animation: ui-btrc-pop 140ms var(--ui-btrc-ease) ${Math.round(d * .8)}ms both; }
.ui-btrc__dot[data-end] { animation: ui-btrc-pop 140ms var(--ui-btrc-ease) 220ms both; }
.ui-btrc__dot circle { fill: var(--ui-btrc-tone, var(--ui-btrc-link)); stroke: var(--oz-surface, var(--ui-btrc-card)); stroke-width: 1.5; transition: fill 200ms ease; }
.ui-btrc__dot[data-head] circle { fill: var(--ui-btrc-head); }
.ui-btrc__dot circle.ui-btrc__pulse { stroke: none; transform-box: fill-box; transform-origin: center; animation: ui-btrc-pulse 1400ms ease-out infinite; }

/* A sentence: the agent's mark and name, what it did, the source as a quiet gray chip – how far it moved on the right */
.ui-btrc__entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 12px; min-width: 0; margin-inline-start: -6px; padding: 0 6px; border-radius: 8px; transition: opacity 200ms ease; animation: ui-btrc-in 240ms var(--ui-btrc-ease) both; }
.ui-btrc__line { display: flex; align-items: center; gap: 6px; min-width: 0; white-space: nowrap; }
.ui-btrc__who { display: inline-flex; flex: none; align-items: center; gap: 6px; max-width: 40%; min-width: 0; }
.ui-btrc__name { min-width: 0; overflow: hidden; color: var(--ui-btrc-ink); font-weight: 500; text-overflow: ellipsis; }
.ui-btrc__action { flex: none; color: var(--ui-btrc-text); }
.ui-btrc__chip { display: inline-flex; flex: 0 1 auto; align-items: center; gap: 6px; min-width: 0; height: 22px; padding: 0 7px 0 5px; border-radius: 6px; background: var(--ui-btrc-chip); color: var(--ui-btrc-ink); font-size: 12.5px; text-decoration: none; }
a.ui-btrc__chip { cursor: pointer; transition: background-color 150ms ease; }
a.ui-btrc__chip:hover { background: color-mix(in srgb, var(--ui-btrc-chip), var(--ui-btrc-strong) 5%); }
a.ui-btrc__chip:focus-visible { outline: 2px solid var(--ui-btrc-focus); outline-offset: 2px; }
.ui-btrc__icon { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-btrc__icon > :is(svg, img) { display: block; width: 14px; height: 14px; object-fit: contain; }
.ui-btrc__chip-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-btrc__shift { min-width: 2.4em; color: var(--ui-btrc-tone, var(--ui-btrc-muted)); font-size: 12px; font-variant-numeric: tabular-nums; text-align: right; }
.ui-btrc__shift[data-dir="flat"] { color: var(--ui-btrc-muted); }
/* The source being read: one light band sweeps over the whole row, the dot keeps pulsing, the mark keeps twinkling */
.ui-btrc__entry[data-reading] {
  -webkit-mask: linear-gradient(90deg, #000 0 40%, rgba(0, 0, 0, 0.3) 50%, #000 60% 100%) 0 0 / 250% 100%;
  mask: linear-gradient(90deg, #000 0 40%, rgba(0, 0, 0, 0.3) 50%, #000 60% 100%) 0 0 / 250% 100%;
  animation: ui-btrc-in 240ms var(--ui-btrc-ease) both, ui-btrc-sweep 700ms cubic-bezier(0.4, 0, 0.6, 1) 40ms infinite;
}
/* Sources still to come: quiet loading rows with one sheen */
.ui-btrc__entry[data-rest] { animation: none; }
.ui-btrc__bar { position: relative; height: 7px; overflow: hidden; border-radius: 4px; background: var(--ui-btrc-skeleton); }
.ui-btrc__bar::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, var(--ui-btrc-sheen), transparent); transform: translateX(-100%); animation: ui-btrc-bar 1.6s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
.ui-btrc__entry[data-last] .ui-btrc__bar::after { animation: none; }

.ui-btrc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-btrc__mark > i { border-radius: 0.5px; background: var(--ui-btrc-agent); opacity: 0; }
.ui-btrc__mark > i[data-on] { opacity: 1; }
.ui-btrc__mark[data-busy] > i[data-on] { animation: ui-btrc-twinkle 1200ms ease-in-out infinite; }

/* Narrow: the question and how far each source moved step back */
@container ui-btrc (max-width: 480px) {
  .ui-btrc__question, .ui-btrc__shift { display: none; }
  .ui-btrc__entry { grid-template-columns: minmax(0, 1fr); }
  .ui-btrc__entries { padding-left: calc(var(--ui-btrc-lane) + 10px); }
}

@keyframes ui-btrc-in { from { opacity: 0; filter: blur(4px); transform: translateY(4px); } }
@keyframes ui-btrc-pop { from { opacity: 0; transform: scale(0.3); } }
@keyframes ui-btrc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-btrc-spark { from { stroke-dashoffset: var(--a); } to { stroke-dashoffset: var(--b); } }
@keyframes ui-btrc-pulse { from { opacity: 0.35; transform: scale(1); } to { opacity: 0; transform: scale(2.6); } }
@keyframes ui-btrc-rung { from { opacity: 0; transform: scaleX(0); } }
@keyframes ui-btrc-grow { from { height: 0; } }
@keyframes ui-btrc-flow { to { stroke-dashoffset: -10; } }
@keyframes ui-btrc-sweep { from { -webkit-mask-position: 100% 0; mask-position: 100% 0; } to { -webkit-mask-position: 0 0; mask-position: 0 0; } }
@keyframes ui-btrc-bar { to { transform: translateX(100%); } }
@keyframes ui-btrc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

@media (prefers-reduced-motion: reduce) {
  .ui-btrc *, .ui-btrc *::before, .ui-btrc *::after { animation: none !important; transition: none !important; }
  .ui-btrc__spark, .ui-btrc__pulse { display: none; }
  .ui-btrc__entry[data-reading] { -webkit-mask: none; mask: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-btrc {
  --ui-btrc-card: #1c1c1f;
  --ui-btrc-agent: var(--ui-btrc-a, rgba(77, 141, 255, 0.85));
  --ui-btrc-strong: var(--oz-ink, #ffffff);
  --ui-btrc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-btrc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-btrc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-btrc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-btrc-chip: var(--oz-subtle, rgba(255, 255, 255, 0.07));
  --ui-btrc-link: var(--ui-btrc-a, #2f6fb8);
  --ui-btrc-head: var(--ui-btrc-a, #4d8dff);
  --ui-btrc-mid: rgba(255, 255, 255, 0.12);
  --ui-btrc-rung: rgba(255, 255, 255, 0.13);
  --ui-btrc-yes: #4d8dff;
  --ui-btrc-no: #f45fab;
  --ui-btrc-flat: rgba(255, 255, 255, 0.34);
  --ui-btrc-tint: 62%;
  --ui-btrc-skeleton: rgba(255, 255, 255, 0.06);
  --ui-btrc-sheen: rgba(255, 255, 255, 0.08);
  --ui-btrc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-btrc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;
export { S as render };
