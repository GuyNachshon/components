// @ts-nocheck
// Original supplied standalone computer-use viewer; no automation or simulation.
"use client";
import * as t from 'react/jsx-runtime';
var n = `cubic-bezier(0.32, 0.72, 0.24, 1)`;
var r = (e, t = 0) => typeof e == `number` && Number.isFinite(e) ? e : t;
var i = (e, t, n) => Math.min(n, Math.max(t, e));
var a = [0, 120, 240, 120, 240, 360, 240, 360, 480];
var o = e => { let t = 0; for (let n of e)
    t = t * 31 + n.charCodeAt(0) >>> 0; for (let e = 0; e < 64; e++) {
    let n = t >> e % 26 & 63, r = [0, 1, 2].flatMap(e => { let t = n >> e * 2 & 1; return [t, n >> e * 2 + 1 & 1, t]; });
    if (r.filter(Boolean).length >= 5)
        return r;
    t = t * 1103515245 + 12345 >>> 0;
} return [1, 0, 1, 0, 1, 0, 1, 0, 1]; };
function s({ id: e, busy: n }) { return (0, t.jsx)(`span`, { className: `ui-cpuc__mark`, "data-busy": n || void 0, "aria-hidden": `true`, children: o(e).map((e, n) => (0, t.jsx)(`i`, { "data-on": e ? `` : void 0, style: { animationDelay: `${a[n]}ms` } }, n)) }); }
function c({ agent: e, model: n, url: a, steps: o, current: c, status: v = `running`, cursor: y, control: b = `agent`, onTakeOver: x, onHandBack: S, children: C, title: w = `Computer use`, className: T, style }) { let E = o.filter((e, t) => o.findIndex(t => t.id === e.id) === t), D = v === `done`, O = v === `failed`, k = D ? E.length : i(Math.floor(r(c)), 0, E.length), A = b === `you` && !D && !O, j = !D && !O && !A, M = i(r(y?.x, 50), 0, 100), N = i(r(y?.y, 50), 0, 100), P = y?.click, F = e.name || `Agent`, I = E[k], L = D || E.length > 0 && !I, R = D ? `Done` : O ? `Stopped` : A ? `You're in control` : `Working`; return (0, t.jsxs)(`section`, { className: [`ui-cpuc`, T].filter(Boolean).join(` `), "aria-label": w, style: { ...(e.color ? { "--ui-cpuc-agent": e.color, "--ui-cpuc-ptr": e.color } : {}), ...style }, children: [(0, t.jsx)(`style`, { href: `ui-computer-use-clean`, precedence: `default`, children: _ }), (0, t.jsxs)(`div`, { className: `ui-cpuc__head`, children: [(0, t.jsx)(`span`, { className: `ui-cpuc__tile`, children: (0, t.jsx)(s, { id: e.id || F, busy: j }) }), (0, t.jsxs)(`span`, { className: `ui-cpuc__who`, children: [(0, t.jsx)(`span`, { className: `ui-cpuc__name`, dir: `auto`, children: F }), n?.name ? (0, t.jsxs)(`span`, { className: `ui-cpuc__model`, dir: `auto`, title: n.name, children: [n.logo ? (0, t.jsx)(`span`, { className: `ui-cpuc__logo`, "aria-hidden": `true`, children: n.logo }) : null, (0, t.jsx)(`span`, { children: n.name })] }) : null] }), (0, t.jsxs)(`span`, { className: `ui-cpuc__state`, "data-state": D ? `done` : O ? `failed` : A ? `you` : `working`, role: `status`, children: [D ? (0, t.jsx)(f, {}) : O ? (0, t.jsx)(p, {}) : A ? (0, t.jsx)(m, {}) : (0, t.jsx)(g, {}), R] })] }), (0, t.jsxs)(`div`, { className: `ui-cpuc__window`, "data-control": A ? `you` : `agent`, children: [(0, t.jsxs)(`div`, { className: `ui-cpuc__bar`, "aria-hidden": `true`, children: [(0, t.jsxs)(`span`, { className: `ui-cpuc__dots`, children: [(0, t.jsx)(`i`, {}), (0, t.jsx)(`i`, {}), (0, t.jsx)(`i`, {})] }), (0, t.jsxs)(`span`, { className: `ui-cpuc__url`, dir: `ltr`, children: [(0, t.jsx)(d, {}), (0, t.jsx)(`span`, { children: a || `about:blank` })] }), (0, t.jsx)(`span`, { className: `ui-cpuc__dots`, "data-spacer": `` })] }), (0, t.jsxs)(`div`, { className: `ui-cpuc__page`, children: [(0, t.jsx)(`div`, { className: `ui-cpuc__content`, children: C }), (0, t.jsxs)(`span`, { className: `ui-cpuc__cursor`, "data-gone": D || O || void 0, style: { left: `${M}%`, top: `${N}%`, "--ui-cpuc-x": M / 100 }, "aria-hidden": `true`, children: [(0, t.jsx)(`svg`, { className: `ui-cpuc__ptr`, "data-click": P !== void 0 || void 0, viewBox: `-2.186 -0.256 18.514 22.277`, children: (0, t.jsx)(`path`, { transform: `rotate(21.37)`, d: `M13.92 4.07c1.69.66 3.03 1.18 3.94 1.68.46.25.87.53 1.16.86.31.35.51.79.48 1.29-.03.51-.27.92-.62 1.23-.33.3-.77.53-1.25.74-.96.4-2.36.78-4.12 1.26-.56.15-.98.27-1.26.37-.26.1-.38.18-.47.27-.09.09-.17.21-.27.47-.1.28-.22.7-.37 1.26-.48 1.76-.86 3.16-1.26 4.12-.2.49-.44.93-.74 1.25-.32.35-.72.6-1.23.62-.51.03-.94-.17-1.29-.48-.33-.29-.61-.7-.86-1.16-.5-.91-1.02-2.25-1.68-3.94L1.66 7.76C.96 5.99.41 4.59.16 3.51-.09 2.44-.12 1.39.63.63 1.39-.12 2.44-.09 3.51.16c1.08.25 2.48.8 4.25 1.5l6.16 2.41Z` }) }, P ?? `rest`), (0, t.jsx)(`span`, { className: `ui-cpuc__flag`, dir: `auto`, children: F })] })] })] }), E.length ? (0, t.jsx)(`ol`, { className: `ui-cpuc__sr`, children: E.map((e, n) => (0, t.jsxs)(`li`, { "aria-current": n === k && !D ? `step` : void 0, children: [e.label || `Step`, e.detail ? `, ${e.detail}` : ``, n < k ? `, done` : n === k ? O ? `, stopped here` : A ? `, paused` : `, in progress` : ``] }, e.id)) }) : null, (0, t.jsxs)(`div`, { className: `ui-cpuc__foot`, children: [E.length ? (0, t.jsxs)(`span`, { className: `ui-cpuc__progress`, "aria-hidden": `true`, children: [(0, t.jsx)(l, { value: k / E.length }), (0, t.jsx)(`span`, { dir: `ltr`, children: `${k}/${E.length}` })] }) : null, (0, t.jsx)(`span`, { className: `ui-cpuc__now`, "data-state": L ? `done` : O ? `failed` : A ? `paused` : `now`, "aria-hidden": `true`, children: L ? (0, t.jsx)(`span`, { className: `ui-cpuc__label`, children: `All steps done` }) : I ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(`span`, { className: `ui-cpuc__kind`, children: (0, t.jsx)(u, { kind: I.kind }) }), (0, t.jsx)(`span`, { className: `ui-cpuc__label`, dir: `auto`, title: I.label, children: O ? `Stopped at: ${I.label || `Step`}` : I.label || `Step` }), I.detail && !O ? (0, t.jsx)(`span`, { className: `ui-cpuc__detail`, dir: `auto`, title: I.detail, children: I.detail }) : null, A ? (0, t.jsx)(`span`, { className: `ui-cpuc__detail`, children: `paused` }) : null] }) : null }, L ? `done` : I?.id ?? `none`), A && S ? (0, t.jsxs)(`button`, { type: `button`, className: `ui-cpuc__btn`, "data-primary": ``, onClick: S, children: [(0, t.jsx)(h, {}), `Hand back`] }) : j && x ? (0, t.jsxs)(`button`, { type: `button`, className: `ui-cpuc__btn`, onClick: x, children: [(0, t.jsx)(m, {}), `Take over`] }) : null] })] }); }
function l({ value: e }) { let n = 5.5, a = 2 * Math.PI * n, o = i(r(e), 0, 1); return (0, t.jsxs)(`svg`, { className: `ui-cpuc__ringp`, viewBox: `0 0 16 16`, "aria-hidden": `true`, children: [(0, t.jsx)(`circle`, { cx: `8`, cy: `8`, r: n, fill: `none`, stroke: `currentColor`, strokeOpacity: `0.16`, strokeWidth: `2` }), (0, t.jsx)(`circle`, { cx: `8`, cy: `8`, r: n, fill: `none`, stroke: `currentColor`, strokeWidth: `2`, strokeLinecap: `round`, strokeDasharray: `${o * a} ${a}`, transform: `rotate(-90 8 8)` })] }); }
function u({ kind: e }) { let n = { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: 1.25, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": !0 }; return e === `open` ? (0, t.jsxs)(`svg`, { ...n, children: [(0, t.jsx)(`circle`, { cx: `8`, cy: `8`, r: `6` }), (0, t.jsx)(`path`, { d: `M2 8h12M8 2c1.7 1.7 2.5 3.7 2.5 6S9.7 12.3 8 14M8 2C6.3 3.7 5.5 5.7 5.5 8s.8 4.3 2.5 6` })] }) : e === `type` ? (0, t.jsxs)(`svg`, { ...n, children: [(0, t.jsx)(`rect`, { x: `1.5`, y: `4`, width: `13`, height: `8`, rx: `2` }), (0, t.jsx)(`path`, { d: `M4.5 7h.01M7 7h.01M9.5 7h.01M12 7h.01M5.5 9.5h5` })] }) : e === `select` ? (0, t.jsxs)(`svg`, { ...n, children: [(0, t.jsx)(`rect`, { x: `2`, y: `3`, width: `12`, height: `10`, rx: `2` }), (0, t.jsx)(`path`, { d: `M5 6.5h4M5 9.5h3M11 7l1 1 1-1` })] }) : e === `scroll` ? (0, t.jsxs)(`svg`, { ...n, children: [(0, t.jsx)(`rect`, { x: `5`, y: `2`, width: `6`, height: `12`, rx: `3` }), (0, t.jsx)(`path`, { d: `M8 5v2` })] }) : e === `wait` ? (0, t.jsxs)(`svg`, { ...n, children: [(0, t.jsx)(`circle`, { cx: `8`, cy: `8`, r: `6` }), (0, t.jsx)(`path`, { d: `M8 5v3l2 1.5` })] }) : e === `check` ? (0, t.jsxs)(`svg`, { ...n, children: [(0, t.jsx)(`path`, { d: `M8 1.8l1.6 1.2 2-.1.6 1.9 1.6 1.2-.6 1.9.6 1.9-1.6 1.2-.6 1.9-2-.1L8 14.2l-1.6-1.2-2 .1-.6-1.9-1.6-1.2.6-1.9-.6-1.9 1.6-1.2.6-1.9 2 .1z` }), (0, t.jsx)(`path`, { d: `M5.8 8.2l1.5 1.4 2.9-3` })] }) : (0, t.jsxs)(`svg`, { ...n, children: [(0, t.jsx)(`path`, { d: `M3.5 2.5l8.5 4-3.7 1.1L7 11.5z` }), (0, t.jsx)(`path`, { d: `M8.5 8.5l3.5 3.5` })] }); }
function d() { return (0, t.jsxs)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.3`, strokeLinecap: `round`, "aria-hidden": `true`, children: [(0, t.jsx)(`rect`, { x: `3.5`, y: `7`, width: `9`, height: `6.5`, rx: `1.5` }), (0, t.jsx)(`path`, { d: `M5.5 7V5a2.5 2.5 0 0 1 5 0v2` })] }); }
function f() { return (0, t.jsx)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.6`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true`, children: (0, t.jsx)(`path`, { d: `M3.5 8.5l3 3 6-7` }) }); }
function p() { return (0, t.jsxs)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.4`, strokeLinecap: `round`, "aria-hidden": `true`, children: [(0, t.jsx)(`circle`, { cx: `8`, cy: `8`, r: `6` }), (0, t.jsx)(`path`, { d: `M8 5v3.5M8 11h.01` })] }); }
function m() { return (0, t.jsx)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.25`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true`, children: (0, t.jsx)(`path`, { d: `M5.5 8V3.8a1 1 0 0 1 2 0V7.5M7.5 7V2.8a1 1 0 0 1 2 0V7.5M9.5 7.2V3.8a1 1 0 0 1 2 0v5.4c0 2.7-1.8 4.8-4.3 4.8-1.5 0-2.4-.6-3.3-1.7L2.3 10a1 1 0 0 1 1.5-1.3L5.5 10` }) }); }
function h() { return (0, t.jsx)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.5`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true`, children: (0, t.jsx)(`path`, { d: `M6 4L2.5 7.5 6 11M3 7.5h6.5a4 4 0 0 1 0 8` }) }); }
function g() { return (0, t.jsxs)(`svg`, { className: `ui-cpuc__spin`, viewBox: `0 0 16 16`, fill: `none`, "aria-hidden": `true`, children: [(0, t.jsx)(`circle`, { cx: `8`, cy: `8`, r: `5.5`, stroke: `currentColor`, strokeOpacity: `0.2`, strokeWidth: `1.75` }), (0, t.jsx)(`path`, { d: `M8 2.5a5.5 5.5 0 0 1 5.5 5.5`, stroke: `currentColor`, strokeWidth: `1.75`, strokeLinecap: `round` })] }); }
var _ = `
.ui-cpuc {
  --ui-cpuc-card: var(--oz-surface, #ffffff);
  --ui-cpuc-strong: var(--oz-ink, #000000);
  --ui-cpuc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-cpuc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-cpuc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-cpuc-faint: rgba(0, 0, 0, 0.27);
  --ui-cpuc-shim-hi: rgba(0, 0, 0, 0.22);
  --ui-cpuc-well: rgba(0, 0, 0, 0.04);
  --ui-cpuc-chrome: #f6f6f7;
  --ui-cpuc-line: rgba(0, 0, 0, 0.08);
  --ui-cpuc-agent: rgba(0, 96, 226, 0.78);
  --ui-cpuc-ptr: var(--oz-ink, #000000);
  --ui-cpuc-flag: #141416;
  --ui-cpuc-flag-ink: #ffffff;
  --ui-cpuc-edge: linear-gradient(90deg, var(--oz-pink, #f06db5), var(--oz-purple, #b98af0) 55%, var(--oz-blue, #4fb0fe));
  --ui-cpuc-blue: var(--oz-blue, #0190fe);
  --ui-cpuc-green: var(--oz-green, #5fc88a);
  --ui-cpuc-green-ink: #1e8a4f;
  --ui-cpuc-blue-ink: #0067c9;
  --ui-cpuc-red: var(--oz-red, #f04438);
  --ui-cpuc-red-ink: #c4320a;
  --ui-cpuc-btn: #000000;
  --ui-cpuc-btn-ink: #ffffff;
  --ui-cpuc-focus: rgba(0, 96, 226, 0.7);
  --ui-cpuc-shadow: 0 0 0 0.5px var(--oz-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-cpuc-ease: ${n};
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  width: 100%;
  padding: 14px;
  border-radius: calc(var(--oz-radius-lg, 10px) + 4px);
  background: var(--oz-surface, var(--ui-cpuc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-cpuc-shadow));
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-cpuc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  font-variant-numeric: tabular-nums;
  container: ui-cpuc / inline-size;
}
.ui-cpuc *, .ui-cpuc *::before, .ui-cpuc *::after { box-sizing: border-box; }
.ui-cpuc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ui-cpuc__spin { animation: ui-cpuc-spin 900ms linear infinite; }

/* The agent's mark */
.ui-cpuc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-cpuc__mark i { border-radius: 0.75px; background: var(--ui-cpuc-agent); opacity: 0; }
.ui-cpuc__mark i[data-on] { opacity: 1; }
.ui-cpuc__mark[data-busy] i[data-on] { animation: ui-cpuc-pixel 1.2s ease-in-out infinite both; }

/* ----- The agent, its model and where it stands ----- */
.ui-cpuc__head { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-cpuc__tile { display: grid; flex: none; place-items: center; width: 18px; height: 20px; }
.ui-cpuc__who { display: flex; flex: 1; align-items: center; gap: 8px; min-width: 0; }
.ui-cpuc__name { flex: 0 1 auto; min-width: 0; overflow: hidden; color: var(--ui-cpuc-strong); font-weight: 500; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-cpuc__model { display: flex; flex: 0 100 auto; align-items: center; gap: 5px; min-width: 0; overflow: hidden; color: var(--ui-cpuc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-cpuc__model > span:last-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-cpuc__logo { display: grid; flex: none; place-items: center; width: 12px; height: 12px; }
.ui-cpuc__logo > svg { width: 100%; height: 100%; }
.ui-cpuc__state { display: inline-flex; flex: none; align-items: center; gap: 5px; height: 20px; padding: 0 7px 0 6px; border-radius: 6px; background: color-mix(in srgb, var(--ui-cpuc-blue) 12%, transparent); color: var(--ui-cpuc-blue-ink); font-size: 11.5px; font-weight: 500; white-space: nowrap; }
.ui-cpuc__state > svg { width: 11px; height: 11px; color: currentColor; }
.ui-cpuc__state[data-state="you"] { background: var(--ui-cpuc-well); color: var(--ui-cpuc-ink); }
.ui-cpuc__state[data-state="you"] > svg { color: var(--ui-cpuc-muted); }
.ui-cpuc__state[data-state="done"] { background: color-mix(in srgb, var(--ui-cpuc-green) 16%, transparent); color: var(--ui-cpuc-green-ink); }
.ui-cpuc__state[data-state="failed"] { background: color-mix(in srgb, var(--ui-cpuc-red) 12%, transparent); color: var(--ui-cpuc-red-ink); }
.ui-cpuc__state:is([data-state="done"], [data-state="failed"]) > svg { color: currentColor; animation: ui-cpuc-pop 360ms var(--ui-cpuc-ease); }

/* ----- The browser window ----- */
.ui-cpuc__window { border-radius: 6px; background: var(--ui-cpuc-card); box-shadow: 0 0 0 0.5px var(--ui-cpuc-line), 0 1px 2px rgba(0, 0, 0, 0.05), 0 4px 14px -6px rgba(0, 0, 0, 0.1); }
.ui-cpuc__bar { display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: center; gap: 8px; height: 22px; padding: 0 8px; border-radius: 6px 6px 0 0; background: var(--ui-cpuc-chrome); border-bottom: 0.5px solid var(--ui-cpuc-line); }
.ui-cpuc__dots { display: flex; gap: 4px; }
.ui-cpuc__dots > i { width: 6px; height: 6px; border-radius: 50%; background: var(--ui-cpuc-line); }
.ui-cpuc__url { display: flex; align-items: center; justify-content: center; gap: 5px; min-width: 0; height: 15px; padding: 0 8px; border-radius: 4px; background: var(--ui-cpuc-card); box-shadow: 0 0 0 0.5px var(--ui-cpuc-line); color: var(--ui-cpuc-muted); font-size: 10px; line-height: 15px; }
.ui-cpuc__url > svg { flex: none; width: 9px; height: 9px; }
.ui-cpuc__url > span { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-cpuc__page { position: relative; aspect-ratio: 2 / 1; container-type: inline-size; }
.ui-cpuc__content { position: absolute; inset: 0; overflow: hidden; border-radius: 0 0 6px 6px; container-type: inline-size; transition: opacity 300ms ease; }
.ui-cpuc__content > img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }

/* The agent's cursor glides to its next target and presses in on a click; its name sits to the right – always at the pointer's corner, even past the window's edge */
.ui-cpuc__cursor { position: absolute; z-index: 2; width: 0; height: 0; transition: left 720ms var(--ui-cpuc-ease), top 720ms var(--ui-cpuc-ease), opacity 300ms ease; pointer-events: none; }
.ui-cpuc__ptr { position: absolute; top: -0.5px; left: -1.9px; width: 15px; height: 18px; overflow: visible; filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.22)); transform-origin: 2px 1px; }
.ui-cpuc__ptr path { fill: var(--ui-cpuc-ptr); stroke: #ffffff; stroke-width: 1.4; paint-order: stroke; }
.ui-cpuc__ptr[data-click] { animation: ui-cpuc-press 300ms ease; }
.ui-cpuc__flag { position: absolute; top: 17px; left: 12px; display: block; width: max-content; max-width: clamp(64px, calc((1 - var(--ui-cpuc-x, 0)) * 100cqw + 2px), 200px); overflow: hidden; text-overflow: ellipsis; padding: 4px 9px; border-bottom: 1px solid transparent; border-radius: 9px; background: linear-gradient(var(--ui-cpuc-flag), var(--ui-cpuc-flag)) padding-box, var(--ui-cpuc-edge) border-box; box-shadow: 0 8px 18px -8px color-mix(in srgb, var(--oz-pink, #ee3e9e) 50%, transparent), 6px 8px 18px -8px color-mix(in srgb, var(--oz-blue, #0190fe) 50%, transparent), 0 2px 6px -2px rgba(0, 0, 0, 0.3); color: var(--ui-cpuc-flag-ink); font-size: 12px; font-weight: 600; line-height: 16px; white-space: nowrap; transition: opacity 260ms ease; }
/* You have the screen: the agent's cursor steps back */
.ui-cpuc__window[data-control="you"] .ui-cpuc__cursor { opacity: 0.45; }
.ui-cpuc__window .ui-cpuc__cursor[data-gone] { opacity: 0; transition: opacity 480ms ease; }

/* ----- The steps: quiet text ----- */
/* ----- The footer: progress, the step the agent is on, the button ----- */
.ui-cpuc__now { display: flex; flex: 1 1 auto; align-items: center; gap: 7px; min-width: 0; animation: ui-cpuc-in 320ms var(--ui-cpuc-ease) both; }
.ui-cpuc__kind { display: grid; flex: none; place-items: center; color: var(--ui-cpuc-muted); }
.ui-cpuc__kind > svg { width: 14px; height: 14px; }
.ui-cpuc__label { flex: 0 1 auto; min-width: 0; overflow: hidden; color: var(--ui-cpuc-ink); font-weight: 400; white-space: nowrap; text-overflow: ellipsis; }
.ui-cpuc__detail { flex: 0 1000 auto; min-width: 0; overflow: hidden; color: var(--ui-cpuc-muted); font-size: 11.5px; white-space: nowrap; text-overflow: ellipsis; }
/* While it works, a light sweeps over the line */
.ui-cpuc__now[data-state="now"] :is(.ui-cpuc__label, .ui-cpuc__detail) {
  background: linear-gradient(90deg, var(--ui-cpuc-shim-base) 0%, var(--ui-cpuc-shim-base) 40%, var(--ui-cpuc-shim-hi) 50%, var(--ui-cpuc-shim-base) 60%, var(--ui-cpuc-shim-base) 100%) 0 0 / 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: ui-cpuc-shimmer 2.2s linear infinite;
}
.ui-cpuc__now[data-state="now"] .ui-cpuc__label { --ui-cpuc-shim-base: var(--ui-cpuc-ink); }
.ui-cpuc__now[data-state="now"] .ui-cpuc__detail { --ui-cpuc-shim-base: var(--ui-cpuc-muted); }
.ui-cpuc__now[data-state="done"] .ui-cpuc__label { color: var(--ui-cpuc-muted); }
.ui-cpuc__now[data-state="failed"] .ui-cpuc__label { color: var(--ui-cpuc-red-ink); }

.ui-cpuc__foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 36px; padding: 4px 4px 4px 10px; border-radius: 8px; background: var(--ui-cpuc-well); font-size: 12px; line-height: 16px; }
.ui-cpuc__progress { display: inline-flex; align-items: center; gap: 7px; min-width: 0; color: var(--ui-cpuc-ink); font-weight: 500; white-space: nowrap; }
.ui-cpuc__progress { flex: none; }
.ui-cpuc__ringp { flex: none; width: 14px; height: 14px; color: var(--ui-cpuc-blue); }
.ui-cpuc__ringp circle { transition: stroke-dasharray 400ms var(--ui-cpuc-ease); }
.ui-cpuc__btn { display: inline-flex; flex: none; align-items: center; gap: 5px; height: 28px; margin: 0; padding: 0 10px 0 8px; border: 0; border-radius: 6px; font-size: 12px; background: var(--ui-cpuc-card); box-shadow: var(--ui-cpuc-shadow); color: var(--ui-cpuc-ink); font: inherit; font-weight: 500; cursor: pointer; }
.ui-cpuc__btn:hover { background: color-mix(in srgb, var(--ui-cpuc-card) 92%, var(--ui-cpuc-strong)); }
.ui-cpuc__btn[data-primary] { background: var(--ui-cpuc-btn); color: var(--ui-cpuc-btn-ink); box-shadow: none; }
.ui-cpuc__btn[data-primary]:hover { background: color-mix(in srgb, var(--ui-cpuc-btn) 82%, var(--ui-cpuc-card)); }
.ui-cpuc__btn > svg { width: 13px; height: 13px; }
.ui-cpuc__btn:focus-visible { outline: 2px solid var(--ui-cpuc-focus); outline-offset: 2px; }

/* Phones: the step details step back */
@container ui-cpuc (max-width: 420px) {
  .ui-cpuc__page { aspect-ratio: 16 / 10; }
  .ui-cpuc { gap: 12px; padding: 14px; }
  .ui-cpuc__head { flex-wrap: wrap; row-gap: 10px; }
  .ui-cpuc__who { flex: 1 1 100px; }
  .ui-cpuc__flag { padding: 3px 7px; border-radius: 8px; font-size: 11px; line-height: 15px; }
  .ui-cpuc__bar { grid-template-columns: 26px minmax(0, 1fr) 26px; padding: 0 8px; }
  .ui-cpuc__dots > i:not(:first-child) { display: none; }
  .ui-cpuc__detail { display: none; }
}

@keyframes ui-cpuc-shimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-cpuc-in { from { opacity: 0; transform: translateY(3px); } }
@keyframes ui-cpuc-spin { to { transform: rotate(360deg); } }
@keyframes ui-cpuc-pixel { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
@keyframes ui-cpuc-pop { from { opacity: 0; transform: scale(0.85); } }
@keyframes ui-cpuc-press { 40% { transform: scale(0.8); } }

@media (prefers-reduced-motion: reduce) {
  .ui-cpuc__cursor { transition: opacity 300ms ease; }
  .ui-cpuc__ptr, .ui-cpuc__mark i, .ui-cpuc__state > svg, .ui-cpuc__now, .ui-cpuc__now * { animation: none !important; }
  .ui-cpuc__spin { animation-duration: 2.4s !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cpuc {
  --ui-cpuc-card: var(--oz-surface, #1c1c1e);
  --ui-cpuc-strong: var(--oz-ink, #ffffff);
  --ui-cpuc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-cpuc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-cpuc-muted: var(--oz-muted, rgba(255, 255, 255, 0.46));
  --ui-cpuc-faint: rgba(255, 255, 255, 0.28);
  --ui-cpuc-shim-hi: rgba(255, 255, 255, 0.32);
  --ui-cpuc-well: rgba(255, 255, 255, 0.06);
  --ui-cpuc-chrome: #242427;
  --ui-cpuc-line: rgba(255, 255, 255, 0.1);
  --ui-cpuc-agent: rgba(77, 141, 255, 0.85);
  --ui-cpuc-ptr: var(--oz-ink, #ffffff);
  --ui-cpuc-flag: #f4f4f5;
  --ui-cpuc-flag-ink: #141416;
  --ui-cpuc-green: var(--oz-green, #7dcf9f);
  --ui-cpuc-green-ink: #7dcf9f;
  --ui-cpuc-blue-ink: #6cbcff;
  --ui-cpuc-red-ink: #ff8a7a;
  --ui-cpuc-btn: #ffffff;
  --ui-cpuc-btn-ink: #000000;
  --ui-cpuc-focus: rgba(77, 141, 255, 0.8);
  --ui-cpuc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;
export { c as render };
