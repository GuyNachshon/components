// @ts-nocheck
// Generated from the supplied bundle; public props are typed in AgentActivityLog.tsx.
"use client";
import * as n from 'react';
import * as r from 'react/jsx-runtime';
const i = { read: `Read`, edit: `Edit`, tool: `Tool`, message: `Message`, test: `Tests`, ask: `Question`, done: `Done`, error: `Failed` };
const a = 5;
const o = 14;
const s = e => e && (typeof window > `u` || window.CSS?.supports(`color`, e)) ? e : void 0;
const c = 14;
const l = 12;
const u = 18;
const d = 9;
const f = new Intl.DateTimeFormat(`en-US`, { hour: `numeric`, minute: `2-digit` });
const p = e => f.format(e);
const m = e => { if (e == null)
    return; let t = e instanceof Date ? e : new Date(e); return Number.isFinite(t.getTime()) ? t : void 0; };
function h(e) { let t = e.map((e, t) => ({ e, i: t, lane: 0, joins: [] })), n = new Map; e.forEach((e, t) => { if (!e.thread)
    return; let r = n.get(e.thread); r ? r.push(t) : n.set(e.thread, [t]); }); let r = t => { for (let n = t - 1; n >= 0; n--)
    if (!e[n].thread)
        return n; }, i = (t, n) => { for (let r = n + 1; r < e.length; r++)
    if (!e[r].thread && e[r].merges?.includes(t))
        return r; }, a; e.forEach((e, n) => { e.thread || (t[n].from = a, a = n); }); let o = []; return [...n].forEach(([e, n]) => { let a = n[0], s = n[n.length - 1], c = r(a), l = i(e, s), u = c ?? a, d = l ?? 1 / 0, f = 1; for (; o.some(e => e.lane === f && e.from < d && u < e.to);)
    f++; o.push({ lane: f, from: u, to: d }), n.forEach((e, r) => { t[e].lane = f, t[e].from = r === 0 ? c : n[r - 1]; }), l !== void 0 && t[l].joins.push(s); }), t; }
const g = 9;
const _ = 400;
function v(e, t, n, r, i) { if (e === n)
    return `M${e} ${t}V${r}`; if (i) {
    let i = Math.max(t, r - d), a = Math.max(t, i - u);
    return `M${e} ${t}V${a}C${e} ${a + u * .5} ${n} ${i - u * .55} ${n} ${i}V${r}`;
} let a = Math.min(r, t + d), o = Math.min(r, a + u); return `M${e} ${t}V${a}C${e} ${a + u * .55} ${n} ${o - u * .5} ${n} ${o}V${r}`; }
const y = [0, 120, 240, 120, 240, 360, 240, 360, 480];
const b = e => { let t = 0; for (let n of e)
    t = t * 31 + n.charCodeAt(0) >>> 0; for (let e = 0; e < 64; e++) {
    let n = t >> e % 26 & 63, r = [0, 1, 2].flatMap(e => { let t = n >> e * 2 & 1; return [t, n >> e * 2 + 1 & 1, t]; });
    if (r.filter(Boolean).length >= 5)
        return r;
    t = t * 1103515245 + 12345 >>> 0;
} return [1, 0, 1, 0, 1, 0, 1, 0, 1]; };
function x({ id: e, color: t, busy: n, full: i }) { let a = i ? [1, 1, 1, 1, 1, 1, 1, 1, 1] : b(e); return (0, r.jsx)(`span`, { className: `ui-aalc__mark`, "data-busy": n || void 0, "data-full": i || void 0, style: t ? { "--ui-aalc-agent": t } : void 0, "aria-hidden": `true`, children: a.map((e, t) => (0, r.jsx)(`i`, { "data-on": e ? `` : void 0, style: { animationDelay: `${y[t]}ms` } }, t)) }); }
function S({ text: e }) { let t = e.split(/(@[\p{L}\p{N}_.-]+)/u); return (0, r.jsx)(r.Fragment, { children: t.map((e, t) => e.startsWith(`@`) && e.length > 1 ? (0, r.jsx)(`span`, { className: `ui-aalc__at`, children: e }, t) : (0, r.jsx)(n.Fragment, { children: e }, t)) }); }
const C = 360;
const w = .5;
const T = 10;
function E({ d: e }) { let t = w / T; return (0, r.jsx)(`g`, { className: `ui-aalc__spark`, children: Array.from({ length: T }, (n, i) => (0, r.jsx)(`path`, { d: e, pathLength: 1, style: { strokeDasharray: `${t} 3`, strokeOpacity: 1 - i / T, "--a": `${t * (i + 1)}`, "--b": `${t * (i + 1) - 1 - w}` } }, i)) }); }
function D({ entries: e, agents: t = [], onAnswer: u, title: d = `Activity`, task: f, formatTime: y = p, empty: b = `Nothing happened yet`, className: C, style }) { let w = (0, n.useRef)(null), T = (0, n.useRef)(null), D = (0, n.useRef)(!0), [k, A] = (0, n.useState)([]), [j, M] = (0, n.useState)(o), N = e => a + e * j, P = (0, n.useRef)(new Set), F = (0, n.useRef)(new Set), I = (0, n.useRef)(!1), L = e.length, R = h(e), z = Math.max(1, ...R.map(e => e.lane + 1)), B = e.some(e => e.status === `running`); (0, n.useLayoutEffect)(() => { let e = T.current; if (!e)
    return; let t = () => { let t = [...e.querySelectorAll(`.ui-aalc__entry`)].map(e => e.offsetTop + l); A(e => e.length === t.length && e.every((e, n) => e === t[n]) ? e : t), M(e.clientWidth < _ ? g : o); }; t(); let n = new ResizeObserver(t); return n.observe(e), () => n.disconnect(); }), (0, n.useLayoutEffect)(() => { let e = w.current; if (!e || !D.current)
    return; let t = typeof window < `u` && window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches; e.scrollTo({ top: e.scrollHeight, behavior: t ? `auto` : `smooth` }); }, [L]), (0, n.useEffect)(() => { let e = w.current; if (!e)
    return; let t = () => D.current = e.scrollHeight - e.scrollTop - e.clientHeight < 40; return e.addEventListener(`scroll`, t, { passive: !0 }), () => e.removeEventListener(`scroll`, t); }, [L > 0]); let V = new Map(t.map(e => [e.id, e])), H = t.filter(e => !e.person).length <= 1, U = [], W = (e, t) => { P.current.has(e) || (P.current.add(e), I.current && F.current.add(e)), U.push({ key: e, d: t, fresh: F.current.has(e) }); }; R.forEach(e => { if (k[e.i] !== void 0) {
    if (e.from !== void 0 && k[e.from] !== void 0) {
        let t = R[e.from];
        W(`${t.e.id}>${e.e.id}`, v(N(t.lane), k[t.i], N(e.lane), k[e.i], !1));
    }
    e.joins.forEach(t => { let n = R[t]; k[n.i] !== void 0 && W(`${n.e.id}>>${e.e.id}`, v(N(n.lane), k[n.i], N(e.lane), k[e.i], !0)); });
} }); let G = new Set(R.filter(e => k[e.i] !== void 0 && e.from !== void 0 && F.current.has(`${R[e.from].e.id}>${e.e.id}`)).map(e => e.e.id)); return k.length > 0 && (I.current = !0), (0, r.jsxs)(`div`, { className: [`ui-aalc`, C].filter(Boolean).join(` `), style, children: [(0, r.jsx)(`style`, { href: `ui-agent-activity-log-clean`, precedence: `default`, children: O }), (0, r.jsxs)(`div`, { className: `ui-aalc__head`, children: [(0, r.jsx)(`span`, { className: `ui-aalc__title`, children: d }), f && (0, r.jsx)(`span`, { className: `ui-aalc__task`, children: f }), (0, r.jsx)(`span`, { className: `ui-aalc__sum`, "aria-live": `polite`, children: B ? (0, r.jsx)(`span`, { className: `ui-aalc__live`, children: `Working` }) : `${L} ${L === 1 ? `event` : `events`}` })] }), L === 0 ? (0, r.jsx)(`p`, { className: `ui-aalc__empty`, children: b }) : (0, r.jsx)(`div`, { ref: w, className: `ui-aalc__scroll`, tabIndex: 0, role: `region`, "aria-label": `${d}${f ? ` – ${f}` : ``}`, children: (0, r.jsxs)(`div`, { ref: T, className: `ui-aalc__list`, style: { "--ui-aalc-gutter": `${N(z - 1) + a + c}px` }, children: [(0, r.jsxs)(`svg`, { className: `ui-aalc__rail`, width: N(z - 1) + a + 2, height: `100%`, "aria-hidden": `true`, children: [U.map(e => (0, r.jsx)(`path`, { className: `ui-aalc__wire`, "data-new": e.fresh || void 0, d: e.d, pathLength: 1 }, e.key)), U.map(e => e.fresh ? (0, r.jsx)(E, { d: e.d }, `${e.key}-spark`) : null), R.map(e => { if (k[e.i] === void 0)
                                return null; let t = e.e.status === `running`, n = e.e.status === `failed` || e.e.kind === `error`, i = t || !B && e.i === L - 1; return (0, r.jsxs)(`g`, { className: `ui-aalc__dot`, "data-new": G.has(e.e.id) || void 0, "data-head": i || void 0, "data-failed": n || void 0, children: [t && (0, r.jsx)(`circle`, { className: `ui-aalc__pulse`, cx: N(e.lane), cy: k[e.i], r: 4 }), (0, r.jsx)(`circle`, { cx: N(e.lane), cy: k[e.i], r: 4 })] }, `${e.e.id}-dot`); })] }), R.map((e, t) => { let a = e.e, o = t > 0 ? R[t - 1].e.group : void 0, c = a.group && a.group !== o ? a.group : void 0, l = a.agent === void 0 ? void 0 : V.get(a.agent) ?? { id: a.agent, name: a.agent || `Agent` }, d = l && !l.person && !H ? s(l.color) : void 0, f = m(a.at), p = a.status === `running`, h = a.status === `failed` || a.kind === `error`, g = a.kind === `ask` && !a.answer && !p, _ = a.chip?.href ? `a` : `span`; return (0, r.jsxs)(n.Fragment, { children: [c && (0, r.jsx)(`h3`, { className: `ui-aalc__group`, dir: `auto`, children: c }), (0, r.jsxs)(`div`, { className: `ui-aalc__entry`, "data-status": a.status ?? `done`, children: [(0, r.jsxs)(`div`, { className: `ui-aalc__body`, children: [(0, r.jsxs)(`p`, { className: `ui-aalc__line`, children: [(0, r.jsxs)(`span`, { className: `ui-aalc__sr`, children: [i[a.kind] ?? `Event`, `: `] }), l ? (0, r.jsxs)(`span`, { className: `ui-aalc__who`, children: [(0, r.jsx)(x, { id: l.id, color: d, busy: p, full: l.person }), (0, r.jsx)(`span`, { className: `ui-aalc__name`, dir: `auto`, title: l.name || void 0, children: l.name || `Agent` })] }) : null, ` `, (0, r.jsx)(`span`, { className: `ui-aalc__action`, "data-system": l ? void 0 : ``, dir: `auto`, children: a.action }), ` `, a.chip && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)(_, { className: `ui-aalc__chip`, ...a.chip.href ? { href: a.chip.href, target: `_blank`, rel: `noopener noreferrer` } : {}, children: [a.chip.icon && (0, r.jsx)(`span`, { className: `ui-aalc__chip-icon`, children: a.chip.icon }), (0, r.jsx)(`span`, { className: `ui-aalc__chip-label`, dir: `auto`, title: a.chip.label, children: a.chip.label })] }), ` `] }), a.after && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(`span`, { className: `ui-aalc__after`, dir: `auto`, children: a.after }), ` `] }), a.badge && (0, r.jsx)(`span`, { className: `ui-aalc__badge`, "data-failed": h || void 0, dir: `auto`, title: a.badge, children: a.badge })] }), a.quote !== void 0 && a.quote !== `` && (0, r.jsx)(`blockquote`, { className: `ui-aalc__quote`, dir: `auto`, children: (0, r.jsx)(S, { text: a.quote }) }), a.kind === `ask` && a.answer && (0, r.jsx)(`p`, { className: `ui-aalc__answer`, children: a.answer === `approved` ? `You approved` : `You said not now` }), g && u && (0, r.jsxs)(`div`, { className: `ui-aalc__actions`, children: [(0, r.jsx)(`button`, { type: `button`, className: `ui-aalc__btn`, "data-primary": ``, onClick: () => u(a, `approved`), children: `Approve` }), (0, r.jsx)(`button`, { type: `button`, className: `ui-aalc__btn`, onClick: () => u(a, `denied`), children: `Not now` })] })] }), f && (0, r.jsx)(`time`, { className: `ui-aalc__time`, dateTime: f.toISOString(), children: y(f) })] })] }, a.id); })] }) })] }); }
const O = `
.ui-aalc {
  --ui-aalc-card: #ffffff;
  --ui-aalc-strong: var(--oz-ink, #000000);
  --ui-aalc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-aalc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-aalc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-aalc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-aalc-sheet: var(--oz-subtle, rgba(0, 0, 0, 0.04));
  --ui-aalc-chip: var(--oz-subtle, rgba(0, 0, 0, 0.05));
  --ui-aalc-link: #83c7fe;
  --ui-aalc-dot: #83c7fe;
  --ui-aalc-head: var(--oz-info, #0070d6);
  --ui-aalc-agent: rgba(0, 96, 226, 0.78);
  --ui-aalc-mention: var(--oz-info, #0070d6);
  --ui-aalc-green: #1f8a3b;
  --ui-aalc-green-bg: color-mix(in srgb, #2fb24c 11%, transparent);
  --ui-aalc-red: var(--oz-danger, #c4320a);
  --ui-aalc-red-dot: var(--oz-red, #f04438);
  --ui-aalc-red-bg: color-mix(in srgb, var(--oz-red, #f04438) 9%, transparent);
  --ui-aalc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-aalc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-aalc-max: 440px;
  --ui-aalc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  border-radius: calc(var(--oz-radius-lg, 10px) + 2px);
  background: var(--oz-surface, var(--ui-aalc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-aalc-shadow));
  container: ui-aalc / inline-size;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 24px;
  color: var(--ui-aalc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-aalc *, .ui-aalc *::before, .ui-aalc *::after { box-sizing: border-box; }
.ui-aalc svg { display: block; flex: none; }
.ui-aalc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- On top: the title, what the run is for, and how many events – or that it works ----- */
.ui-aalc__head { display: flex; align-items: baseline; gap: 8px; min-width: 0; padding: 12px 16px 4px; }
.ui-aalc__title { flex: none; max-width: 60%; overflow: hidden; color: var(--ui-aalc-strong); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-aalc__task { flex: 1 1 0; min-width: 0; overflow: hidden; color: var(--ui-aalc-muted); white-space: nowrap; text-overflow: ellipsis; }
.ui-aalc__sum { flex: none; margin-left: auto; color: var(--ui-aalc-muted); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-aalc__live {
  background: linear-gradient(90deg, var(--ui-aalc-muted) 0 40%, var(--ui-aalc-faint) 50%, var(--ui-aalc-muted) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-aalc-shine 1100ms linear infinite;
}
.ui-aalc__empty { margin: 0; padding: 28px 16px 32px; color: var(--ui-aalc-muted); text-align: center; }

/* ----- The log: scrolls when it gets long, follows new entries, and fades out under the title ----- */
.ui-aalc__scroll {
  max-height: var(--ui-aalc-max);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 6px 16px 14px;
  scrollbar-width: thin;
  -webkit-mask: linear-gradient(transparent, #000 10px, #000 calc(100% - 10px), transparent);
  mask: linear-gradient(transparent, #000 10px, #000 calc(100% - 10px), transparent);
}
/* The fade would cut a ring on the log itself – the card wears it */
.ui-aalc__scroll:focus-visible { outline: none; }
.ui-aalc:has(.ui-aalc__scroll:focus-visible) { outline: 2px solid var(--ui-aalc-focus); outline-offset: 2px; }
.ui-aalc__list { position: relative; }

/* ----- The rail: blue dots, blue lines, lanes forking off for sub-agents and joining back in ----- */
.ui-aalc__rail { position: absolute; top: 0; left: 0; overflow: visible; pointer-events: none; }
.ui-aalc__wire { fill: none; stroke: var(--ui-aalc-link); stroke-width: 1.5; stroke-linecap: round; }
/* A new piece draws itself out, the spark running at its tip */
.ui-aalc__wire[data-new] { stroke-dasharray: 1 1; animation: ui-aalc-draw ${C}ms cubic-bezier(0.45, 0, 0.25, 1) both; }
.ui-aalc__spark { filter: blur(0.4px) drop-shadow(0 0 2.5px var(--ui-aalc-head)); }
.ui-aalc__spark > path {
  fill: none;
  stroke: var(--ui-aalc-head);
  stroke-width: 1.5;
  stroke-linecap: butt;
  stroke-dashoffset: var(--b);
  animation: ui-aalc-spark ${Math.round(C * 1.35)}ms cubic-bezier(0.45, 0, 0.25, 1) both;
}
.ui-aalc__dot { transform-box: fill-box; transform-origin: center; }
/* A new dot lands as the line reaches it */
.ui-aalc__dot[data-new] { animation: ui-aalc-pop 160ms var(--ui-aalc-ease) ${Math.round(C * .8)}ms both; }
.ui-aalc__dot circle { fill: var(--ui-aalc-dot); stroke: var(--oz-surface, var(--ui-aalc-card)); stroke-width: 2; transition: fill 200ms ease; }
.ui-aalc__dot[data-head] circle { fill: var(--ui-aalc-head); }
.ui-aalc__dot[data-failed] circle { fill: var(--ui-aalc-red-dot); }
/* The entry the agent works on: a soft ring breathes out of its dot */
.ui-aalc__dot circle.ui-aalc__pulse { fill: var(--ui-aalc-head); stroke: none; transform-box: fill-box; transform-origin: center; animation: ui-aalc-pulse 1400ms ease-out infinite; }

/* ----- One sentence per entry, the time on the right ----- */
.ui-aalc__entry {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: 12px;
  padding: 0 0 12px var(--ui-aalc-gutter);
  transition: padding-left 260ms var(--ui-aalc-ease);
  animation: ui-aalc-in 240ms var(--ui-aalc-ease) both;
}
.ui-aalc__group {
  margin: 6px 0 6px var(--ui-aalc-gutter);
  color: var(--ui-aalc-muted);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  transition: margin-left 260ms var(--ui-aalc-ease);
  animation: ui-aalc-in 240ms var(--ui-aalc-ease) both;
}
.ui-aalc__entry + .ui-aalc__group { margin-top: 10px; }
.ui-aalc__body { min-width: 0; }
.ui-aalc__line { margin: 0; overflow-wrap: anywhere; }
.ui-aalc__who { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; vertical-align: top; }
.ui-aalc__name { min-width: 0; overflow: hidden; color: var(--ui-aalc-ink); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-aalc__action, .ui-aalc__after { color: var(--ui-aalc-text); }
.ui-aalc__action[data-system] { color: var(--ui-aalc-ink); font-weight: 500; }
.ui-aalc__time { color: var(--ui-aalc-muted); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
/* The entry the agent works on: a light band sweeps once over the whole row – words, mark, chip and time – while the
   dot keeps pulsing and the mark keeps twinkling */
.ui-aalc__entry[data-status="running"] {
  -webkit-mask: linear-gradient(90deg, #000 0 40%, rgba(0, 0, 0, 0.3) 50%, #000 60% 100%) 0 0 / 250% 100%;
  mask: linear-gradient(90deg, #000 0 40%, rgba(0, 0, 0, 0.3) 50%, #000 60% 100%) 0 0 / 250% 100%;
  animation: ui-aalc-in 240ms var(--ui-aalc-ease) both, ui-aalc-sweep 560ms cubic-bezier(0.4, 0, 0.6, 1) 40ms both;
}

/* The file, tool or thread – a quiet gray chip */
.ui-aalc__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 22px;
  margin-block: 1px;
  padding: 0 7px 0 6px;
  border-radius: 6px;
  background: var(--ui-aalc-chip);
  color: var(--ui-aalc-ink);
  font-size: 12.5px;
  text-decoration: none;
  vertical-align: top;
}
a.ui-aalc__chip { cursor: pointer; transition: background-color 150ms ease; }
a.ui-aalc__chip:hover { background: color-mix(in srgb, var(--ui-aalc-chip), var(--ui-aalc-strong) 5%); }
a.ui-aalc__chip:focus-visible { outline: 2px solid var(--ui-aalc-focus); outline-offset: 2px; }
.ui-aalc__chip-icon { display: grid; flex: none; place-items: center; width: 13px; height: 13px; color: var(--ui-aalc-text); }
.ui-aalc__chip-icon > svg { width: 13px; height: 13px; }
.ui-aalc__chip-label { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }

.ui-aalc__badge { display: inline-block; max-width: 100%; height: 20px; margin-block: 2px; padding: 0 7px; overflow: hidden; border-radius: 6px; background: var(--ui-aalc-green-bg); color: var(--ui-aalc-green); font-size: 12px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; vertical-align: top; animation: ui-aalc-in 200ms var(--ui-aalc-ease) both; }
.ui-aalc__badge[data-failed] { background: var(--ui-aalc-red-bg); color: var(--ui-aalc-red); }

/* A message or question: its words on a light gray sheet */
.ui-aalc__quote { margin: 6px 0 2px; padding: 8px 12px; border-radius: 8px; background: var(--ui-aalc-sheet); color: var(--ui-aalc-ink); line-height: 20px; overflow-wrap: anywhere; animation: ui-aalc-in 240ms var(--ui-aalc-ease) 40ms both; }
.ui-aalc__at { color: var(--ui-aalc-mention); }

/* A question: Approve and Not now, then what you answered */
.ui-aalc__actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; animation: ui-aalc-in 240ms var(--ui-aalc-ease) 70ms both; }
.ui-aalc__btn { height: 26px; padding: 0 11px; border: 0; border-radius: 7px; background: var(--ui-aalc-chip); color: var(--ui-aalc-ink); font: inherit; font-size: 12.5px; font-weight: 500; cursor: pointer; transition: transform 120ms ease, opacity 150ms ease; }
.ui-aalc__btn[data-primary] { background: var(--ui-aalc-strong); color: var(--oz-surface, var(--ui-aalc-card)); }
.ui-aalc__btn:hover { opacity: 0.85; }
.ui-aalc__btn:active { transform: scale(0.97); }
.ui-aalc__btn:focus-visible { outline: 2px solid var(--ui-aalc-focus); outline-offset: 2px; }
.ui-aalc__answer { margin: 2px 0 0; color: var(--ui-aalc-muted); font-size: 12px; line-height: 20px; animation: ui-aalc-in 200ms var(--ui-aalc-ease) both; }

/* The agent's mark: a 3×3 pixel pattern of its own – it twinkles while the agent writes */
.ui-aalc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-aalc__mark > i { border-radius: 0.5px; background: var(--ui-aalc-agent); opacity: 0; }
.ui-aalc__mark > i[data-on] { opacity: 1; }
.ui-aalc__mark[data-full] > i { background: var(--ui-aalc-ink); }
.ui-aalc__mark[data-busy] > i[data-on] { animation: ui-aalc-twinkle 1200ms ease-in-out infinite; }

@keyframes ui-aalc-in { from { opacity: 0; filter: blur(4px); transform: translateY(4px); } }
@keyframes ui-aalc-pop { from { opacity: 0; transform: scale(0.3); } }
@keyframes ui-aalc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-aalc-spark { from { stroke-dashoffset: var(--a); } to { stroke-dashoffset: var(--b); } }
@keyframes ui-aalc-pulse { from { opacity: 0.35; transform: scale(1); } to { opacity: 0; transform: scale(2.6); } }
@keyframes ui-aalc-sweep { from { -webkit-mask-position: 100% 0; mask-position: 100% 0; } to { -webkit-mask-position: 0 0; mask-position: 0 0; } }
@keyframes ui-aalc-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-aalc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

/* Narrow: the task steps back, the time moves under the words */
@container ui-aalc (max-width: 420px) {
  .ui-aalc__head { padding-inline: 14px; }
  .ui-aalc__scroll { padding-inline: 14px; }
  .ui-aalc__task { display: none; }
  .ui-aalc__entry { grid-template-columns: minmax(0, 1fr); }
  .ui-aalc__time { line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-aalc *, .ui-aalc *::before, .ui-aalc *::after { animation: none !important; transition: none !important; }
  .ui-aalc__live { background: none; color: var(--ui-aalc-muted); }
  .ui-aalc__entry[data-status="running"] { -webkit-mask: none; mask: none; }
  .ui-aalc__dot circle.ui-aalc__pulse { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-aalc {
  --ui-aalc-card: #1c1c1f;
  --ui-aalc-strong: var(--oz-ink, #ffffff);
  --ui-aalc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-aalc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-aalc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-aalc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-aalc-sheet: var(--oz-subtle, rgba(255, 255, 255, 0.05));
  --ui-aalc-chip: var(--oz-subtle, rgba(255, 255, 255, 0.07));
  --ui-aalc-link: var(--oz-blue, #0190fe);
  --ui-aalc-dot: var(--oz-blue, #0190fe);
  --ui-aalc-head: var(--oz-info, #4fb0fe);
  --ui-aalc-agent: rgba(77, 141, 255, 0.85);
  --ui-aalc-mention: var(--oz-info, #4fb0fe);
  --ui-aalc-green: #4ade80;
  --ui-aalc-green-bg: color-mix(in srgb, #4ade80 13%, transparent);
  --ui-aalc-red: var(--oz-danger, #ff8a7a);
  --ui-aalc-red-dot: var(--oz-red, #ff6b5f);
  --ui-aalc-red-bg: color-mix(in srgb, var(--oz-red, #ff6b5f) 14%, transparent);
  --ui-aalc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-aalc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;
export { D as render };
