// @ts-nocheck
// Original spiral visualization driven exclusively by caller rounds.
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
function o({ id: e, busy: t }) { return (0, r.jsx)(`span`, { className: `ui-srlc__mark`, "data-busy": t || void 0, "aria-hidden": `true`, children: a(e).map((e, t) => (0, r.jsx)(`i`, { "data-on": e ? `` : void 0, style: { animationDelay: `${i[t]}ms` } }, t)) }); }
var s = 100;
var c = 92;
var l = 29;
var u = 640;
var d = .42;
var f = 10;
var p = e => e && (typeof window > `u` || window.CSS?.supports(`color`, e)) ? e : void 0;
var m = e => typeof e == `number` && Number.isFinite(e) ? Math.max(0, Math.min(100, Math.round(e))) : void 0;
function h(e, t) { let n = c - 54 * e / (2 * Math.PI * t); return [s + n * Math.sin(e), s - n * Math.cos(e)]; }
function g(e, t, n) { let r = Math.PI * (2 * e + t), i = ``; for (let e = 0; e <= 48; e++) {
    let [t, a] = h(r + Math.PI * e / 48, n);
    i += `${e ? `L` : `M`}${t.toFixed(2)} ${a.toFixed(2)}`;
} return i; }
function _({ d: e, loop: t }) { let n = d / f; return (0, r.jsx)(`g`, { className: t ? `ui-srlc__comet` : `ui-srlc__spark`, children: Array.from({ length: f }, (t, i) => (0, r.jsx)(`path`, { d: e, pathLength: 1, style: { strokeDasharray: `${n} 3`, strokeOpacity: 1 - i / f, "--a": `${n * (i + 1)}`, "--b": `${n * (i + 1) - 1 - d}` } }, i)) }); }
function v(e) { let [t, r] = (0, n.useState)(e), i = (0, n.useRef)(e); return (0, n.useEffect)(() => { if (e === void 0)
    return r(void 0); let t = i.current ?? 0; if (i.current = e, t === e || window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches)
    return r(e); let n = performance.now(), a = 0, o = i => { let s = Math.min(1, (i - n) / 700); r(Math.round(t + (e - t) * (1 - (1 - s) ** 3))), s < 1 && (a = requestAnimationFrame(o)); }; return a = requestAnimationFrame(o), () => cancelAnimationFrame(a); }, [e]), t; }
function y({ score: e, who: t, busy: n, good: i }) { return (0, r.jsxs)(`svg`, { className: `ui-srlc__ring-icon`, viewBox: `0 0 16 16`, "data-who": t, "data-busy": n || void 0, "data-good": i || void 0, "aria-hidden": `true`, children: [(0, r.jsx)(`circle`, { className: `ui-srlc__ring-track`, cx: `8`, cy: `8`, r: `6` }), (0, r.jsx)(`circle`, { className: `ui-srlc__ring-arc`, cx: `8`, cy: `8`, r: `6`, pathLength: 100, style: { "--ui-srlc-fill-to": `${100 - (n ? 28 : e ?? 0)}` } })] }); }
function b({ rounds: e, writer: t = { id: `writer`, name: `Writer` }, critic: i = { id: `critic`, name: `Critic` }, threshold: a = 85, maxRounds: u = 5, title: d = `Self-review`, task: f, className: b, style, motion = true }) { let S = Math.max(1, Math.min(12, Math.round(Number.isFinite(u) ? u : 5))), C = Math.max(0, Math.min(100, Number.isFinite(a) ? a : 85)), w = e.slice(0, S), T = w[w.length - 1], E = T?.phase ?? `done`, D = m(T?.score), O = !!T && E === `done` && D !== void 0 && D >= C, k = !O && w.length >= S && E === `done`, A = O || k, j = v(m([...w].reverse().find(e => (e.phase ?? `done`) === `done` && m(e.score) !== void 0)?.score)), [M, N] = (0, n.useState)(null), P = (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``), F = (0, n.useRef)(new Set), I = (0, n.useRef)(new Set), L = (0, n.useRef)(!1); (0, n.useEffect)(() => { L.current = !0; }, []); let R = []; for (let e = 0; e < S; e++) {
    let t = w[e], n = t?.phase ?? `done`;
    for (let r = 0; r < 2; r++) {
        let i = t ? r === 0 ? n === `writing` ? `active` : `done` : n === `done` ? `done` : n === `reviewing` ? `active` : `pending` : A ? `skipped` : `pending`, a = `${e}-${r}`;
        i === `done` && !F.current.has(a) && (F.current.add(a), L.current && I.current.add(a)), R.push({ key: a, i: e, k: r, d: g(e, r, S), state: i });
    }
} let z = `exit-${w.length}`; O && !F.current.has(z) && (F.current.add(z), L.current && I.current.add(z)); let [, B] = h(2 * Math.PI * w.length, S), V = `M${s} ${B.toFixed(2)}L${s} 71`, H = e => e.phase ?? `done`, U = T ? O ? `Passed in ${w.length} ${w.length === 1 ? `round` : `rounds`}` : k ? `Stopped after ${w.length} rounds` : `Round ${w.length} · ${E === `writing` ? `Writing` : E === `reviewing` ? `Reviewing` : `Revising`}` : `Waiting for a draft`, W = { "--ui-srlc-w": p(t.color), "--ui-srlc-c": p(i.color) }; return (0, r.jsxs)(`section`, { className: [`ui-srlc`, b].filter(Boolean).join(` `), style: { ...W, ...style }, "data-state": O ? `passed` : k ? `stopped` : `working`, "aria-label": d, children: [(0, r.jsx)(`style`, { href: `ui-self-review-loop-clean`, precedence: `default`, children: x }), (0, r.jsxs)(`header`, { className: `ui-srlc__head`, children: [(0, r.jsx)(`span`, { className: `ui-srlc__title`, title: d, children: d }), f ? (0, r.jsx)(`span`, { className: `ui-srlc__task`, title: f, children: f }) : null, (0, r.jsx)(`span`, { className: `ui-srlc__status`, "data-live": !A && !!T || void 0, role: `status`, children: U })] }), (0, r.jsxs)(`div`, { className: `ui-srlc__body`, children: [(0, r.jsxs)(`div`, { className: `ui-srlc__spiral`, "aria-hidden": `true`, children: [(0, r.jsxs)(`svg`, { viewBox: `0 0 200 200`, "data-hot": M !== null || void 0, children: [(0, r.jsxs)(`defs`, { children: [[`plain`, `lit`, `pass`].map(e => (0, r.jsxs)(`linearGradient`, { id: `${P}-${e}`, className: `ui-srlc__fill`, "data-fill": e, x1: `0`, y1: `0`, x2: `0`, y2: `1`, children: [(0, r.jsx)(`stop`, { offset: `0` }), (0, r.jsx)(`stop`, { offset: `0.42` })] }, e)), (0, r.jsxs)(`linearGradient`, { id: `${P}-edge`, className: `ui-srlc__fill`, "data-fill": `edge`, x1: `0`, y1: `0`, x2: `0`, y2: `1`, children: [(0, r.jsx)(`stop`, { offset: `0` }), (0, r.jsx)(`stop`, { offset: `0.3` })] })] }), Array.from({ length: S }, (e, t) => { let n = w[t], i = n && (t < w.length - 1 || H(n) === `done`) ? `lit` : `plain`; return (0, r.jsxs)(`g`, { className: `ui-srlc__ring`, "data-skipped": !n && A || void 0, children: [(0, r.jsx)(`circle`, { cx: s, cy: s, r: c - 54 * t / S + 6, fill: `url(#${P}-${i})` }), (0, r.jsx)(`circle`, { className: `ui-srlc__shine`, cx: s, cy: s, r: c - 54 * t / S + 5.5, stroke: `url(#${P}-edge)` })] }, `disc-${t}`); }), R.map(e => e.state === `done` ? (0, r.jsx)(`path`, { className: `ui-srlc__arc`, "data-who": e.k ? `critic` : `writer`, "data-new": I.current.has(e.key) || void 0, "data-hot": M === e.i || void 0, d: e.d, pathLength: 1 }, e.key) : null), R.map(e => motion && e.state === `done` && I.current.has(e.key) ? (0, r.jsx)(`g`, { "data-who": e.k ? `critic` : `writer`, children: (0, r.jsx)(_, { d: e.d }) }, `${e.key}-spark`) : null), R.map(e => motion && e.state === `active` ? (0, r.jsx)(`g`, { "data-who": e.k ? `critic` : `writer`, children: (0, r.jsx)(_, { d: e.d, loop: !0 }) }, `${e.key}-comet`) : null), O ? (0, r.jsx)(`path`, { className: `ui-srlc__exit`, "data-new": I.current.has(z) || void 0, d: V, pathLength: 1 }) : null, R.map(e => { if (e.state !== `done`)
                                    return null; let [t, n] = h(Math.PI * (2 * e.i + e.k + 1), S); return (0, r.jsx)(`circle`, { className: `ui-srlc__dot`, "data-who": e.k ? `critic` : `writer`, "data-new": I.current.has(e.key) || void 0, "data-hot": M === e.i || void 0, cx: t, cy: n, r: 3.5 }, `${e.key}-dot`); }), (0, r.jsxs)(`g`, { className: `ui-srlc__ring`, "data-core": ``, children: [(0, r.jsx)(`circle`, { cx: s, cy: s, r: l, fill: `url(#${P}-${O ? `pass` : `plain`})` }), (0, r.jsx)(`circle`, { className: `ui-srlc__shine`, cx: s, cy: s, r: 28.5, stroke: `url(#${P}-edge)` })] })] }), (0, r.jsxs)(`div`, { className: `ui-srlc__score`, children: [(0, r.jsx)(`b`, { children: j ?? `–` }), (0, r.jsx)(`small`, { children: O ? `Passed` : k ? `Stopped` : `Pass ${C}` })] })] }), (0, r.jsxs)(`div`, { className: `ui-srlc__panel`, children: [(0, r.jsxs)(`p`, { className: `ui-srlc__legend`, children: [(0, r.jsxs)(`span`, { "data-who": `writer`, children: [(0, r.jsx)(o, { id: t.id, busy: !A && E === `writing` }), (0, r.jsx)(`span`, { className: `ui-srlc__name`, dir: `auto`, title: t.name, children: t.name || `Writer` })] }), (0, r.jsxs)(`span`, { "data-who": `critic`, children: [(0, r.jsx)(o, { id: i.id, busy: !A && E === `reviewing` }), (0, r.jsx)(`span`, { className: `ui-srlc__name`, dir: `auto`, title: i.name, children: i.name || `Critic` })] })] }), (0, r.jsx)(`ol`, { className: `ui-srlc__rounds`, "aria-label": `Rounds`, onMouseLeave: () => N(null), children: Array.from({ length: S }, (e, t) => { let n = w[t]; if (!n)
                                return (0, r.jsx)(`li`, { className: `ui-srlc__round`, "data-empty": A ? `skipped` : `pending`, "aria-hidden": `true`, children: (0, r.jsx)(`span`, { className: `ui-srlc__bar`, style: { width: `${[72, 64, 78, 58, 68][t % 5]}%` } }) }, `empty-${t}`); let i = H(n), a = i === `done` ? m(n.score) : void 0, o = t > 0 ? m(w[t - 1].score) : void 0, s = a !== void 0 && o !== void 0 ? a - o : void 0, c = a !== void 0 && a >= C, l = i === `writing` ? `Writing draft ${t + 1}` : i === `reviewing` ? `Reviewing draft ${t + 1}` : n.critique || (c ? `No issues` : `Draft ${t + 1}`); return (0, r.jsxs)(`li`, { className: `ui-srlc__round`, "data-phase": i, "data-good": c || void 0, "data-current": t === w.length - 1 || void 0, title: [n.draft, i === `done` ? n.critique : ``].filter(Boolean).join(` · `), onMouseEnter: () => N(t), children: [(0, r.jsx)(y, { score: a, who: i === `writing` ? `writer` : `critic`, busy: i !== `done`, good: c }), (0, r.jsxs)(`span`, { className: `ui-srlc__sr`, children: [`Round `, t + 1, `. `, n.draft, `. `] }), (0, r.jsx)(`span`, { className: `ui-srlc__text`, dir: `auto`, "data-live": i !== `done` || void 0, children: l }), a === void 0 ? null : (0, r.jsxs)(`span`, { className: `ui-srlc__points`, children: [s ? (0, r.jsxs)(`small`, { "data-down": s < 0 || void 0, children: [s > 0 ? `+` : `−`, Math.abs(s)] }) : null, (0, r.jsxs)(`b`, { children: [a, (0, r.jsxs)(`span`, { className: `ui-srlc__sr`, children: [` of 100`, c ? `, passed` : ``] })] })] })] }, `${t}-${n.id}`); }) })] })] })] }); }
var x = `
.ui-srlc {
  --ui-srlc-card: #ffffff;
  --ui-srlc-strong: var(--oz-ink, #000000);
  --ui-srlc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-srlc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-srlc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-srlc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-srlc-sheet: var(--oz-subtle, rgba(0, 0, 0, 0.04));
  --ui-srlc-track: rgba(0, 0, 0, 0.07);
  --ui-srlc-layer: #f7f7f8;
  --ui-srlc-sheen: rgba(255, 255, 255, 0.7);
  --ui-srlc-hover: rgba(0, 0, 0, 0.03);
  --ui-srlc-disc: var(--oz-surface, #ffffff);
  --ui-srlc-disc-top: color-mix(in srgb, #000 5%, var(--ui-srlc-disc));
  --ui-srlc-disc-lit: color-mix(in srgb, color-mix(in srgb, var(--ui-srlc-writer), var(--ui-srlc-critic)) 13%, var(--ui-srlc-disc));
  --ui-srlc-disc-pass: color-mix(in srgb, #2fb24c 22%, var(--ui-srlc-disc));
  --ui-srlc-disc-pass-end: color-mix(in srgb, #2fb24c 7%, var(--ui-srlc-disc));
  --ui-srlc-edge: rgba(0, 0, 0, 0.05);
  --ui-srlc-shine: #ffffff;
  --ui-srlc-shade: rgba(0, 0, 0, 0.04);
  --ui-srlc-writer: var(--ui-srlc-w, rgba(0, 96, 226, 0.78));
  --ui-srlc-critic: var(--ui-srlc-c, #8b5cf6);
  --ui-srlc-green: #1f8a3b;
  --ui-srlc-green-line: #2fb24c;
  --ui-srlc-green-bg: color-mix(in srgb, #2fb24c 11%, transparent);
  --ui-srlc-red: var(--oz-danger, #c4320a);
  --ui-srlc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-srlc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-srlc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  border-radius: calc(var(--oz-radius-lg, 10px) + 2px);
  background: var(--oz-surface, var(--ui-srlc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-srlc-shadow));
  container: ui-srlc / inline-size;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-srlc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-srlc *, .ui-srlc *::before, .ui-srlc *::after { box-sizing: border-box; }
.ui-srlc svg { display: block; overflow: visible; }
.ui-srlc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- On top: the title, what the loop works on, and where it stands ----- */
.ui-srlc__head { display: flex; align-items: baseline; gap: 8px; min-width: 0; padding: 12px 16px 0; line-height: 24px; }
.ui-srlc__title { flex: none; max-width: 50%; overflow: hidden; color: var(--ui-srlc-strong); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-srlc__task { flex: 1 1 0; min-width: 0; overflow: hidden; color: var(--ui-srlc-muted); white-space: nowrap; text-overflow: ellipsis; }
.ui-srlc__status { flex: none; margin-left: auto; color: var(--ui-srlc-muted); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-srlc[data-state="passed"] .ui-srlc__status { color: var(--ui-srlc-green); }
.ui-srlc[data-state="stopped"] .ui-srlc__status { color: var(--ui-srlc-red); }
.ui-srlc__status[data-live] {
  background: linear-gradient(90deg, var(--ui-srlc-muted) 0 40%, var(--ui-srlc-faint) 50%, var(--ui-srlc-muted) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-srlc-shine 1100ms linear infinite;
}

.ui-srlc__body { display: grid; grid-template-columns: 196px minmax(0, 1fr); gap: 24px; align-items: center; padding: 12px 16px 16px; }

/* ----- The spiral: a turn per round, the writer's half and the critic's, the score in the middle ----- */
.ui-srlc__spiral { position: relative; width: 196px; height: 196px; }
.ui-srlc__spiral svg { width: 100%; height: 100%; }
.ui-srlc__arc { fill: none; stroke-width: 2; stroke-linecap: round; transition: opacity 200ms ease; }
.ui-srlc__arc[data-who="writer"], .ui-srlc__dot[data-who="writer"], [data-who="writer"] > .ui-srlc__spark, [data-who="writer"] > .ui-srlc__comet { stroke: var(--ui-srlc-writer); --ui-srlc-glow: var(--ui-srlc-writer); }
.ui-srlc__arc[data-who="critic"], .ui-srlc__dot[data-who="critic"], [data-who="critic"] > .ui-srlc__spark, [data-who="critic"] > .ui-srlc__comet { stroke: var(--ui-srlc-critic); --ui-srlc-glow: var(--ui-srlc-critic); }
.ui-srlc__arc[data-new] { stroke-dasharray: 1 1; animation: ui-srlc-draw ${u}ms cubic-bezier(0.45, 0, 0.25, 1) both; }
.ui-srlc__dot { fill: var(--oz-surface, var(--ui-srlc-card)); stroke-width: 2; transition: opacity 200ms ease; }
.ui-srlc__dot[data-who="writer"] { fill: var(--ui-srlc-writer); stroke: var(--oz-surface, var(--ui-srlc-card)); }
.ui-srlc__dot[data-who="critic"] { fill: var(--ui-srlc-critic); stroke: var(--oz-surface, var(--ui-srlc-card)); }
.ui-srlc__dot[data-new] { transform-box: fill-box; transform-origin: center; animation: ui-srlc-pop 220ms var(--ui-srlc-ease) ${Math.round(u * .85)}ms both; }
/* Pointing at a round: its turn stays, the others step back */
.ui-srlc svg[data-hot] :is(.ui-srlc__arc, .ui-srlc__dot):not([data-hot]) { opacity: 0.25; }

.ui-srlc__spark, .ui-srlc__comet { filter: blur(0.4px) drop-shadow(0 0 2.5px var(--ui-srlc-glow)); }
.ui-srlc__spark > path, .ui-srlc__comet > path { fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-dashoffset: var(--b); }
.ui-srlc__spark > path { animation: ui-srlc-spark ${Math.round(u * 1.35)}ms cubic-bezier(0.45, 0, 0.25, 1) both; }
.ui-srlc__comet > path { animation: ui-srlc-spark 1500ms cubic-bezier(0.45, 0, 0.55, 1) infinite; }

.ui-srlc__exit { fill: none; stroke: var(--ui-srlc-green-line); stroke-width: 2; stroke-linecap: round; }
.ui-srlc__exit[data-new] { stroke-dasharray: 1 1; animation: ui-srlc-draw 420ms cubic-bezier(0.45, 0, 0.25, 1) 120ms both; }
/* The discs: each lit from the top, a bright line on its upper edge, a soft shade on the one behind */
.ui-srlc__ring { filter: drop-shadow(0 -1px 2px var(--ui-srlc-shade)); transition: opacity 400ms ease; }
.ui-srlc__ring > circle:first-child { stroke: var(--ui-srlc-edge); stroke-width: 0.5; }
.ui-srlc__ring[data-skipped] { opacity: 0.55; }
.ui-srlc__shine { fill: none; stroke-width: 1; }
.ui-srlc__fill[data-fill="plain"] > stop:first-child { stop-color: var(--ui-srlc-disc-top); }
.ui-srlc__fill[data-fill="plain"] > stop:last-child { stop-color: var(--ui-srlc-disc); }
.ui-srlc__fill[data-fill="lit"] > stop:first-child { stop-color: var(--ui-srlc-disc-lit); }
.ui-srlc__fill[data-fill="lit"] > stop:last-child { stop-color: var(--ui-srlc-disc); }
.ui-srlc__fill[data-fill="pass"] > stop:first-child { stop-color: var(--ui-srlc-disc-pass); }
.ui-srlc__fill[data-fill="pass"] > stop:last-child { stop-color: var(--ui-srlc-disc-pass-end); }
.ui-srlc__fill[data-fill="edge"] > stop:first-child { stop-color: var(--ui-srlc-shine); }
.ui-srlc__fill[data-fill="edge"] > stop:last-child { stop-color: var(--ui-srlc-shine); stop-opacity: 0; }

.ui-srlc__score { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; pointer-events: none; }
.ui-srlc__score b { color: var(--ui-srlc-strong); font-size: 22px; font-weight: 500; line-height: 24px; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.ui-srlc__score small { color: var(--ui-srlc-muted); font-size: 9.5px; line-height: 13px; letter-spacing: 0.01em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-srlc[data-state="passed"] .ui-srlc__score :is(b, small) { color: var(--ui-srlc-green); }
.ui-srlc[data-state="stopped"] .ui-srlc__score small { color: var(--ui-srlc-red); }

/* ----- The rounds: on a light gray layer of their own, the one running now raised on white ----- */
.ui-srlc__panel { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 2px; min-width: 0; padding: 4px; border-radius: 12px; background: var(--ui-srlc-layer); }
.ui-srlc__legend { display: flex; flex-wrap: wrap; gap: 4px 14px; min-width: 0; margin: 0; padding: 2px 8px 0; font-size: 12px; }
.ui-srlc__legend > span { display: inline-flex; align-items: center; gap: 5px; min-width: 0; max-width: 100%; }
.ui-srlc__name { overflow: hidden; color: var(--ui-srlc-ink); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-srlc__rounds { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1px; margin: 0; padding: 0; list-style: none; }
.ui-srlc__round { display: flex; align-items: center; gap: 8px; height: 30px; padding: 0 9px; border-radius: 8px; transition: background-color 200ms ease, box-shadow 200ms ease; animation: ui-srlc-in 300ms var(--ui-srlc-ease) both; }
.ui-srlc__round[data-current] { background: var(--oz-surface, var(--ui-srlc-card)); box-shadow: var(--ui-srlc-shadow); }
.ui-srlc__round:not([data-empty]):not([data-current]):hover { background: var(--ui-srlc-hover); }
.ui-srlc__round[data-empty] { animation: none; }
/* Rounds still to come: a loading bar where their words will be, a sheen sweeping over it – the same as Skeleton's */
.ui-srlc__bar { position: relative; display: block; height: 7px; margin-left: 24px; overflow: hidden; border-radius: 4px; background: var(--ui-srlc-track); }
.ui-srlc__bar::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, var(--ui-srlc-sheen), transparent); translate: -100% 0; animation: ui-srlc-sweep 1.6s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
.ui-srlc__round[data-empty="skipped"] .ui-srlc__bar { opacity: 0.45; }
.ui-srlc__round[data-empty="skipped"] .ui-srlc__bar::after { display: none; }

.ui-srlc__ring-icon { flex: none; width: 15px; height: 15px; overflow: visible; }
.ui-srlc__ring-track { fill: none; stroke: var(--ui-srlc-track); stroke-width: 2; }
.ui-srlc__ring-arc { fill: none; stroke: var(--ui-srlc-critic); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 100 100; stroke-dashoffset: var(--ui-srlc-fill-to); transform: rotate(-90deg); transform-origin: 8px 8px; animation: ui-srlc-fill 700ms var(--ui-srlc-ease) both; }
.ui-srlc__ring-icon[data-who="writer"] .ui-srlc__ring-arc { stroke: var(--ui-srlc-writer); }
.ui-srlc__ring-icon[data-good] .ui-srlc__ring-arc { stroke: var(--ui-srlc-green-line); }
.ui-srlc__ring-icon[data-busy] .ui-srlc__ring-arc { animation: ui-srlc-turn 900ms linear infinite; }
.ui-srlc__text { flex: 1 1 0; min-width: 0; overflow: hidden; color: var(--ui-srlc-ink); white-space: nowrap; text-overflow: ellipsis; }
.ui-srlc__round[data-phase="done"] .ui-srlc__text { animation: ui-srlc-in 300ms var(--ui-srlc-ease) both; }
.ui-srlc__text[data-live] {
  background: linear-gradient(90deg, var(--ui-srlc-muted) 0 40%, var(--ui-srlc-faint) 50%, var(--ui-srlc-muted) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-srlc-shine 1100ms linear infinite;
}

.ui-srlc__points { display: flex; flex: none; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; animation: ui-srlc-in 300ms var(--ui-srlc-ease) both; }
.ui-srlc__points b { min-width: 18px; color: var(--ui-srlc-ink); font-weight: 500; text-align: right; }
.ui-srlc__round[data-good] .ui-srlc__points b { color: var(--ui-srlc-green); }
.ui-srlc__points small { color: var(--ui-srlc-green); font-size: 11.5px; }
.ui-srlc__points small[data-down] { color: var(--ui-srlc-red); }

.ui-srlc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-srlc__mark > i { border-radius: 0.5px; opacity: 0; }
[data-who="writer"] > .ui-srlc__mark > i { background: var(--ui-srlc-writer); }
[data-who="critic"] > .ui-srlc__mark > i { background: var(--ui-srlc-critic); }
.ui-srlc__mark > i[data-on] { opacity: 1; }
.ui-srlc__mark[data-busy] > i[data-on] { animation: ui-srlc-twinkle 1200ms ease-in-out infinite; }

/* Narrow: the spiral on top, the rounds under it */
@container ui-srlc (max-width: 500px) {
  .ui-srlc__body { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .ui-srlc__spiral { justify-self: center; }
  .ui-srlc__task { display: none; }
}

@keyframes ui-srlc-in { from { opacity: 0; filter: blur(4px); transform: translateY(3px); } }
@keyframes ui-srlc-pop { from { opacity: 0; transform: scale(0.3); } }
@keyframes ui-srlc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-srlc-spark { from { stroke-dashoffset: var(--a); } to { stroke-dashoffset: var(--b); } }
@keyframes ui-srlc-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-srlc-fill { from { stroke-dashoffset: 100; } }
@keyframes ui-srlc-turn { from { transform: rotate(-90deg); } to { transform: rotate(270deg); } }
@keyframes ui-srlc-sweep { 60%, 100% { translate: 100% 0; } }
@keyframes ui-srlc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

@media (prefers-reduced-motion: reduce) {
  .ui-srlc *, .ui-srlc *::before, .ui-srlc *::after { animation: none !important; transition: none !important; }
  .ui-srlc__spark, .ui-srlc__comet { display: none; }
  .ui-srlc__status[data-live], .ui-srlc__text[data-live] { background: none; color: var(--ui-srlc-muted); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-srlc {
  --ui-srlc-card: #1c1c1f;
  --ui-srlc-strong: var(--oz-ink, #ffffff);
  --ui-srlc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-srlc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-srlc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-srlc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-srlc-sheet: var(--oz-subtle, rgba(255, 255, 255, 0.05));
  --ui-srlc-track: rgba(255, 255, 255, 0.09);
  --ui-srlc-layer: rgba(255, 255, 255, 0.04);
  --ui-srlc-sheen: rgba(255, 255, 255, 0.06);
  --ui-srlc-hover: rgba(255, 255, 255, 0.04);
  --ui-srlc-disc: var(--oz-surface, #1c1c1f);
  --ui-srlc-disc-top: color-mix(in srgb, #fff 7%, var(--ui-srlc-disc));
  --ui-srlc-disc-lit: color-mix(in srgb, color-mix(in srgb, var(--ui-srlc-writer), var(--ui-srlc-critic)) 22%, var(--ui-srlc-disc));
  --ui-srlc-disc-pass: color-mix(in srgb, #4ade80 24%, var(--ui-srlc-disc));
  --ui-srlc-disc-pass-end: color-mix(in srgb, #4ade80 8%, var(--ui-srlc-disc));
  --ui-srlc-edge: rgba(255, 255, 255, 0.06);
  --ui-srlc-shine: rgba(255, 255, 255, 0.14);
  --ui-srlc-shade: rgba(0, 0, 0, 0.3);
  --ui-srlc-writer: var(--ui-srlc-w, rgba(77, 141, 255, 0.85));
  --ui-srlc-critic: var(--ui-srlc-c, #a78bfa);
  --ui-srlc-green: #4ade80;
  --ui-srlc-green-line: #4ade80;
  --ui-srlc-green-bg: color-mix(in srgb, #4ade80 13%, transparent);
  --ui-srlc-red: var(--oz-danger, #ff8a7a);
  --ui-srlc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-srlc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;
export { b as render };
