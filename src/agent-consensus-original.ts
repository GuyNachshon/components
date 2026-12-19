// @ts-nocheck
// Recovered from 6a59a38b19_demo.clean-C177Gc_y.js; public types in AgentConsensus.tsx.
"use client";
import * as n from 'react';
import * as r from 'react/jsx-runtime';
const i = [0, 120, 240, 120, 240, 360, 240, 360, 480];
const a = e => { let t = 0; for (let n of e)
    t = t * 31 + n.charCodeAt(0) >>> 0; for (let e = 0; e < 64; e++) {
    let n = t >> e % 26 & 63, r = [0, 1, 2].flatMap(e => { let t = n >> e * 2 & 1; return [t, n >> e * 2 + 1 & 1, t]; });
    if (r.filter(Boolean).length >= 5)
        return r;
    t = t * 1103515245 + 12345 >>> 0;
} return [1, 0, 1, 0, 1, 0, 1, 0, 1]; };
function o({ id: e, busy: t }) { return (0, r.jsx)(`span`, { className: `ui-cnsc__mark`, "data-busy": t || void 0, "aria-hidden": `true`, children: a(e).map((e, t) => (0, r.jsx)(`i`, { "data-on": e ? `` : void 0, style: { animationDelay: `${i[t]}ms` } }, t)) }); }
const s = [`rgba(0, 96, 226, 0.78)`, `#8b5cf6`, `#e5488e`, `#f08c2e`, `#14a39a`, `#64748b`];
const c = 36;
const l = 6;
const u = 58;
const d = 10;
const ee = 5;
const f = .4;
const p = 10;
const m = 620;
const h = 420;
const g = 240;
const _ = typeof window > `u` ? n.useEffect : n.useLayoutEffect;
const v = e => e && (typeof window > `u` || window.CSS?.supports(`color`, e)) ? e : void 0;
function te({ d: e }) { let t = f / p; return (0, r.jsx)(`g`, { className: `ui-cnsc__spark`, children: Array.from({ length: p }, (n, i) => (0, r.jsx)(`path`, { d: e, pathLength: 1, style: { strokeDasharray: `${t} 3`, strokeOpacity: 1 - i / p, "--a": `${t * (i + 1)}`, "--b": `${t * (i + 1) - 1 - f}` } }, i)) }); }
function y({ show: e = !0, className: t, children: i }) { let a = (0, n.useRef)(null), o = (0, n.useRef)(null), s = (0, n.useRef)(i); return e && (s.current = i), _(() => { let t = a.current, n = o.current; if (!t || !n)
    return; let r = () => { t.style.width = e ? `${Math.ceil(n.getBoundingClientRect().width / b(n))}px` : `0px`; }; r(); let i = new ResizeObserver(r); return i.observe(n), () => i.disconnect(); }, [e]), (0, r.jsx)(`span`, { ref: a, className: [`ui-cnsc__grow`, t].filter(Boolean).join(` `), "data-hide": !e || void 0, "aria-hidden": !e || void 0, children: (0, r.jsx)(`span`, { ref: o, children: s.current }) }); }
const b = e => e.currentCSSZoom || 1;
function ne() { let e = (0, n.useRef)(null), t = (0, n.useRef)(null); return _(() => { let n = e.current, r = t.current; if (!n || !r)
    return; let i = () => { n.style.height = `${Math.ceil(r.getBoundingClientRect().height / b(r))}px`; }; i(); let a = new ResizeObserver(i); return a.observe(r), () => a.disconnect(); }, []), [e, t]; }
function x({ agents: e, options: t, votes: i, quorum: a = .5, round: f, title: p = `Consensus`, question: m, className: h, style, empty = `Nothing to vote on yet` }) { let x = e.filter((t, n) => e.findIndex(e => e.id === t.id) === n), S = t.filter((e, n) => t.findIndex(t => t.id === e.id) === n), C = new Map; for (let e of i)
    x.some(t => t.id === e.agent) && (e.option === void 0 || t.some(t => t.id === e.option)) && C.set(e.agent, e); let w = e => { let t = C.get(e)?.option; return t && S.some(e => e.id === t) ? t : void 0; }, T = new Map(S.map(e => [e.id, x.filter(t => w(t.id) === e.id).length])), E = x.filter(e => w(e.id)).length, D = Number.isFinite(a) ? Math.max(0, Math.min(1, a)) : .5, O = S.reduce((e, t) => !e || T.get(t.id) > T.get(e.id) ? t : e, void 0), k = O ? T.get(O.id) : 0, A = S.filter(e => T.get(e.id) === k).length > 1, j = x.length > 0 && E === x.length, M = x.length > 0 && k > 0 && !A && k > D * x.length ? O : void 0, N = j && !M, P = M ? x.filter(e => w(e.id) && w(e.id) !== M.id) : [], F = x.length * c + Math.max(0, x.length - 1) * l, I = S.length * u + Math.max(0, S.length - 1) * d, L = Math.max(F, I, c), ie = e => (L - F) / 2 + e * 42 + c / 2, ae = e => (L - I) / 2 + e * 68 + u / 2, R = (0, n.useRef)(null), [z, oe] = (0, n.useState)(160); _(() => { let e = R.current; if (!e)
    return; let t = () => oe(Math.max(24, Math.round(e.getBoundingClientRect().width / b(e)))); t(); let n = new ResizeObserver(t); return n.observe(e), () => n.disconnect(); }, []); let B = (0, n.useRef)(new Map), V = (0, n.useRef)(new Map), H = (0, n.useRef)(!1); (0, n.useEffect)(() => { H.current = !0; }, []); let [, U] = (0, n.useState)(0), W = typeof performance > `u` ? 0 : performance.now(), G = (e, t) => { let n = S.findIndex(e => e.id === t), r = x.filter(e => w(e.id) === t), i = Math.max(0, r.findIndex(t => t.id === x[e].id)), a = ie(e), o = ae(n) + (i - (Math.max(1, r.length) - 1) / 2) * ee, s = (z / 2).toFixed(1); return `M0 ${a.toFixed(1)}C${s} ${a.toFixed(1)} ${s} ${o.toFixed(1)} ${z} ${o.toFixed(1)}`; }, K = x.flatMap((e, t) => { let n = w(e.id), r = B.current.get(e.id); if (r && r.o !== n && S.some(e => e.id === r.o) && V.current.set(`${e.id}>${r.o}`, { a: e, i: t, o: r.o, at: W }), !n)
    return r && B.current.delete(e.id), []; r?.o !== n && B.current.set(e.id, { o: n, at: H.current ? W : -1e9 }); let i = B.current.get(e.id).at; return V.current.delete(`${e.id}>${n}`), [{ a: e, i: t, o: n, d: G(t, n), fresh: W - i < 1020, key: `${e.id}>${n}`, off: !!M && n !== M.id }]; }), q = [...V.current.entries()].filter(([, e]) => W - e.at < 520 && x.some(agent => agent.id === e.a.id) && S.some(option => option.id === e.o)).map(([key, value]) => [key, { ...value, i: x.findIndex(agent => agent.id === value.a.id) }]); for (let [e, t] of V.current)
    W - t.at >= 520 && V.current.delete(e); (0, n.useEffect)(() => { if (!K.some(e => e.fresh) && !q.length)
    return; let e = setTimeout(() => U(e => e + 1), 1070); return () => clearTimeout(e); }); let J = (e, t) => v(e.color) ?? s[t % s.length], Y = P.flatMap(e => { let t = C.get(e.id)?.reason; return t ? [{ a: e, i: x.indexOf(e), reason: t }] : []; }), X = (0, n.useRef)(Y), Z = (0, n.useRef)(null); Y.length ? (X.current = Y, Z.current = null) : X.current.length && Z.current === null && (Z.current = H.current ? W : -1e9), Z.current !== null && W - Z.current >= g && (X.current = [], Z.current = null); let Q = Y.length ? Y : X.current, $ = !Y.length && Q.length > 0; (0, n.useEffect)(() => { if (!$)
    return; let e = setTimeout(() => U(e => e + 1), 260); return () => clearTimeout(e); }); let [se, ce] = ne(), le = x.length ? M ? `${k} of ${x.length} agree` : N ? `No consensus` : `${f ? `Round ${f} · ` : ``}${E} of ${x.length} answered` : `No agents`; return (0, r.jsxs)(`section`, { className: [`ui-cnsc`, h].filter(Boolean).join(` `), style, "data-state": M ? `agreed` : N ? `stuck` : `open`, "aria-label": p, children: [(0, r.jsx)(`style`, { href: `ui-agent-consensus-clean`, precedence: `default`, children: re }), (0, r.jsxs)(`header`, { className: `ui-cnsc__head`, children: [(0, r.jsx)(`span`, { className: `ui-cnsc__title`, dir: `auto`, title: p, children: p }), m ? (0, r.jsx)(`span`, { className: `ui-cnsc__question`, dir: `auto`, title: m, children: m }) : null, (0, r.jsxs)(`span`, { className: `ui-cnsc__status`, role: `status`, dir: `ltr`, children: [(0, r.jsx)(`span`, { className: `ui-cnsc__sr`, children: le }), (0, r.jsxs)(y, { children: [!M && !N && x.length ? (0, r.jsxs)(`span`, { className: `ui-cnsc__progress`, "aria-hidden": `true`, children: [(0, r.jsxs)(`svg`, { viewBox: `0 0 12 12`, width: `12`, height: `12`, children: [(0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `5.25` }), (0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `1.75`, pathLength: 100, style: { strokeDasharray: `${E / x.length * 100} 100` } })] }), f ? `Round ${f} · ` : ``, E, `/`, x.length, ` answered`] }) : null, M ? (0, r.jsxs)(`span`, { className: `ui-cnsc__verdict`, "data-tone": `good`, "aria-hidden": `true`, children: [(0, r.jsx)(`svg`, { viewBox: `0 0 12 12`, width: `12`, height: `12`, children: (0, r.jsx)(`path`, { d: `M2.5 6.3 4.9 8.6 9.5 3.6` }) }), k, `/`, x.length, ` agree`] }) : N ? (0, r.jsx)(`span`, { className: `ui-cnsc__verdict`, "data-tone": `warn`, "aria-hidden": `true`, children: `No consensus` }) : x.length ? null : (0, r.jsx)(`span`, { "aria-hidden": `true`, children: `No agents` })] })] })] }), (0, r.jsx)(`div`, { className: `ui-cnsc__body`, ref: se, children: (0, r.jsxs)(`div`, { className: `ui-cnsc__fit`, ref: ce, children: [!x.length && !S.length ? (0, r.jsx)(`p`, { className: `ui-cnsc__empty`, children: empty }) : null, (0, r.jsxs)(`div`, { hidden: !x.length && !S.length, className: `ui-cnsc__stage`, style: { "--ui-cnsc-h": `${L}px` }, children: [(0, r.jsx)(`ul`, { className: `ui-cnsc__agents`, "aria-label": `Agents`, style: { "--ui-cnsc-top": `${(L - F) / 2}px` }, children: x.map((e, t) => { let n = w(e.id), i = S.find(e => e.id === n)?.label, a = !!M && !!n && n !== M.id; return (0, r.jsxs)(`li`, { className: `ui-cnsc__agent`, "data-thinking": !n || void 0, "data-off": a || void 0, style: { "--ui-cnsc-agent": v(e.color) ?? s[t % s.length] }, children: [(0, r.jsx)(o, { id: e.id, busy: !n }), (0, r.jsx)(`span`, { className: `ui-cnsc__name`, dir: `auto`, title: e.name, children: e.name || `Agent` }), (0, r.jsx)(`span`, { className: `ui-cnsc__pick`, dir: `auto`, title: i, children: i ?? `Thinking` }, i ?? ``), (0, r.jsx)(`span`, { className: `ui-cnsc__sr`, children: i ? `: ${i}` : `: thinking` }), (0, r.jsx)(`span`, { className: `ui-cnsc__port`, "aria-hidden": `true` })] }, e.id); }) }), (0, r.jsxs)(`svg`, { ref: R, className: `ui-cnsc__lines`, viewBox: `0 0 ${z} ${L}`, "aria-hidden": `true`, children: [q.map(([e, t]) => (0, r.jsx)(`path`, { className: `ui-cnsc__line`, "data-gone": ``, d: G(t.i, t.o), pathLength: 1, style: { stroke: J(t.a, t.i) } }, `gone:${e}`)), K.map(e => (0, r.jsx)(`path`, { className: `ui-cnsc__line`, "data-new": e.fresh || void 0, "data-off": e.off || void 0, d: e.d, pathLength: 1, style: { stroke: J(e.a, e.i) } }, e.key)), K.map(e => e.fresh ? (0, r.jsx)(`g`, { style: { "--ui-cnsc-glow": J(e.a, e.i), stroke: J(e.a, e.i) }, children: (0, r.jsx)(te, { d: e.d }) }, `spark:${e.key}`) : null)] }), (0, r.jsx)(`ol`, { className: `ui-cnsc__options`, "aria-label": `Answers`, style: { "--ui-cnsc-top": `${(L - I) / 2}px` }, children: S.map(e => { let t = T.get(e.id), n = M?.id === e.id, i = x.map((e, t) => ({ a: e, i: t })).filter(({ a: t }) => w(t.id) === e.id); return (0, r.jsxs)(`li`, { className: `ui-cnsc__option`, "data-won": n || void 0, "data-off": !!M && !n || void 0, children: [(0, r.jsx)(`span`, { className: `ui-cnsc__inlet`, "aria-hidden": `true` }), (0, r.jsx)(`span`, { className: `ui-cnsc__label`, dir: `auto`, title: e.label, children: e.label }), (0, r.jsx)(y, { show: n, className: `ui-cnsc__badge-box`, children: (0, r.jsx)(`span`, { className: `ui-cnsc__badge`, children: `Consensus` }) }), (0, r.jsxs)(`span`, { className: `ui-cnsc__votes`, children: [(0, r.jsxs)(`span`, { className: `ui-cnsc__dots`, "aria-hidden": `true`, children: [i.slice(0, 8).map(({ a: e, i: t }) => (0, r.jsx)(`i`, { "data-new": K.find(t => t.a.id === e.id)?.fresh || void 0, style: { background: v(e.color) ?? s[t % s.length] } }, e.id)), q.filter(([, t]) => t.o === e.id).map(([e, t]) => (0, r.jsx)(`i`, { "data-gone": ``, style: { background: J(t.a, t.i) } }, `gone:${e}`))] }), (0, r.jsxs)(y, { className: `ui-cnsc__count`, children: [t, ` `, t === 1 ? `vote` : `votes`] }), e.detail ? (0, r.jsxs)(`span`, { className: `ui-cnsc__detail`, dir: `auto`, title: e.detail, children: [e.icon ? (0, r.jsx)(`span`, { className: `ui-cnsc__detail-icon`, "aria-hidden": `true`, children: e.icon }) : null, (0, r.jsx)(`span`, { className: `ui-cnsc__detail-text`, children: e.detail })] }) : null] })] }, e.id); }) })] }), Q.length ? (0, r.jsx)(`ul`, { className: `ui-cnsc__dissent`, "aria-label": `Dissent`, "data-gone": $ || void 0, "aria-hidden": $ || void 0, children: Q.map(({ a: e, i: t, reason: n }) => (0, r.jsxs)(`li`, { style: { "--ui-cnsc-agent": v(e.color) ?? s[t % s.length] }, children: [(0, r.jsx)(o, { id: e.id }), (0, r.jsx)(`span`, { className: `ui-cnsc__name`, dir: `auto`, children: e.name || `Agent` }), (0, r.jsxs)(`span`, { className: `ui-cnsc__why`, dir: `auto`, title: n, children: [`disagrees – `, n] })] }, e.id)) }) : null] }) })] }); }
const re = `
.ui-cnsc {
  --ui-cnsc-card: #ffffff;
  --ui-cnsc-strong: var(--oz-ink, #000000);
  --ui-cnsc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-cnsc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-cnsc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-cnsc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-cnsc-layer: #f7f7f8;
  --ui-cnsc-track: rgba(0, 0, 0, 0.07);
  --ui-cnsc-green: #1f8a3b;
  --ui-cnsc-green-bg: color-mix(in srgb, #2fb24c 12%, transparent);
  --ui-cnsc-amber: #b25e09;
  --ui-cnsc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-cnsc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-cnsc-lift: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06), 0 4px 12px -4px rgba(0, 0, 0, 0.08);
  --ui-cnsc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  --ui-cnsc-agents: 168px;
  --ui-cnsc-opts: 216px;
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  border-radius: calc(var(--oz-radius-lg, 10px) + 2px);
  background: var(--oz-surface, var(--ui-cnsc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-cnsc-shadow));
  container: ui-cnsc / inline-size;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-cnsc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-cnsc *, .ui-cnsc *::before, .ui-cnsc *::after { box-sizing: border-box; }
.ui-cnsc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- On top: the title, the question, and where the vote stands ----- */
.ui-cnsc__head { display: flex; align-items: baseline; gap: 8px; min-width: 0; padding: 12px 16px 0; line-height: 24px; }
.ui-cnsc__title { flex: none; max-width: 40%; overflow: hidden; color: var(--ui-cnsc-strong); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-cnsc__question { flex: 1 1 0; min-width: 0; overflow: hidden; color: var(--ui-cnsc-muted); white-space: nowrap; text-overflow: ellipsis; }
.ui-cnsc__grow { display: inline-flex; flex: none; overflow: hidden; transition: width 320ms var(--ui-cnsc-ease), opacity 220ms ease; }
.ui-cnsc__grow > span { display: inline-flex; flex: none; align-items: center; white-space: nowrap; }
.ui-cnsc__grow[data-hide] { opacity: 0; }
.ui-cnsc__status { display: flex; flex: none; align-items: center; gap: 8px; align-self: center; margin-inline-start: auto; color: var(--ui-cnsc-muted); font-size: 12px; line-height: 20px; font-variant-numeric: tabular-nums; white-space: nowrap; }
/* While the agents answer: a small pie like Linear's "In progress", in the text's gray */
.ui-cnsc__progress { display: inline-flex; align-items: center; gap: 6px; }
.ui-cnsc__progress svg { flex: none; fill: none; stroke: currentColor; }
.ui-cnsc__progress circle:first-child { stroke-width: 1.25; }
.ui-cnsc__progress circle:last-child { stroke-width: 3.5; transform: rotate(-90deg); transform-origin: 6px 6px; transition: stroke-dasharray 400ms ease; }
.ui-cnsc__verdict { display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 7px; border-radius: 6px; font-weight: 500; animation: ui-cnsc-fade 400ms ease both; }
.ui-cnsc__verdict[data-tone="good"] { background: var(--ui-cnsc-green-bg); color: var(--ui-cnsc-green); }
.ui-cnsc__verdict[data-tone="warn"] { background: color-mix(in srgb, var(--ui-cnsc-amber) 12%, transparent); color: var(--ui-cnsc-amber); }
.ui-cnsc__verdict svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.ui-cnsc__agent[data-thinking] .ui-cnsc__pick {
  background: linear-gradient(90deg, var(--ui-cnsc-muted) 0 40%, var(--ui-cnsc-faint) 50%, var(--ui-cnsc-muted) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-cnsc-shine 1100ms linear infinite;
}

/* ----- The board: agents left, answers right, the lines between ----- */
.ui-cnsc__body { min-width: 0; overflow: hidden; transition: height 360ms var(--ui-cnsc-ease); }
.ui-cnsc__fit { display: grid; min-width: 0; }
.ui-cnsc__empty { margin: 14px 16px 16px; padding: 18px; border-radius: 10px; background: var(--ui-cnsc-layer); color: var(--ui-cnsc-muted); text-align: center; }
.ui-cnsc__stage[hidden] { display: none; }
.ui-cnsc__stage { position: relative; direction: ltr; height: var(--ui-cnsc-h); margin: 16px 16px 18px; }
.ui-cnsc__agents, .ui-cnsc__options { position: absolute; top: var(--ui-cnsc-top); display: grid; margin: 0; padding: 0; list-style: none; transition: top 360ms var(--ui-cnsc-ease); }
.ui-cnsc__agents { left: 0; width: var(--ui-cnsc-agents); gap: ${l}px; }
.ui-cnsc__options { right: 0; width: var(--ui-cnsc-opts); gap: ${d}px; }
.ui-cnsc__lines { position: absolute; top: 0; left: calc(var(--ui-cnsc-agents) + 3px); width: calc(100% - var(--ui-cnsc-agents) - var(--ui-cnsc-opts) - 6px); height: 100%; overflow: visible; }

/* An agent: its mark and name on a quiet pill, a dot where its line starts */
.ui-cnsc__agent { position: relative; display: flex; align-items: center; gap: 7px; min-width: 0; height: ${c}px; padding: 0 14px 0 10px; border-radius: 10px; background: var(--ui-cnsc-layer); transition: opacity 300ms ease; animation: ui-cnsc-in 300ms var(--ui-cnsc-ease) both; }
.ui-cnsc__agent[data-off] .ui-cnsc__name { color: var(--ui-cnsc-text); }
.ui-cnsc__name { min-width: 0; overflow: hidden; color: var(--ui-cnsc-ink); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-cnsc__pick { display: none; flex: none; max-width: 45%; margin-left: auto; overflow: hidden; color: var(--ui-cnsc-muted); white-space: nowrap; text-overflow: ellipsis; animation: ui-cnsc-fade 300ms ease both; }
.ui-cnsc__agent[data-thinking] .ui-cnsc__name { color: var(--ui-cnsc-muted); }
.ui-cnsc__port { position: absolute; top: 50%; right: -3px; width: 6px; height: 6px; margin-top: -3px; border-radius: 50%; background: var(--ui-cnsc-agent); box-shadow: 0 0 0 1.5px var(--oz-surface, var(--ui-cnsc-card)); transition: transform 300ms var(--ui-cnsc-ease), opacity 300ms ease; }
.ui-cnsc__agent[data-thinking] .ui-cnsc__port { transform: scale(0.5); opacity: 0.35; }

/* The lines: one per agent, in its color – a new one draws in with a spark, a changed one swings over */
.ui-cnsc__line { fill: none; stroke-width: 1.5; stroke-linecap: round; opacity: 0.9; transition: opacity 400ms ease; }
/* Drawing in: the stroke grows from the agent to the answer */
.ui-cnsc__line[data-new] { stroke-dasharray: 1 2; animation: ui-cnsc-draw ${m}ms cubic-bezier(0.65, 0, 0.35, 1) both; }
/* Pulling back: the old line shrinks back into the agent and fades */
.ui-cnsc__line[data-gone] { stroke-dasharray: 1 2; animation: ui-cnsc-back ${h}ms cubic-bezier(0.55, 0, 0.75, 0.2) both; }
.ui-cnsc__line[data-off] { stroke-dasharray: 0.012 0.012; opacity: 0.5; animation: ui-cnsc-dash 400ms ease both; }
.ui-cnsc__spark { filter: blur(0.4px) drop-shadow(0 0 2.5px var(--ui-cnsc-glow)); }
.ui-cnsc__spark > path { fill: none; stroke-width: 2.25; stroke-linecap: round; stroke-dashoffset: var(--b); animation: ui-cnsc-spark 820ms cubic-bezier(0.65, 0, 0.35, 1) both; }

/* An answer: a card with its label and votes; the consensus lifts, the others step back */
.ui-cnsc__option { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-content: center; gap: 2px 0; height: ${u}px; padding: 0 12px 0 14px; border-radius: 12px; background: var(--oz-surface, var(--ui-cnsc-card)); box-shadow: var(--ui-cnsc-shadow); transition: background-color 300ms ease, box-shadow 300ms ease, opacity 300ms ease; }
.ui-cnsc__option[data-won] { background: var(--oz-surface, var(--ui-cnsc-card)); box-shadow: var(--ui-cnsc-lift); }
.ui-cnsc__option[data-off] { opacity: 0.6; }
.ui-cnsc__inlet { position: absolute; top: 50%; left: -3px; width: 6px; height: 6px; margin-top: -3px; border-radius: 50%; background: var(--oz-surface, var(--ui-cnsc-card)); box-shadow: inset 0 0 0 1.25px var(--ui-cnsc-faint); transition: background-color 300ms ease; }
.ui-cnsc__option[data-won] .ui-cnsc__inlet { background: var(--ui-cnsc-green); box-shadow: 0 0 0 1.5px var(--oz-surface, var(--ui-cnsc-card)); animation: ui-cnsc-pop 300ms var(--ui-cnsc-ease) both; }
.ui-cnsc__label { min-width: 0; overflow: hidden; color: var(--ui-cnsc-ink); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-cnsc__badge-box { align-self: center; justify-content: flex-end; }
.ui-cnsc__badge { margin-inline-start: 8px; height: 20px; padding: 0 7px; border-radius: 6px; background: var(--ui-cnsc-green-bg); color: var(--ui-cnsc-green); font-size: 11.5px; font-weight: 500; line-height: 20px; animation: ui-cnsc-in 300ms var(--ui-cnsc-ease) both; }
.ui-cnsc__votes { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; min-width: 0; color: var(--ui-cnsc-muted); font-size: 12px; font-variant-numeric: tabular-nums; }
.ui-cnsc__dots { display: flex; flex: none; align-items: center; height: 12px; }
.ui-cnsc__dots:empty { display: none; }
.ui-cnsc__dots > i { flex: none; width: 3px; height: 11px; border-radius: 1.5px; }
/* A vote lands on its answer just as its line arrives */
.ui-cnsc__dots > i[data-new] { animation: ui-cnsc-land 300ms var(--ui-cnsc-ease) 480ms both; }
/* …and leaves it as its agent's line pulls back, the votes beside it closing up */
.ui-cnsc__dots > i[data-gone] { animation: ui-cnsc-unpop ${h}ms var(--ui-cnsc-ease) both; }
.ui-cnsc__dots > i + i { margin-left: 2px; }
.ui-cnsc__count { flex: none; }
.ui-cnsc__detail { display: inline-flex; align-items: center; gap: 5px; min-width: 0; margin-inline-start: auto; padding-inline-start: 8px; }
.ui-cnsc__detail-icon { display: inline-flex; flex: none; width: 14px; height: 14px; color: var(--ui-cnsc-faint); }
.ui-cnsc__detail-icon > svg { width: 100%; height: 100%; }
.ui-cnsc__detail-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }

/* ----- At the bottom: who still disagrees, and why ----- */
.ui-cnsc__dissent { direction: ltr; display: grid; gap: 6px; margin: -4px 16px 14px; padding: 0; list-style: none; transition: opacity ${g}ms ease; animation: ui-cnsc-in 300ms var(--ui-cnsc-ease) both; }
.ui-cnsc__dissent[data-gone] { opacity: 0; }
/* Each one tinted in its agent's color, like its mark */
.ui-cnsc__dissent > li { display: flex; align-items: center; gap: 7px; min-width: 0; padding: 8px 10px; border-radius: 10px; background: color-mix(in srgb, var(--ui-cnsc-agent) 9%, transparent); }
.ui-cnsc__dissent .ui-cnsc__name { flex: none; max-width: 40%; }
/* …and its words too */
.ui-cnsc__dissent > li, .ui-cnsc__dissent .ui-cnsc__name { color: var(--ui-cnsc-agent); }
.ui-cnsc__why { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }

.ui-cnsc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-cnsc__mark > i { border-radius: 0.5px; background: var(--ui-cnsc-agent); opacity: 0; }
.ui-cnsc__mark > i[data-on] { opacity: 1; }
.ui-cnsc__mark[data-busy] > i[data-on] { animation: ui-cnsc-twinkle 1200ms ease-in-out infinite; }

/* Narrow: no lines – each agent says its pick, the answers go under them */
@container ui-cnsc (max-width: 540px) {
  .ui-cnsc__stage { height: auto; display: grid; gap: 14px; }
  .ui-cnsc__agents, .ui-cnsc__options { position: static; width: auto; }
  .ui-cnsc__lines, .ui-cnsc__port, .ui-cnsc__inlet { display: none; }
  .ui-cnsc__pick { display: block; }
  .ui-cnsc__question { display: none; }
}

@keyframes ui-cnsc-in { from { opacity: 0; filter: blur(4px); transform: translateY(3px); } }
@keyframes ui-cnsc-fade { from { opacity: 0; } }
@keyframes ui-cnsc-pop { from { opacity: 0; transform: scale(0.3); } }
@keyframes ui-cnsc-land { from { width: 0; opacity: 0; transform: scale(0.3); } }
@keyframes ui-cnsc-unpop { to { width: 0; opacity: 0; transform: scale(0.3); } }
@keyframes ui-cnsc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-cnsc-back { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 1; opacity: 0; } }
@keyframes ui-cnsc-dash { from { opacity: 0.9; } }
@keyframes ui-cnsc-spark { from { stroke-dashoffset: var(--a); } to { stroke-dashoffset: var(--b); } }
@keyframes ui-cnsc-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-cnsc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

@media (prefers-reduced-motion: reduce) {
  .ui-cnsc *, .ui-cnsc *::before, .ui-cnsc *::after { animation: none !important; transition: none !important; }
  .ui-cnsc__spark { display: none; }
  .ui-cnsc__agent[data-thinking] .ui-cnsc__pick { background: none; color: var(--ui-cnsc-muted); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cnsc {
  --ui-cnsc-card: #1c1c1f;
  --ui-cnsc-strong: var(--oz-ink, #ffffff);
  --ui-cnsc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-cnsc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-cnsc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-cnsc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-cnsc-layer: rgba(255, 255, 255, 0.05);
  --ui-cnsc-track: rgba(255, 255, 255, 0.09);
  --ui-cnsc-green: #4ade80;
  --ui-cnsc-green-bg: color-mix(in srgb, #4ade80 14%, transparent);
  --ui-cnsc-amber: #fbbf24;
  --ui-cnsc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-cnsc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-cnsc-lift: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px -4px rgba(0, 0, 0, 0.5);
}
`;
export { x as render };
