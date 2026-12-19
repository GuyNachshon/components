// @ts-nocheck
// Original mailroom composition; selection, style and reduced-motion adapters.
import * as n from 'react';
import * as r from 'react/jsx-runtime';
var i = [`#e5488e`, `#2f7ff0`, `#14a39a`, `#f08c2e`, `#8b5cf6`];
var a = [0, 120, 240, 120, 240, 360, 240, 360, 480];
var o = 16;
var s = 3;
var c = `cubic-bezier(0.32, 0.72, 0.24, 1)`;
var l = typeof window > `u` ? n.useEffect : n.useLayoutEffect;
var ee = e => e && (typeof window > `u` || window.CSS?.supports(`color`, e)) ? e : void 0;
var u = () => typeof window < `u` && !!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;
var d = e => e === `now` ? `Just now` : /^\d+\s?[a-z]{1,3}$/i.test(e) ? `${e} ago` : e;
var f = e => e.filter((t, n) => e.findIndex(e => e.id === t.id) === n);
var p = e => new Intl.NumberFormat(`en`, e >= 1e4 ? { notation: `compact`, maximumFractionDigits: 1 } : {}).format(e);
var m = e => { let t = 0; for (let n of e)
    t = t * 31 + n.charCodeAt(0) >>> 0; for (let e = 0; e < 64; e++) {
    let n = t >> e % 26 & 63, r = [0, 1, 2].flatMap(e => { let t = n >> e * 2 & 1; return [t, n >> e * 2 + 1 & 1, t]; });
    if (r.filter(Boolean).length >= 5)
        return r;
    t = t * 1103515245 + 12345 >>> 0;
} return [1, 0, 1, 0, 1, 0, 1, 0, 1]; };
function h({ id: e, color: t, busy: n, person: i, small: o }) { let s = i ? Array(9).fill(1) : m(e); return (0, r.jsx)(`span`, { className: `ui-mrmc__mark`, "data-busy": n || void 0, "data-person": i || void 0, "data-small": o || void 0, style: t ? { "--c": t } : void 0, "aria-hidden": `true`, children: s.map((e, t) => (0, r.jsx)(`i`, { "data-on": e ? `` : void 0, style: { animationDelay: `${a[t]}ms` } }, t)) }); }
var te = () => (0, r.jsxs)(`svg`, { className: `ui-mrmc__spin`, viewBox: `0 0 12 12`, fill: `none`, "aria-hidden": `true`, children: [(0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `4.25`, stroke: `currentColor`, strokeOpacity: `0.25`, strokeWidth: `1.5` }), (0, r.jsx)(`path`, { d: `M6 1.75A4.25 4.25 0 0 1 10.25 6`, stroke: `currentColor`, strokeWidth: `1.5`, strokeLinecap: `round` })] });
var g = () => (0, r.jsxs)(`svg`, { viewBox: `0 0 12 12`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.2`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`rect`, { x: `1.5`, y: `2.5`, width: `9`, height: `7`, rx: `1.5` }), (0, r.jsx)(`path`, { d: `m2 3.5 4 3 4-3` })] });
var _ = () => (0, r.jsxs)(`svg`, { viewBox: `0 0 12 12`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.2`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `4.6` }), (0, r.jsx)(`path`, { d: `m4 6.1 1.4 1.4L8 4.9` })] });
var ne = () => (0, r.jsxs)(`svg`, { viewBox: `0 0 12 12`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.2`, strokeLinecap: `round`, strokeLinejoin: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`path`, { d: `M1.5 7 2.8 2.9a1 1 0 0 1 .95-.7h4.5a1 1 0 0 1 .95.7L10.5 7v2a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V7Z` }), (0, r.jsx)(`path`, { d: `M1.5 7h2.3l.6 1.1h3.2l.6-1.1h2.3` })] });
var v = () => (0, r.jsxs)(`svg`, { viewBox: `0 0 12 12`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.2`, strokeLinecap: `round`, "aria-hidden": `true`, children: [(0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `4.4` }), (0, r.jsx)(`path`, { d: `M6 3.6V6l1.6 1` })] });
var re = (e, t, n, r, i = t) => { let a = Math.round(i + (r - i) / 2), o = n - e; if (Math.abs(o) < 1)
    return { d: `M${e} ${t}V${r}`, len: r - t }; let s = o > 0 ? 1 : -1, c = Math.min(8, Math.abs(o) / 2, (r - t) / 2); return { d: `M${e} ${t}V${a - c}Q${e} ${a} ${e + s * c} ${a}H${n - s * c}Q${n} ${a} ${n} ${a + c}V${r}`, len: r - t + Math.abs(o) }; };
function y({ mail: e, teams: t, dispatcher: a = { id: `dispatcher`, name: `Dispatcher`, role: `Sorts every request` }, limit: m = 3, title: y = `Agent mailroom`, className: ae, style, motion = true, selectedId, defaultSelectedId = null, onSelectionChange }) { let b = f(t).map((e, t) => ({ ...e, agents: f(e.agents), tone: ee(e.color) ?? i[t % i.length] })), x = f(e), S = e => { for (let t of b) {
    let n = t.agents.find(t => t.id === e);
    if (n)
        return { team: t, agent: n };
} }, C = e => { let t = e.state ?? `new`; return t === `routing` || t === `routed` ? e.to === `you` || S(e.to) ? t : `new` : t; }, w = x.filter(e => C(e) === `new`).reverse(), T = Number.isFinite(m) ? Math.max(1, Math.floor(m)) : 3, E = w.slice(0, T), D = x.find(e => C(e) === `routing`) ?? x.find(e => C(e) === `reading`), O = D ? C(D) : void 0, k = D && O === `routing` ? S(D.to) : void 0, oe = x.filter(e => C(e) === `routed`).slice(-2).reverse(), A = x.filter(e => e.to === `you` && C(e) === `routed`).reverse(), se = e => x.filter(t => C(t) === `routed` && S(t.to)?.team.id === e).reverse(), j = e => Number.isFinite(e.count) ? Math.max(0, Math.floor(e.count)) : 0, M = !!D, N = a.name || `Dispatcher`, ce = D ? O === `routing` ? D.to === `you` ? `${N} isn’t sure about “${D.subject}” and asks you` : `${N} sends “${D.subject}” to ${k?.agent.name}, ${k?.team.name}` : `${N} is reading “${D.subject}”` : `${p(w.length)} waiting in the inbox`, P = (0, n.useRef)(null), F = (0, n.useRef)(null), I = (0, n.useRef)(null), L = (0, n.useRef)(null), R = (0, n.useRef)(new Map), [le, ue] = (0, n.useState)([]), [z, de] = (0, n.useState)({ w: 0, h: 0 }), B = (0, n.useRef)(``), V = () => { let e = P.current, t = I.current; if (!e || !t)
    return; let n = t => { let n = 0, r = 0, i = t; for (; i && i !== e;)
    n += i.offsetLeft, r += i.offsetTop, i = i.offsetParent; return { x: n, y: r, w: t.offsetWidth, h: t.offsetHeight }; }, r = []; if (e.offsetWidth > 640) {
    let e = n(t), i = e.y + 26;
    if (F.current) {
        let t = n(F.current), a = t.x + t.w;
        r.push({ key: `in`, d: `M${a} ${i}H${e.x}`, len: e.x - a, dots: [[a, i], [e.x, i]] });
    }
    if (L.current) {
        let t = n(L.current), a = e.x + e.w;
        r.push({ key: `you`, d: `M${a} ${i}H${t.x}`, len: t.x - a, dots: [[a, i], [t.x, i]] });
    }
    let a = Math.max(e.y + e.h, ...[F.current, L.current].map(e => e ? n(e).y + e.offsetHeight : 0)), o = b.length, s = b.map(e => ({ id: e.id, x: R.current.get(e.id) ? n(R.current.get(e.id)).x : 0 })).sort((e, t) => e.x - t.x).map(e => e.id);
    b.forEach(t => { let i = s.indexOf(t.id), c = R.current.get(t.id); if (!c)
        return; let l = n(c), ee = Math.min(e.w * .56, o * 44), u = Math.round(l.x + l.w / 2), d = Math.round(e.x + e.w / 2 + (o > 1 ? (i / (o - 1) - .5) * ee : 0)), f = Math.abs(d - u) <= 12 ? u : d, p = e.y + e.h; r.push({ key: t.id, ...re(f, p, u, l.y, a), dots: [[f, p], [u, l.y]] }); });
} let i = JSON.stringify(r) + e.offsetWidth + `x` + e.offsetHeight; i !== B.current && (B.current = i, ue(r), de({ w: e.offsetWidth, h: e.offsetHeight })); }; l(V), l(() => { let e = P.current; if (!e)
    return; let t = new ResizeObserver(() => V()); return t.observe(e), () => t.disconnect(); }, []); let H = (0, n.useRef)(new Map), U = (0, n.useRef)(new Map); l(() => { let e = new Map; H.current.forEach((t, n) => { let r = t.offsetTop; e.set(n, r); let i = U.current.get(n); i != null && i !== r && motion && !u() && t.animate([{ transform: `translateY(${i - r}px)` }, { transform: `none` }], { duration: 460, easing: c }); }), U.current = e; }); let W = e => t => { t ? H.current.set(e, t) : H.current.delete(e); }, G = (0, n.useRef)(!1); (0, n.useEffect)(() => { G.current = !0; }, []); let fe = e => Array.from({ length: o }, (t, n) => (0, r.jsx)(`path`, { className: `ui-mrmc__streak`, d: e.d, style: { "--len": `${e.len}px`, "--shift": `${n * s}px`, "--o": Math.max(.06, 1 - Math.abs(2 * n / 15 - 1)).toFixed(2) } }, n)), K = e => e === `in` ? O === `reading` : O === `routing` && (e === `you` ? D?.to === `you` : k?.team.id === e), [internalSelectedId, setSelectedId] = (0, n.useState)(defaultSelectedId), pe = selectedId === undefined ? internalSelectedId : selectedId, q = id => { if (selectedId === undefined) setSelectedId(id); onSelectionChange?.(id === null ? null : x.find(item => item.id === id) ?? null); }, me = (0, n.useRef)(null), he = (0, n.useRef)(null), ge = (0, n.useId)(), J = (0, n.useRef)(null), Y = pe ? x.find(e => e.id === pe) : void 0, X = !!Y; (0, n.useEffect)(() => { X ? he.current?.focus({ preventScroll: !0 }) : J.current &&= (J.current.isConnected && J.current.focus({ preventScroll: !0 }), null); }, [X]); let Z = () => q(null), Q = e => ({ role: `button`, tabIndex: 0, "aria-haspopup": `dialog`, "data-hit": ``, onClick: t => { J.current = t.currentTarget, q(e.id); }, onKeyDown: t => { (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), J.current = t.currentTarget, q(e.id)); } }), $ = e => (0, r.jsx)(`span`, { className: `ui-mrmc__logo`, title: e.source?.label, children: e.source?.icon ?? (0, r.jsx)(`i`, {}) }), _e = (e, t) => (0, r.jsxs)(`li`, { ref: W(t), className: `ui-mrmc__row`, "data-new": G.current || void 0, ...Q(e), children: [$(e), (0, r.jsx)(`span`, { className: `ui-mrmc__subject`, dir: `auto`, title: `${e.subject} – ${e.from}`, children: e.subject || `No subject` }), e.at ? (0, r.jsx)(`span`, { className: `ui-mrmc__at`, children: e.at }) : null] }, e.id), ve = { new: `Waiting`, reading: `Reading`, routing: `On its way`, routed: `Sorted` }; function ye({ m: e }) { let t = C(e), n = S(e.to), i = e.to === `you` && (t === `routing` || t === `routed`), o = t === `routing` || t === `routed`, s = i ? `var(--ui-mrmc-pink)` : o && n ? n.team.tone : `var(--ui-mrmc-blue)`; return (0, r.jsxs)(`div`, { className: `ui-mrmc__sheet`, style: { "--t": s }, children: [(0, r.jsx)(`button`, { ref: me, type: `button`, className: `ui-mrmc__x`, "aria-label": `Close`, onClick: Z, children: (0, r.jsx)(`svg`, { viewBox: `0 0 12 12`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.3`, strokeLinecap: `round`, "aria-hidden": `true`, children: (0, r.jsx)(`path`, { d: `m3 3 6 6M9 3 3 9` }) }) }), (0, r.jsxs)(`div`, { className: `ui-mrmc__intro`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__tile`, "aria-hidden": `true`, children: e.source?.icon ?? (0, r.jsx)(g, {}) }), (0, r.jsxs)(`div`, { className: `ui-mrmc__msg`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__kicker`, children: e.at ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(v, {}), d(e.at)] }) : null }), (0, r.jsx)(`h2`, { id: ge, className: `ui-mrmc__title`, dir: `auto`, children: e.subject || `No subject` }), e.body ? (0, r.jsx)(`p`, { className: `ui-mrmc__body`, dir: `auto`, children: e.body }) : null] })] }), (0, r.jsxs)(`div`, { className: `ui-mrmc__facts`, children: [(0, r.jsxs)(`dl`, { className: `ui-mrmc__props`, children: [(0, r.jsx)(`dt`, { children: `From` }), (0, r.jsxs)(`dd`, { children: [(0, r.jsx)(h, { id: `sender`, person: !0, small: !0 }), (0, r.jsx)(`span`, { dir: `auto`, children: e.from || `Unknown sender` })] }), e.source ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(`dt`, { children: `Source` }), (0, r.jsxs)(`dd`, { children: [$(e), (0, r.jsx)(`span`, { children: e.source.label })] })] }) : null, e.at ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(`dt`, { children: `Received` }), (0, r.jsxs)(`dd`, { children: [(0, r.jsx)(v, {}), (0, r.jsx)(`span`, { children: d(e.at) })] })] }) : null] }), (0, r.jsx)(`span`, { className: `ui-mrmc__rule`, "aria-hidden": `true` }), (0, r.jsxs)(`dl`, { className: `ui-mrmc__props`, children: [(0, r.jsx)(`dt`, { children: `Status` }), (0, r.jsxs)(`dd`, { children: [t === `new` ? (0, r.jsx)(g, {}) : t === `routed` ? (0, r.jsx)(_, {}) : (0, r.jsx)(h, { id: a.id, small: !0, busy: !0 }), (0, r.jsx)(`span`, { children: ve[t] })] }), o ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(`dt`, { children: i ? `Asks` : `Team` }), (0, r.jsxs)(`dd`, { children: [i ? (0, r.jsx)(h, { id: `you`, person: !0, color: `var(--ui-mrmc-pink)`, small: !0 }) : (0, r.jsx)(`span`, { className: `ui-mrmc__swatch`, "aria-hidden": `true` }), (0, r.jsx)(`span`, { dir: `auto`, children: i ? `You` : n?.team.name })] }), !i && n ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(`dt`, { children: `Agent` }), (0, r.jsxs)(`dd`, { children: [(0, r.jsx)(h, { id: n.agent.id, color: n.team.tone, small: !0 }), (0, r.jsx)(`span`, { dir: `auto`, children: n.agent.name })] })] }) : null, (0, r.jsx)(`dt`, { children: `Why` }), (0, r.jsx)(`dd`, { children: (0, r.jsx)(`span`, { dir: `auto`, children: i ? `Not sure which team` : e.why || `—` }) })] }) : null, (0, r.jsx)(`dt`, { children: o ? `Sorted by` : `Up next` }), (0, r.jsxs)(`dd`, { children: [(0, r.jsx)(h, { id: a.id, small: !0, busy: t === `reading` }), (0, r.jsx)(`span`, { dir: `auto`, children: N })] })] })] })] }); } return (0, r.jsxs)(`div`, { className: [`ui-mrmc`, ae].filter(Boolean).join(` `), style, role: `group`, "aria-label": y, children: [(0, r.jsx)(`style`, { href: `ui-agent-mailroom-clean`, precedence: `default`, children: ie }), (0, r.jsx)(`p`, { className: `ui-mrmc__sr`, role: `status`, children: ce }), (0, r.jsxs)(`div`, { ref: P, className: `ui-mrmc__room`, children: [(0, r.jsx)(`svg`, { className: `ui-mrmc__lines`, width: z.w, height: z.h, "aria-hidden": `true`, children: le.map(e => (0, r.jsxs)(`g`, { "data-lit": K(e.key) || void 0, children: [(0, r.jsx)(`path`, { className: `ui-mrmc__line`, d: e.d }), K(e.key) && D ? (0, r.jsx)(`g`, { className: `ui-mrmc__light`, children: fe(e) }, `${D.id}:${O}`) : null] }, e.key)) }), (0, r.jsxs)(`div`, { className: `ui-mrmc__top`, children: [(0, r.jsxs)(`div`, { ref: F, className: `ui-mrmc__card`, "data-kind": `inbox`, children: [(0, r.jsxs)(`div`, { className: `ui-mrmc__head`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__icon`, "data-tone": `blue`, "aria-hidden": `true`, children: (0, r.jsxs)(`svg`, { viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.3`, strokeLinejoin: `round`, children: [(0, r.jsx)(`path`, { d: `M2.5 9.5 4.2 3.8a1 1 0 0 1 1-.8h5.6a1 1 0 0 1 1 .8l1.7 5.7V12a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9.5Z` }), (0, r.jsx)(`path`, { d: `M2.5 9.5h3l.8 1.5h3.4l.8-1.5h3` })] }) }), (0, r.jsxs)(`span`, { className: `ui-mrmc__who`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__name`, children: `Inbox` }), (0, r.jsx)(`span`, { className: `ui-mrmc__role`, children: `Mail, chat and tickets` })] }), (0, r.jsx)(`span`, { className: `ui-mrmc__pill`, children: p(w.length) })] }), (0, r.jsxs)(`ul`, { className: `ui-mrmc__rows`, "aria-label": `Inbox`, children: [E.length ? null : (0, r.jsxs)(`li`, { className: `ui-mrmc__none`, children: [(0, r.jsx)(_, {}), `Inbox zero`] }), E.map(e => _e(e, `in:${e.id}`))] })] }), (0, r.jsxs)(`div`, { ref: I, className: `ui-mrmc__card`, "data-kind": `hub`, children: [(0, r.jsxs)(`div`, { className: `ui-mrmc__head`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__icon`, "aria-hidden": `true`, children: (0, r.jsx)(h, { id: a.id, busy: M }) }), (0, r.jsxs)(`span`, { className: `ui-mrmc__who`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__name`, dir: `auto`, children: N }), a.role ? (0, r.jsx)(`span`, { className: `ui-mrmc__role`, dir: `auto`, children: a.role }) : null] }), (0, r.jsxs)(`span`, { className: `ui-mrmc__status`, "data-on": M || void 0, children: [M ? (0, r.jsx)(te, {}) : null, M ? `Sorting` : `Idle`] })] }), (0, r.jsx)(`div`, { className: `ui-mrmc__now`, children: D ? (0, r.jsxs)(`span`, { className: `ui-mrmc__nowin`, ...Q(D), children: [$(D), (0, r.jsx)(`span`, { className: `ui-mrmc__subject`, dir: `auto`, title: D.subject, "data-busy": O === `reading` || void 0, children: D.subject || `No subject` }), (0, r.jsx)(`span`, { className: `ui-mrmc__dest`, children: O === `routing` ? (0, r.jsxs)(r.Fragment, { children: [D.to === `you` ? (0, r.jsx)(h, { id: `you`, person: !0, color: `var(--ui-mrmc-pink)`, small: !0 }) : (0, r.jsx)(h, { id: k?.agent.id ?? `agent`, color: k?.team.tone, small: !0, busy: !0 }), (0, r.jsx)(`span`, { dir: `auto`, children: D.to === `you` ? `You` : k?.agent.name })] }) : `Reading…` })] }, `${D.id}:${O}`) : (0, r.jsxs)(`span`, { className: `ui-mrmc__idle`, children: [(0, r.jsx)(g, {}), `Waiting for mail`] }) }), (0, r.jsx)(`ul`, { className: `ui-mrmc__rows`, "aria-label": `Sorted last`, children: oe.map(e => { let t = S(e.to); return (0, r.jsxs)(`li`, { ref: W(`hub:${e.id}`), className: `ui-mrmc__row`, "data-new": G.current || void 0, ...Q(e), children: [(0, r.jsxs)(`span`, { className: `ui-mrmc__went`, dir: `auto`, children: [e.to === `you` ? (0, r.jsx)(h, { id: `you`, person: !0, color: `var(--ui-mrmc-pink)`, small: !0 }) : (0, r.jsx)(h, { id: t?.agent.id ?? `agent`, color: t?.team.tone, small: !0 }), (0, r.jsx)(`span`, { children: e.to === `you` ? `You` : t?.agent.name })] }), (0, r.jsx)(`span`, { className: `ui-mrmc__what`, dir: `auto`, title: e.subject, children: e.subject || `No subject` })] }, e.id); }) })] }), (0, r.jsxs)(`div`, { ref: L, className: `ui-mrmc__card`, "data-kind": `you`, children: [(0, r.jsxs)(`div`, { className: `ui-mrmc__head`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__icon`, "data-tone": `pink`, "aria-hidden": `true`, children: (0, r.jsx)(h, { id: `you`, person: !0 }) }), (0, r.jsxs)(`span`, { className: `ui-mrmc__who`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__name`, children: `You` }), (0, r.jsx)(`span`, { className: `ui-mrmc__role`, children: `When it isn’t sure` })] }), A.length ? (0, r.jsx)(`span`, { className: `ui-mrmc__pill`, "data-ask": ``, children: p(A.length) }) : null] }), (0, r.jsxs)(`ul`, { className: `ui-mrmc__rows`, "aria-label": `Asks you`, children: [A.length ? null : (0, r.jsxs)(`li`, { className: `ui-mrmc__none`, "data-well": ``, children: [(0, r.jsx)(_, {}), `Nothing for you`] }), A.slice(0, 2).map(e => _e(e, `you:${e.id}`))] })] })] }), (0, r.jsx)(`div`, { className: `ui-mrmc__board`, style: { "--n": Math.max(1, b.length) }, children: b.map(e => { let t = se(e.id), n = O === `routing` && k?.team.id === e.id; return (0, r.jsxs)(`section`, { ref: t => { t ? R.current.set(e.id, t) : R.current.delete(e.id); }, className: `ui-mrmc__lane`, style: { "--t": e.tone }, "aria-label": `${e.name}: ${p(j(e) + t.length)}`, children: [(0, r.jsxs)(`div`, { className: `ui-mrmc__lhead`, children: [(0, r.jsx)(`span`, { className: `ui-mrmc__marks`, "aria-hidden": `true`, children: e.agents.slice(0, 2).map(t => (0, r.jsx)(h, { id: t.id, color: e.tone, small: !0, busy: n && D?.to === t.id }, t.id)) }), (0, r.jsx)(`span`, { className: `ui-mrmc__lname`, dir: `auto`, title: e.name, children: e.name || `Team` }), (0, r.jsx)(`span`, { className: `ui-mrmc__n`, "data-pop": G.current && t.length > 0 || void 0, children: p(j(e) + t.length) }, t.length)] }), (0, r.jsxs)(`ul`, { className: `ui-mrmc__cards`, children: [t.length ? null : (0, r.jsxs)(`li`, { className: `ui-mrmc__empty`, children: [(0, r.jsx)(ne, {}), `Nothing yet`] }), t.map(t => { let n = S(t.to); return (0, r.jsxs)(`li`, { ref: W(`lane:${t.id}`), className: `ui-mrmc__mail`, "data-new": G.current || void 0, ...Q(t), children: [(0, r.jsxs)(`span`, { className: `ui-mrmc__mtop`, children: [$(t), (0, r.jsx)(`span`, { className: `ui-mrmc__msub`, dir: `auto`, title: t.subject, children: t.subject || `No subject` })] }), (0, r.jsx)(`span`, { className: `ui-mrmc__mfrom`, dir: `auto`, title: t.from, children: t.from || `Unknown sender` }), (0, r.jsxs)(`span`, { className: `ui-mrmc__foot`, children: [(0, r.jsxs)(`span`, { className: `ui-mrmc__by`, title: t.why ? `${n?.agent.name} · ${t.why}` : n?.agent.name, children: [(0, r.jsx)(h, { id: n?.agent.id ?? `agent`, color: e.tone, small: !0 }), (0, r.jsx)(`span`, { dir: `auto`, children: n?.agent.name || `Agent` })] }), t.at ? (0, r.jsxs)(`span`, { className: `ui-mrmc__kpi`, children: [(0, r.jsx)(v, {}), (0, r.jsx)(`span`, { dir: `auto`, children: t.at })] }) : null] })] }, t.id); })] })] }, e.id); }) }), (0, r.jsx)(`svg`, { className: `ui-mrmc__lines`, "data-top": ``, width: z.w, height: z.h, "aria-hidden": `true`, children: le.map(e => e.dots.map(([t, n], i) => (0, r.jsx)(`circle`, { cx: t, cy: n, r: 3.25, className: `ui-mrmc__dot`, "data-lit": K(e.key) || void 0 }, `${e.key}:${i}`))) })] }), Y ? (0, r.jsx)(`div`, { className: `ui-mrmc__scrim`, onClick: e => { e.target === e.currentTarget && Z(); }, children: (0, r.jsx)(`div`, { ref: he, tabIndex: -1, className: `ui-mrmc__modal`, role: `dialog`, "aria-modal": `true`, "aria-labelledby": ge, onKeyDown: e => { e.key === `Escape` && (e.stopPropagation(), Z()), e.key === `Tab` && (e.preventDefault(), me.current?.focus()); }, children: ye({ m: Y }) }) }) : null] }); }
var ie = `
.ui-mrmc {
  --ui-mrmc-card: #ffffff;
  --ui-mrmc-strong: var(--oz-ink, #000000);
  --ui-mrmc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-mrmc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-mrmc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-mrmc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-mrmc-edge: var(--oz-border, #efeeee);
  --ui-mrmc-board-line: var(--oz-border, #e9e9ec);
  --ui-mrmc-well: var(--oz-subtle, rgba(0, 0, 0, 0.04));
  --ui-mrmc-lane: var(--oz-subtle, #f4f4f5);
  --ui-mrmc-link: #83c7fe;
  --ui-mrmc-link-muted: rgba(0, 0, 0, 0.12);
  --ui-mrmc-accent: var(--oz-info, #0070d6);
  --ui-mrmc-accent-bg: rgba(0, 96, 226, 0.08);
  --ui-mrmc-glow: rgba(0, 96, 226, 0.45);
  --ui-mrmc-agent: rgba(0, 96, 226, 0.78);
  --ui-mrmc-blue: #0070d6;
  --ui-mrmc-pink: #e5488e;
  --ui-mrmc-amber: var(--oz-warning, #b25e00);
  --ui-mrmc-amber-bg: color-mix(in srgb, var(--oz-amber, #e8b000) 14%, transparent);
  --ui-mrmc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-mrmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-mrmc-lift: 0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 12px -4px rgba(0, 0, 0, 0.06);
  --ui-mrmc-ease: ${c};
  box-sizing: border-box;
  display: block;
  width: 100%;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mrmc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  container: ui-mrmc / inline-size;
}
.ui-mrmc *, .ui-mrmc *::before, .ui-mrmc *::after { box-sizing: border-box; }
.ui-mrmc__room { position: relative; display: grid; gap: 44px; width: 100%; }
.ui-mrmc ul { margin: 0; padding: 0; list-style: none; }
.ui-mrmc__sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The lines: gray, light blue while something runs along them, a light streak on its way ----- */
.ui-mrmc__lines { position: absolute; top: 0; left: 0; z-index: 0; overflow: visible; pointer-events: none; }
.ui-mrmc__lines[data-top] { z-index: 2; }
.ui-mrmc__line { fill: none; stroke: var(--ui-mrmc-link-muted); stroke-width: 1.5; stroke-linecap: round; transition: stroke 300ms ease; }
.ui-mrmc__lines [data-lit] .ui-mrmc__line { stroke: var(--ui-mrmc-link); }
.ui-mrmc__dot { fill: var(--oz-surface, var(--ui-mrmc-card)); stroke: var(--ui-mrmc-link-muted); stroke-width: 1.5; transition: stroke 300ms ease; }
.ui-mrmc__dot[data-lit] { stroke: var(--ui-mrmc-link); }
.ui-mrmc__light { filter: drop-shadow(0 0 1.5px var(--ui-mrmc-glow)); }
.ui-mrmc__streak { --d: 48px; fill: none; stroke: var(--ui-mrmc-accent); stroke-width: 2; stroke-dasharray: 3.4px calc(var(--len) + var(--d) * 2); stroke-dashoffset: calc(var(--d) - var(--shift)); opacity: 0; animation: ui-mrmc-streak 1000ms cubic-bezier(0.45, 0, 0.55, 1) both; }

/* ----- On top: three white cards in a row ----- */
.ui-mrmc__top { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr); align-items: stretch; gap: 32px; }
.ui-mrmc__card { display: grid; align-content: start; gap: 8px; min-width: 0; padding: 10px; border-radius: calc(var(--oz-radius-lg, 10px) + 4px); background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: var(--oz-shadow-card, 0 0 0 1px var(--ui-mrmc-edge), var(--ui-mrmc-lift)); }
.ui-mrmc__head { display: flex; align-items: center; gap: 9px; min-width: 0; height: 28px; margin-bottom: 2px; }
.ui-mrmc__icon { display: grid; flex: none; place-items: center; width: 28px; height: 28px; border-radius: 8px; background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: var(--ui-mrmc-shadow); color: var(--ui-mrmc-text); }
.ui-mrmc__icon > svg { width: 16px; height: 16px; }
/* The inbox and you: a tinted tile, the icon in its color */
.ui-mrmc__icon[data-tone] { background: color-mix(in srgb, var(--tone) 10%, transparent); box-shadow: none; color: var(--tone); }
.ui-mrmc__icon[data-tone="blue"] { --tone: var(--ui-mrmc-blue); }
.ui-mrmc__icon[data-tone="pink"] { --tone: var(--ui-mrmc-pink); }
.ui-mrmc__icon[data-tone] .ui-mrmc__mark > i { background: var(--tone); }
.ui-mrmc__who { display: grid; flex: 1; min-width: 0; }
.ui-mrmc__name { min-width: 0; overflow: hidden; color: var(--ui-mrmc-ink); font-size: 13px; font-weight: 500; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__role { min-width: 0; overflow: hidden; color: var(--ui-mrmc-muted); font-size: 11.5px; line-height: 14px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__pill, .ui-mrmc__status, .ui-mrmc__n { display: inline-flex; flex: none; align-items: center; justify-content: center; gap: 4px; min-width: 20px; height: 18px; padding: 0 6px; border-radius: calc(var(--oz-radius-sm, 5px) - 1px); background: var(--ui-mrmc-well); color: var(--ui-mrmc-muted); font-size: 11px; font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap; transition: background-color 300ms ease, color 300ms ease; }
.ui-mrmc__pill[data-ask] { background: var(--ui-mrmc-amber-bg); color: var(--ui-mrmc-amber); animation: ui-mrmc-swap 300ms var(--ui-mrmc-ease) both; }
.ui-mrmc__status[data-on] { background: var(--ui-mrmc-accent-bg); color: var(--ui-mrmc-accent); }
.ui-mrmc__spin { width: 11px; height: 11px; animation: ui-mrmc-spin 900ms linear infinite; }

/* The short lists in the inbox and in yours – fixed rows, so the cards keep their height */
.ui-mrmc__rows { display: grid; gap: 0; }
.ui-mrmc__card[data-kind="inbox"] .ui-mrmc__rows { min-height: 72px; align-content: start; }
.ui-mrmc__row { display: flex; align-items: center; gap: 8px; min-width: 0; height: 24px; padding: 0 2px; }
.ui-mrmc__row[data-new] { animation: ui-mrmc-in 380ms var(--ui-mrmc-ease) both; }
.ui-mrmc__none, .ui-mrmc__idle, .ui-mrmc__empty { gap: 7px; }
.ui-mrmc__none > svg, .ui-mrmc__idle > svg, .ui-mrmc__empty > svg { flex: none; width: 13px; height: 13px; }
.ui-mrmc__none, .ui-mrmc__idle { display: flex; align-items: center; height: 26px; padding: 0 2px; color: var(--ui-mrmc-faint); font-size: 12px; }
.ui-mrmc__subject { flex: 1; min-width: 0; overflow: hidden; color: var(--ui-mrmc-text); font-size: 12px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__at { flex: none; color: var(--ui-mrmc-faint); font-size: 11.5px; font-variant-numeric: tabular-nums; }
.ui-mrmc__none[data-well] { height: 30px; padding: 0 10px; border-radius: calc(var(--oz-radius, 7px) + 1px); background: var(--ui-mrmc-lane); }
.ui-mrmc__went > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-mrmc__went { display: inline-flex; flex: none; align-items: center; gap: 6px; max-width: 50%; overflow: hidden; color: var(--ui-mrmc-text); font-size: 12px; font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__what { flex: 1; min-width: 0; overflow: hidden; color: var(--ui-mrmc-muted); font-size: 12px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__card[data-kind="hub"] .ui-mrmc__row { padding: 0 9px; }
.ui-mrmc__logo { display: grid; flex: none; place-items: center; width: 16px; height: 16px; }
.ui-mrmc__logo > svg { width: 14px; height: 14px; }
.ui-mrmc__logo > i { width: 6px; height: 6px; border-radius: 50%; background: var(--ui-mrmc-faint); }

/* The dispatcher: what it's on right now, in a gray well */
.ui-mrmc__now { display: grid; align-items: center; min-width: 0; height: 30px; padding: 0 9px; overflow: hidden; border-radius: calc(var(--oz-radius, 7px) + 1px); background: var(--ui-mrmc-lane); }
.ui-mrmc__nowin { display: flex; align-items: center; gap: 8px; min-width: 0; animation: ui-mrmc-swap 320ms var(--ui-mrmc-ease) both; }
.ui-mrmc__idle { height: auto; padding: 0; }
.ui-mrmc__subject[data-busy] {
  background: linear-gradient(90deg, var(--ui-mrmc-ink) 0 40%, var(--ui-mrmc-faint) 50%, var(--ui-mrmc-ink) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-mrmc-shine 1100ms linear infinite;
}
.ui-mrmc__dest { display: inline-flex; flex: none; align-items: center; gap: 5px; max-width: 45%; color: var(--ui-mrmc-muted); font-size: 11.5px; white-space: nowrap; }
.ui-mrmc__dest > span { min-width: 0; overflow: hidden; color: var(--ui-mrmc-ink); font-weight: 500; text-overflow: ellipsis; }

/* ----- The board: a gray column per team, the sorted requests as cards ----- */
.ui-mrmc__board { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 16px; }
.ui-mrmc__lane { min-width: 0; height: 252px; padding: 4px; overflow: hidden; border-radius: calc(var(--oz-radius-lg, 10px) + 4px); background: var(--ui-mrmc-lane); -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 64px), transparent); mask-image: linear-gradient(180deg, #000 calc(100% - 64px), transparent); }
.ui-mrmc__lhead { display: grid; grid-template-columns: minmax(36px, 1fr) minmax(0, max-content) minmax(36px, 1fr); align-items: center; gap: 8px; height: 30px; padding: 0 6px 0 8px; color: var(--ui-mrmc-muted); font-size: 10.5px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; }
.ui-mrmc__lname { min-width: 0; max-width: 100%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__marks { display: flex; gap: 3px; }
.ui-mrmc__n { justify-self: end; letter-spacing: 0; background: rgba(0, 0, 0, 0.05); color: var(--ui-mrmc-muted); }
.ui-mrmc__lhead .ui-mrmc__n { min-width: 0; height: auto; padding: 0 3px; background: none; color: var(--ui-mrmc-faint); font-size: 10.5px; font-weight: 400; }
.ui-mrmc__n[data-pop] { animation: ui-mrmc-pop 420ms var(--ui-mrmc-ease) both; }
.ui-mrmc__cards { display: grid; gap: 4px; }
.ui-mrmc__empty { display: flex; align-items: center; justify-content: center; height: 60px; color: var(--ui-mrmc-faint); font-size: 12px; }
.ui-mrmc__mail { display: grid; gap: 1px; min-width: 0; padding: 9px 11px 8px 10px; border-radius: var(--oz-radius-lg, 10px); background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: 0 0 0 1px var(--ui-mrmc-board-line), 0 1px 2px rgba(0, 0, 0, 0.03); }
.ui-mrmc__mail[data-new] { animation: ui-mrmc-drop 460ms var(--ui-mrmc-ease) both; }
.ui-mrmc__mtop { display: flex; align-items: center; gap: 7px; min-width: 0; }
.ui-mrmc__msub { min-width: 0; overflow: hidden; color: var(--ui-mrmc-ink); font-size: 12.5px; font-weight: 500; line-height: 18px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__mfrom { min-width: 0; padding-left: 23px; overflow: hidden; color: var(--ui-mrmc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__foot { display: flex; align-items: center; gap: 10px; min-width: 0; margin-top: 7px; padding-left: 23px; color: var(--ui-mrmc-muted); font-size: 11.5px; line-height: 16px; white-space: nowrap; }
.ui-mrmc__by { display: flex; flex: 1; align-items: center; gap: 6px; min-width: 0; color: var(--ui-mrmc-text); }
.ui-mrmc__kpi > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-mrmc__kpi { display: inline-flex; flex: 0 1 auto; max-width: 50%; min-width: 0; overflow: hidden; align-items: center; gap: 4px; color: var(--ui-mrmc-faint); font-variant-numeric: tabular-nums; }
.ui-mrmc__kpi > svg { width: 11px; height: 11px; }
.ui-mrmc__by > span:not(.ui-mrmc__mark) { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Every request opens: a pointer, a soft hover, the ring by keyboard */
.ui-mrmc [data-hit] { cursor: pointer; transition: background-color 150ms ease, box-shadow 200ms ease; }
.ui-mrmc__row[data-hit] { margin: 0 -4px; padding: 0 6px; border-radius: 6px; }
.ui-mrmc__card[data-kind="hub"] .ui-mrmc__row[data-hit] { padding: 0 13px; }
.ui-mrmc__row[data-hit]:hover, .ui-mrmc__nowin[data-hit]:hover { background: var(--ui-mrmc-well); }
.ui-mrmc__nowin[data-hit] { margin: 0 -5px; padding: 3px 5px; border-radius: 6px; }
.ui-mrmc__mail[data-hit]:hover { box-shadow: 0 0 0 1px var(--ui-mrmc-board-line), 0 2px 8px -2px rgba(0, 0, 0, 0.08); }
.ui-mrmc__row[data-hit]:focus-visible, .ui-mrmc__nowin[data-hit]:focus-visible { outline: 2px solid var(--ui-mrmc-focus); outline-offset: -2px; }
.ui-mrmc__mail[data-hit]:focus-visible { outline: 2px solid var(--ui-mrmc-focus); outline-offset: 2px; }

/* ----- The window: over the mailroom only, landscape – what came in on the left, where it went on the right ----- */
.ui-mrmc__scrim { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 16px; border-radius: inherit; background: rgba(10, 10, 14, 0.1); animation: ui-mrmc-dim 200ms ease both; }
.ui-mrmc__modal { width: min(560px, 100%); max-height: 100%; overflow: auto; border-radius: calc(var(--oz-radius-lg, 10px) + 4px); background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: 0 0 0 1px var(--ui-mrmc-edge), 0 24px 56px -16px rgba(0, 0, 0, 0.3), 0 8px 20px -8px rgba(0, 0, 0, 0.12); outline: none; color: var(--ui-mrmc-text); animation: ui-mrmc-pop-in 260ms var(--ui-mrmc-ease) both; }
.ui-mrmc__sheet { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 16px; font-size: 12px; line-height: 18px; }
.ui-mrmc__intro { display: grid; align-content: start; justify-items: start; min-width: 0; }
/* The message on top, its facts below in two columns – who sent it, and where it went */
.ui-mrmc__facts { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: 24px; min-width: 0; padding: 0 2px; }
.ui-mrmc__x { position: absolute; top: 10px; right: 10px; display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--ui-mrmc-muted); cursor: pointer; transition: background-color 150ms ease, color 150ms ease; }
.ui-mrmc__x > svg { width: 12px; height: 12px; }
.ui-mrmc__x:hover { background: var(--ui-mrmc-well); color: var(--ui-mrmc-ink); }
.ui-mrmc__x:focus-visible { outline: 2px solid var(--ui-mrmc-focus); outline-offset: 2px; }
.ui-mrmc__tile { display: grid; place-items: center; width: 28px; height: 28px; margin-bottom: 10px; border-radius: 8px; background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: var(--ui-mrmc-shadow); color: var(--ui-mrmc-text); }
.ui-mrmc__tile > svg { width: 15px; height: 15px; }
/* The message itself sits in a soft gray well */
.ui-mrmc__msg { display: grid; justify-items: start; width: 100%; padding: 10px 12px 12px; border-radius: 10px; background: var(--ui-mrmc-well); }
.ui-mrmc__kicker { display: inline-flex; align-items: center; gap: 5px; color: var(--ui-mrmc-muted); font-size: 11.5px; line-height: 14px; }
.ui-mrmc__kicker > svg { width: 11px; height: 11px; }
.ui-mrmc__title { margin: 3px 0 0; color: var(--ui-mrmc-ink); font-size: 14px; font-weight: 500; line-height: 19px; overflow-wrap: anywhere; }
.ui-mrmc__body { margin: 4px 0 0; color: var(--ui-mrmc-muted); font-size: 12px; line-height: 17px; overflow-wrap: anywhere; }
.ui-mrmc__props { display: grid; grid-template-columns: 76px minmax(0, 1fr); align-items: center; width: 100%; margin: 0; }
.ui-mrmc__props dt { color: var(--ui-mrmc-muted); font-size: 12px; line-height: 24px; }
.ui-mrmc__props dd { display: flex; align-items: center; gap: 8px; min-width: 0; margin: 0; color: var(--ui-mrmc-text); font-size: 12px; line-height: 24px; }
.ui-mrmc__props dd > span:not(.ui-mrmc__mark):not(.ui-mrmc__logo):not(.ui-mrmc__swatch) { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__props dd > svg { flex: none; width: 12px; height: 12px; color: var(--ui-mrmc-muted); }
.ui-mrmc__props .ui-mrmc__logo { width: 12px; height: 12px; }
.ui-mrmc__props .ui-mrmc__logo > svg { width: 12px; height: 12px; }
.ui-mrmc__swatch { flex: none; width: 8px; height: 8px; margin: 0 2px; border-radius: 2.5px; background: var(--t); }
.ui-mrmc__rule { display: none; }

/* The marks */
.ui-mrmc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-mrmc__mark > i { border-radius: 0.5px; background: var(--c, var(--ui-mrmc-agent)); opacity: 0; }
.ui-mrmc__mark[data-person] > i { background: var(--c, var(--ui-mrmc-ink)); }
.ui-mrmc__mark > i[data-on] { opacity: 1; }
.ui-mrmc__mark[data-busy] > i[data-on] { animation: ui-mrmc-twinkle 1200ms ease-in-out infinite; }
.ui-mrmc__mark[data-small] { width: 12px; height: 12px; grid-template-columns: repeat(3, 2.5px); grid-auto-rows: 2.5px; gap: 1px; }

/* Narrow: everything stacked, the dispatcher first, no lines */
@container ui-mrmc (max-width: 640px) {
  .ui-mrmc__board { margin-top: -32px; }
  .ui-mrmc__lines { display: none; }
  .ui-mrmc__top, .ui-mrmc__board { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .ui-mrmc__card[data-kind="hub"] { order: -1; }
  .ui-mrmc__card[data-kind="inbox"] .ui-mrmc__rows { min-height: 0; }
  .ui-mrmc__lane { height: auto; max-height: 220px; }
  .ui-mrmc__scrim { align-items: start; padding: 12px; }
  /* A tall frame on a phone: the window follows the page as it scrolls, so it is always in view */
  .ui-mrmc__modal { position: sticky; top: 72px; max-height: none; }
  .ui-mrmc__sheet { grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 16px; }
  .ui-mrmc__facts { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .ui-mrmc__rule { display: block; height: 10px; }
}

@keyframes ui-mrmc-streak { 0% { stroke-dashoffset: calc(var(--d) - var(--shift)); opacity: 0; } 12% { opacity: var(--o); } 85% { opacity: var(--o); } 100% { stroke-dashoffset: calc(var(--len) * -1 - var(--shift)); opacity: 0; } }
@keyframes ui-mrmc-in { from { opacity: 0; filter: blur(3px); transform: translateY(-6px); } }
@keyframes ui-mrmc-drop { from { opacity: 0; filter: blur(3px); transform: translateY(-14px) scale(0.98); } }
@keyframes ui-mrmc-swap { from { opacity: 0; filter: blur(3px); transform: translateY(4px); } }
@keyframes ui-mrmc-pop { 0% { transform: scale(1); } 45% { transform: scale(1.2); } 100% { transform: scale(1); } }
@keyframes ui-mrmc-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-mrmc-pop-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-mrmc-dim { from { opacity: 0; } }
@keyframes ui-mrmc-spin { to { transform: rotate(360deg); } }
@keyframes ui-mrmc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

@media (prefers-reduced-motion: reduce) {
  .ui-mrmc *, .ui-mrmc *::before, .ui-mrmc *::after { animation: none !important; transition: none !important; }
  .ui-mrmc__light { display: none; }
  .ui-mrmc__subject[data-busy] { background: none; color: inherit; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mrmc {
  --ui-mrmc-card: #1c1c1f;
  --ui-mrmc-strong: var(--oz-ink, #ffffff);
  --ui-mrmc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-mrmc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-mrmc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-mrmc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-mrmc-edge: var(--oz-border, rgba(255, 255, 255, 0.08));
  --ui-mrmc-board-line: var(--oz-border, #2c2c31);
  --ui-mrmc-well: var(--oz-subtle, rgba(255, 255, 255, 0.06));
  --ui-mrmc-lane: var(--oz-subtle, #161618);
  --ui-mrmc-link: var(--oz-info, #4fb0fe);
  --ui-mrmc-link-muted: rgba(255, 255, 255, 0.16);
  --ui-mrmc-accent: var(--oz-info, #4fb0fe);
  --ui-mrmc-accent-bg: color-mix(in srgb, var(--oz-blue, #4fb0fe) 16%, transparent);
  --ui-mrmc-glow: color-mix(in srgb, var(--oz-blue, #4fb0fe) 50%, transparent);
  --ui-mrmc-agent: rgba(77, 141, 255, 0.85);
  --ui-mrmc-blue: #4d8dff;
  --ui-mrmc-pink: #f06aa6;
  --ui-mrmc-amber: #f3a35a;
  --ui-mrmc-amber-bg: rgba(243, 163, 90, 0.14);
  --ui-mrmc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-mrmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-mrmc-lift: 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;
export { y as render };
