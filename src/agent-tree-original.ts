// @ts-nocheck
// Generated from the supplied bundle; public props are typed in wrapper component.
"use client";
import * as I from 'react';
import * as L from 'react/jsx-runtime';
var Bi = {
    queued: `Queued`,
    running: `Running`,
    waiting: `Needs you`,
    done: `Done`,
    failed: `Failed`,
    stopped: `Stopped`
};
var Vi = e => e > 0 && e < .005 ? `<$0.01` : `$${e < 10 ? e.toFixed(2) : Math.round(e).toLocaleString(`en-US`)}`;
var Hi = new Intl.NumberFormat(`en-US`);
var Ui = e => {
    let t = Math.max(0, Math.round(e / 1e3));
    if (t < 60)
        return `${t}s`;
    let n = Math.floor(t / 60);
    if (n < 60)
        return `${n}m ${String(t % 60).padStart(2, `0`)}s`;
    let r = Math.floor(n / 60);
    return r < 24 ? `${r}h ${String(n % 60).padStart(2, `0`)}m` : `${Math.floor(r / 24)}d ${r % 24}h`;
};
var Wi = e => e.split(/\s+/).map(e => Array.from(e.replace(/^[^\p{L}\p{N}]+/u, ``))[0]).filter(Boolean).slice(0, 2).join(``).toUpperCase();
var Gi = e => [e, ...(e.children ?? []).flatMap(Gi)];
var Ki = e => (e.cost ?? 0) + (e.children ?? []).reduce((e, t) => e + Ki(t), 0);
var qi = () => typeof window < `u` && window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
var Ji = (e, t) => {
    let n = 0, r = 0, i = e;
    for (; i && i !== t;)
        n += i.offsetLeft,
            r += i.offsetTop,
            i = i.offsetParent;
    return {
        x: n,
        y: r,
        w: e.offsetWidth,
        h: e.offsetHeight
    };
};
var Yi = () => (0,
    L.jsxs)(`svg`, {
    width: `14`,
    height: `14`,
    viewBox: `0 0 14 14`,
    "aria-hidden": `true`,
    children: [(0,
            L.jsx)(`path`, {
            d: `M7 1.2c.4 2.9 1.9 4.4 4.8 4.8-2.9.4-4.4 1.9-4.8 4.8C6.6 7.9 5.1 6.4 2.2 6 5.1 5.6 6.6 4.1 7 1.2Z`,
            fill: `currentColor`
        }), (0,
            L.jsx)(`circle`, {
            cx: `11.6`,
            cy: `11.4`,
            r: `1.1`,
            fill: `currentColor`,
            opacity: `0.55`
        })]
});
var Xi = ({ status: e }) => e === `running` ? (0,
    L.jsxs)(`svg`, {
    className: `ui-agtc__spin`,
    width: `12`,
    height: `12`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: [(0,
            L.jsx)(`circle`, {
            cx: `12`,
            cy: `12`,
            r: `8.5`,
            stroke: `currentColor`,
            strokeOpacity: `0.25`,
            strokeWidth: `2.5`
        }), (0,
            L.jsx)(`path`, {
            d: `M12 3.5A8.5 8.5 0 0 1 20.5 12`,
            stroke: `currentColor`,
            strokeLinecap: `round`,
            strokeWidth: `2.5`
        })]
}) : e === `done` ? (0,
    L.jsx)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: (0,
        L.jsx)(`path`, {
        d: `M5 14L8.5 17.5L19 6.5`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `2.4`
    })
}) : e === `failed` ? (0,
    L.jsxs)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: [(0,
            L.jsx)(`path`, {
            d: `M13.9248 21H10.0752C5.44476 21 3.12955 21 2.27636 19.4939C1.42317 17.9879 2.60736 15.9914 4.97574 11.9985L6.90057 8.75333C9.17559 4.91778 10.3131 3 12 3C13.6869 3 14.8244 4.91777 17.0994 8.75332L19.0243 11.9985C21.3926 15.9914 22.5768 17.9879 21.7236 19.4939C20.8704 21 18.5552 21 13.9248 21Z`,
            stroke: `currentColor`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            strokeWidth: `2`
        }), (0,
            L.jsx)(`path`, {
            d: `M12 9V13`,
            stroke: `currentColor`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            strokeWidth: `2.2`
        }), (0,
            L.jsx)(`path`, {
            d: `M12 16.8V17`,
            stroke: `currentColor`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            strokeWidth: `2.6`
        })]
}) : e === `waiting` ? (0,
    L.jsxs)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: [(0,
            L.jsx)(`path`, {
            d: `M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z`,
            stroke: `currentColor`,
            strokeWidth: `2`
        }), (0,
            L.jsx)(`path`, {
            d: `M12 7.5V12L14.5 14.5`,
            stroke: `currentColor`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            strokeWidth: `2`
        })]
}) : e === `stopped` ? (0,
    L.jsx)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: (0,
        L.jsx)(`rect`, {
        x: `6`,
        y: `6`,
        width: `12`,
        height: `12`,
        rx: `2.5`,
        stroke: `currentColor`,
        strokeWidth: `2.2`
    })
}) : (0,
    L.jsx)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: (0,
        L.jsx)(`circle`, {
        cx: `12`,
        cy: `12`,
        r: `3.5`,
        fill: `currentColor`
    })
});
var Zi = () => (0,
    L.jsx)(`svg`, {
    width: `12`,
    height: `12`,
    viewBox: `0 0 24 24`,
    fill: `none`,
    "aria-hidden": `true`,
    children: (0,
        L.jsx)(`path`, {
        d: `M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.8`
    })
});
var Qi = 280;
var $i = 420;
var ea = 60;
var ta = `cubic-bezier(0.32, 0.72, 0.24, 1)`;
var na = e => [e, ...e.kids.flatMap(na)];
var ra = e => Math.max(0, ...e.kids.map(e => ra(e) + 1));
var B = {
    subs: new Set,
    id: 0
};
var V = e => {
    let [t, n] = (0,
        I.useState)(() => Date.now());
    return (0,
        I.useEffect)(() => {
        if (!e)
            return;
        let t = () => n(Date.now());
        return t(),
            B.subs.add(t),
            B.id ||= window.setInterval(() => B.subs.forEach(e => e()), 1e3),
            () => {
                B.subs.delete(t),
                    B.subs.size || (window.clearInterval(B.id),
                        B.id = 0);
            };
    }, [e]),
        t;
};
var ia = ({ since: e, until: t, now: n }) => {
    let r = V(t === void 0 && n === void 0);
    return (0,
        L.jsx)(L.Fragment, {
        children: Ui((t ?? n ?? r) - e)
    });
};
function aa({ root: e, beside: t, top: n, collapsed: r, defaultCollapsed: i = [], onCollapsedChange: a, onSelect: o, selected: s, onResolve: c, now: l, formatCost: u = Vi, title: d = `Agents`, className: f }) {
    let p = (0,
        I.useRef)(null), [m, h] = (0,
        I.useState)(i), g = r ?? m, _ = e => {
        let t = g.includes(e) ? g.filter(t => t !== e) : [...g, e];
        h(t),
            a?.(t);
    }, [v, y] = (0,
        I.useState)(null), b = (0,
        I.useRef)(null);
    (0,
        I.useEffect)(() => {
        if (!v)
            return;
        let e = e => {
            b.current?.contains(e.target) || y(null);
        };
        return document.addEventListener(`pointerdown`, e),
            () => document.removeEventListener(`pointerdown`, e);
    }, [v]);
    let x = [...Gi(e), ...t ? Gi(t) : []], S = s && s !== e.id ? x.find(e => e.id === s) : void 0, C = S ? new Set(Gi(S).map(e => e.id)) : null, [ee, w] = (0,
        I.useState)(null), T = e => ({
        agent: e,
        kids: g.includes(e.id) ? [] : (e.children ?? []).map(T)
    }), te = T(e), E = new Set(na(te).map(e => e.agent.id)), [D, ne] = (0,
        I.useState)([]), re = D.filter(e => !E.has(e.shown.agent.id)), ie = e => {
        let t = e.kids.map(ie);
        return re.filter(t => t.parent === e.agent.id).sort((e, t) => e.index - t.index).forEach(e => t.splice(Math.min(e.index, t.length), 0, e.shown)),
            {
                ...e,
                kids: t
            };
    }, O = ie(te), k = na(O), A = !ee || ee.w >= Math.max(560, O.kids.reduce((e, t) => e + ee.card + ee.indent * Math.max(1, ra(t)), 0) + Math.max(0, O.kids.length - 1) * 8), j = (0,
        I.useRef)(new Map), ae = (0,
        I.useRef)(!1), oe = 0;
    for (let e of k)
        e.leaving !== void 0 || j.current.has(e.agent.id) || j.current.set(e.agent.id, e === O ? 0 : (ae.current ? 160 : 200) + Math.min(oe++, 12) * ea);
    let se = (0,
        I.useRef)(new Map), [ce, le] = (0,
        I.useState)([]), [M, ue] = (0,
        I.useState)({
        w: 0,
        h: 0
    }), de = (0,
        I.useRef)({
        links: ``,
        w: 0,
        h: 0
    }), fe = (0,
        I.useRef)(new Map), pe = JSON.stringify([A, g, k.map(e => [e.agent.id, e.agent.status, e.leaving ?? ``, e.kids.map(e => e.agent.id)]), t ? [t.id, t.status] : null]), me = () => {
        let n = p.current;
        if (!n)
            return;
        let r = n.getBoundingClientRect(), i = n.offsetWidth ? r.width / n.offsetWidth : 1, a = e => {
            let t = e.getBoundingClientRect();
            return {
                x: (t.left - r.left) / i,
                y: (t.top - r.top) / i,
                w: t.width / i,
                h: t.height / i
            };
        }, o = [], s = n.querySelector(`:scope > .ui-agtc__level`), c = s ? a(s).y : null, l = t ? se.current.get(t.id) : void 0, u = l ? a(l).y + a(l).h : 0, d = (e, t) => {
            let n = se.current.get(e.agent.id);
            for (let r of e.kids) {
                let i = se.current.get(r.agent.id);
                if (n && i) {
                    let s = a(n), l = a(i), d = r.agent.status === `queued` || r.agent.status === `stopped`, f = {
                        id: `${e.agent.id}>${r.agent.id}`,
                        muted: d,
                        leaving: r.leaving,
                        enter: j.current.get(r.agent.id) ?? 0
                    };
                    if (A && t === 0) {
                        let t = s.x + s.w / 2, n = s.y + s.h, i = l.x + l.w / 2, a = l.y, p = Math.max(n, u), m = Math.round(p + ((c ?? a) - p) / 2), h = i - t, g = Math.max(0, Math.min(8, Math.abs(h) / 2, (a - m) / 2)), _ = Math.sign(h), v = Math.max(0, Math.min(8, Math.abs(h) / 2 - g, (m - n) / 2)), y = d ? `M${t + _ * v} ${m}` : `M${t} ${n}V${m - v}Q${t} ${m} ${t + _ * v} ${m}`, b = Math.abs(h) < 12 ? `${d ? `M${t} ${m}` : `M${t} ${n}V${m}`}V${a}` : `${y}H${i - _ * g}Q${i} ${m} ${i} ${m + g}V${a}`;
                        o.push({
                            ...f,
                            d: b,
                            dot: [t, n]
                        });
                        let x = `${e.agent.id}>stem`, S = o.find(e => e.id === x);
                        S ? (S.muted = S.muted && d,
                            S.leaving = S.leaving === void 0 || r.leaving === void 0 ? void 0 : Math.max(S.leaving, r.leaving),
                            S.enter = Math.min(S.enter, f.enter)) : o.push({
                            id: x,
                            d: `M${t} ${n}V${m}`,
                            dot: [t, n],
                            muted: d,
                            leaving: r.leaving,
                            enter: f.enter
                        });
                    }
                    else {
                        let e = s.x + 21, t = s.y + s.h, n = l.x, r = l.y + 20, i = Math.max(0, Math.min(8, (n - e) / 2, (r - t) / 2)), a = n - e < 2 ? `M${e} ${t}V${l.y}` : `M${e} ${t}V${r - i}Q${e} ${r} ${e + i} ${r}H${n}`;
                        o.push({
                            ...f,
                            d: a,
                            dot: [e, t]
                        });
                    }
                }
                d(r, t + 1);
            }
        };
        d(O, 0);
        let f = se.current.get(e.id), m = t ? se.current.get(t.id) : void 0;
        if (f && m) {
            let e = a(f), n = a(m), r = t.status === `queued` || t.status === `stopped`;
            if (n.x > e.x + e.w) {
                let t = Math.round(e.y + Math.min(e.h, n.h) / 2);
                o.push({
                    id: `beside`,
                    d: `M${e.x + e.w} ${t}H${n.x}`,
                    dot: [e.x + e.w, t],
                    muted: r,
                    enter: 0,
                    dashed: !0
                });
            }
            else {
                let t = e.x + 21, i = e.y + e.h, a = n.y + 20, s = Math.max(0, Math.min(8, (n.x - t) / 2, (a - i) / 2));
                o.push({
                    id: `beside`,
                    d: `M${t} ${i}V${a - s}Q${t} ${a} ${t + s} ${a}H${n.x}`,
                    dot: [t, i],
                    muted: r,
                    enter: 0,
                    dashed: !0
                });
            }
        }
        for (let e of [...fe.current.keys()])
            o.some(t => t.id === e) || fe.current.delete(e);
        let h = JSON.stringify(o);
        h !== de.current.links && (de.current.links = h,
            le(o));
        let g = [...se.current.values()].map(a), _ = Math.ceil(Math.max(n.clientWidth, ...g.map(e => e.x + e.w))), v = Math.ceil(Math.max(n.clientHeight, ...g.map(e => e.y + e.h)));
        (_ !== de.current.w || v !== de.current.h) && (de.current.w = _,
            de.current.h = v,
            ue({
                w: _,
                h: v
            }));
    }, he = (0,
        I.useRef)(me);
    he.current = me;
    let N = (0,
        I.useRef)(0), P = (0,
        I.useRef)(0), ge = e => {
        if (N.current = Math.max(N.current, performance.now() + e),
            P.current)
            return;
        let t = () => {
            he.current(),
                P.current = performance.now() < N.current ? requestAnimationFrame(t) : 0;
        };
        P.current = requestAnimationFrame(t);
    };
    (0,
        I.useEffect)(() => () => {
        cancelAnimationFrame(P.current),
            P.current = 0;
    }, []);
    let _e = (0,
        I.useRef)(0), ve = (0,
        I.useRef)(new WeakMap), ye = (0,
        I.useRef)(new Set), be = (0,
        I.useRef)(null), xe = e => {
        let t = e.parentElement, n = e.offsetHeight, r = ve.current.get(e);
        if (ve.current.set(e, n),
            !t || r === void 0 || Math.abs(r - n) < .5 || qi())
            return;
        let i = t.getAnimations(), a = i.length ? t.offsetHeight : r;
        i.forEach(e => e.cancel());
        let o = `inset(-12px -12px 0 -12px)`;
        t.animate([{
                height: `${a}px`,
                clipPath: o
            }, {
                height: `${n}px`,
                clipPath: o
            }], {
            duration: $i,
            easing: ta
        }),
            _e.current = performance.now() + $i,
            ge(460);
    }, Se = (e, t) => {
        e && (ae.current && F.current.has(t) && !ve.current.has(e) && ve.current.set(e, 0),
            ye.current.add(e),
            typeof ResizeObserver < `u` && (be.current ??= new ResizeObserver(e => e.forEach(e => xe(e.target))),
                be.current.observe(e)));
    };
    (0,
        I.useLayoutEffect)(() => {
        for (let e of ye.current)
            e.isConnected ? xe(e) : (ye.current.delete(e),
                be.current?.unobserve(e));
    }),
        (0,
            I.useEffect)(() => () => be.current?.disconnect(), []);
    let F = (0,
        I.useRef)(new Map);
    (0,
        I.useLayoutEffect)(() => {
        let e = p.current;
        if (!e)
            return;
        let t = !1;
        for (let [n, r] of se.current) {
            let i = Ji(r, e), a = F.current.get(n), o = a ? Math.max(Math.abs(a.x - i.x), Math.abs(a.y - i.y)) : 0;
            a && o > .5 && !(performance.now() < _e.current && o < 40) && !qi() && (r.animate([{
                    translate: `${a.x - i.x}px ${a.y - i.y}px`
                }, {
                    translate: `0px 0px`
                }], {
                duration: $i,
                easing: ta
            }),
                t = !0),
                F.current.set(n, i);
        }
        for (let e of [...F.current.keys()])
            se.current.has(e) || F.current.delete(e);
        t && ge(460);
    });
    let Ce = (0,
        I.useRef)(null);
    (0,
        I.useLayoutEffect)(() => {
        let t = Ce.current;
        Ce.current = te,
            ae.current = !0;
        for (let e of [...j.current.keys()])
            k.some(t => t.agent.id === e && t.leaving === void 0) || j.current.delete(e);
        if (!t || qi())
            return;
        let n = [], r = e => e.kids.forEach((t, i) => {
            E.has(t.agent.id) ? r(t) : n.push({
                shown: t,
                parent: e.agent.id,
                index: i
            });
        });
        if (r(t),
            !n.length)
            return;
        let i = n.flatMap(e => na(e.shown)).reverse(), a = new Map(i.map((e, t) => [e.agent.id, t * ea])), o = e => ({
            ...e,
            leaving: a.get(e.agent.id) ?? 0,
            kids: e.kids.map(o)
        }), s = n.filter(t => E.has(t.parent) || t.parent === e.id).map(e => ({
            ...e,
            shown: o(e.shown)
        })), c = new Set(s.map(e => e.shown.agent.id));
        ne(e => [...e.filter(e => !c.has(e.shown.agent.id)), ...s]);
        let l = Qi + (i.length - 1) * ea;
        window.setTimeout(() => ne(e => e.filter(e => !c.has(e.shown.agent.id))), l + 30),
            ge(l + $i + 60);
    }),
        (0,
            I.useLayoutEffect)(() => {
            me(),
                ge(900 + Math.min(oe, 12) * ea);
        }, [pe]),
        (0,
            I.useLayoutEffect)(() => {
            let e = p.current;
            if (!e)
                return;
            let t = new ResizeObserver(() => {
                let t = getComputedStyle(e);
                w({
                    w: e.offsetWidth,
                    card: parseFloat(t.getPropertyValue(`--ui-agtc-card-w`)) || 216,
                    indent: parseFloat(t.getPropertyValue(`--ui-agtc-indent`)) || 32
                }),
                    he.current();
            });
            return t.observe(e),
                () => t.disconnect();
        }, []);
    let we = Date.now();
    for (let e of ce)
        fe.current.has(e.id) || fe.current.set(e.id, we);
    let Te = new Set(ce.filter(e => we - fe.current.get(e.id) < 700 + e.enter).map(e => e.id)), Ee = (e, t) => {
        let n = e.agent, r = n.children ?? [], i = g.includes(n.id), a = r.length ? Ki(n) : n.cost ?? 0, c = n.ended ?? (n.status === `running` || n.status === `waiting` ? void 0 : n.started), d = i ? Gi(n).length - 1 : 0, f = e.leaving !== void 0;
        return (0,
            L.jsxs)(`div`, {
            className: `ui-agtc__node`,
            "data-status": n.status,
            "data-depth": t,
            "data-leaving": f ? `` : void 0,
            "aria-hidden": f || void 0,
            style: {
                animationDelay: `${f ? e.leaving : j.current.get(n.id) ?? 0}ms`
            },
            ref: e => {
                e ? se.current.set(n.id, e) : se.current.delete(n.id);
            },
            onClick: o && !f ? () => o(n) : void 0,
            tabIndex: o && !f ? 0 : void 0,
            onKeyDown: o ? e => {
                e.target === e.currentTarget && (e.key === `Enter` || e.key === ` `) && (e.preventDefault(),
                    o(n));
            }
                : void 0,
            "data-clickable": o ? `` : void 0,
            "data-kept": C?.has(n.id) ? `` : void 0,
            "aria-current": s === n.id ? `true` : void 0,
            children: [(0,
                    L.jsxs)(`div`, {
                    className: `ui-agtc__top`,
                    children: [(0,
                            L.jsx)(`span`, {
                            className: `ui-agtc__avatar`,
                            "data-logo": n.avatar ? `` : void 0,
                            children: n.avatar ?? Wi(n.name)
                        }), (0,
                            L.jsxs)(`span`, {
                            className: `ui-agtc__who`,
                            children: [(0,
                                    L.jsx)(`span`, {
                                    className: `ui-agtc__name`,
                                    dir: `auto`,
                                    title: n.name,
                                    children: n.name
                                }), n.model && (0,
                                    L.jsx)(`span`, {
                                    className: `ui-agtc__model`,
                                    title: n.model,
                                    children: n.model
                                })]
                        }), (0,
                            L.jsxs)(`span`, {
                            className: `ui-agtc__status`,
                            "data-status": n.status,
                            children: [(0,
                                    L.jsx)(Xi, {
                                    status: n.status
                                }), Bi[n.status]]
                        })]
                }), n.task || n.tools?.length ? (0,
                    L.jsxs)(`p`, {
                    className: `ui-agtc__task`,
                    dir: `auto`,
                    title: n.task,
                    children: [n.tools && n.tools.length > 0 && (0,
                            L.jsxs)(`span`, {
                            className: `ui-agtc__tools`,
                            "aria-hidden": `true`,
                            children: [(n.tools.length > 4 ? n.tools.slice(0, 3) : n.tools).map((e, t) => (0,
                                    L.jsx)(`span`, {
                                    className: `ui-agtc__tool`,
                                    children: e
                                }, t)), n.tools.length > 4 && (0,
                                    L.jsxs)(`span`, {
                                    className: `ui-agtc__tool ui-agtc__tool--more`,
                                    children: [`+`, n.tools.length - 3]
                                })]
                        }), n.task]
                }) : null, n.extra && (0,
                    L.jsx)(`div`, {
                    className: `ui-agtc__extra`,
                    children: (0,
                        L.jsx)(`div`, {
                        className: `ui-agtc__extra-in`,
                        ref: e => Se(e, n.id),
                        children: n.extra
                    })
                }), (0,
                    L.jsxs)(`div`, {
                    className: `ui-agtc__meta`,
                    children: [(0,
                            L.jsxs)(`span`, {
                            className: `ui-agtc__cost`,
                            title: r.length ? `This branch, with its sub-agents` : void 0,
                            children: [(0,
                                    L.jsx)(`span`, {
                                    className: `ui-agtc__amount`,
                                    "data-live": Gi(n).some(e => e.status === `running`) ? `` : void 0,
                                    children: u(a)
                                }), n.started ? (0,
                                    L.jsxs)(`span`, {
                                    className: `ui-agtc__time`,
                                    children: [` · `, (0,
                                            L.jsx)(ia, {
                                            since: n.started,
                                            until: c,
                                            now: l
                                        })]
                                }) : null]
                        }), r.length > 0 && (0,
                            L.jsxs)(`button`, {
                            type: `button`,
                            className: `ui-agtc__fold`,
                            "aria-expanded": !i,
                            "aria-label": i ? `Show ${d} sub-agents of ${n.name}` : `Fold the sub-agents of ${n.name}`,
                            tabIndex: f ? -1 : void 0,
                            onClick: e => {
                                e.stopPropagation(),
                                    _(n.id);
                            },
                            children: [i ? `+${d}` : r.length, (0,
                                    L.jsx)(Zi, {})]
                        })]
                })]
        });
    }, De = (e, t) => (0,
        L.jsxs)(`div`, {
        className: `ui-agtc__hang`,
        style: t === 1 ? {
            "--ui-agtc-col": Math.max(1, ra(e))
        } : void 0,
        role: `treeitem`,
        "aria-expanded": e.agent.children?.length ? !g.includes(e.agent.id) : void 0,
        "aria-label": `${e.agent.name}: ${Bi[e.agent.status]}`,
        children: [Ee(e, t), e.kids.length > 0 && (0,
                L.jsx)(`div`, {
                className: `ui-agtc__below`,
                role: `group`,
                children: e.kids.map(e => De(e, t + 1))
            })]
    }, e.agent.id), Oe = (e, t) => Math.max(t, ...e.kids.map(e => Oe(e, t + 1))), ke = Oe(O, 0), Ae = Ki(e), je = x.filter(e => e.status === `running`).length, Me = x.filter(e => e.status === `waiting`).length, Ne = x.filter(e => e.status === `failed`).length, Pe = v ? x.filter(e => e.status === v) : [], Fe = (e, t) => {
        c?.(e, t),
            Pe.length <= 1 && y(null);
    }, Ie = new Map;
    for (let e of ce) {
        let t = e.dot.join(`,`), n = Ie.get(t), r = e.leaving;
        n ? Ie.set(t, {
            at: n.at,
            muted: n.muted && e.muted,
            leaving: n.leaving === void 0 || r === void 0 ? void 0 : Math.max(n.leaving, r)
        }) : Ie.set(t, {
            at: e.dot,
            muted: e.muted,
            leaving: r
        });
    }
    return (0,
        L.jsxs)(`div`, {
        className: [`ui-agtc`, f].filter(Boolean).join(` `),
        "data-wide": A ? `` : void 0,
        "data-picking": C ? `` : void 0,
        children: [(0,
                L.jsx)(`style`, {
                href: `ui-agent-tree-clean`,
                precedence: `default`,
                children: oa
            }), (0,
                L.jsxs)(`header`, {
                ref: b,
                className: `ui-agtc__bar`,
                children: [(0,
                        L.jsx)(`span`, {
                        className: `ui-agtc__spark`,
                        children: (0,
                            L.jsx)(Yi, {})
                    }), (0,
                        L.jsx)(`span`, {
                        className: `ui-agtc__title`,
                        dir: `auto`,
                        title: d,
                        children: d
                    }), (0,
                        L.jsxs)(`span`, {
                        className: `ui-agtc__sum`,
                        "aria-live": `polite`,
                        children: [(0,
                                L.jsx)(`span`, {
                                children: x.length === 1 ? `1 agent` : `${Hi.format(x.length)} agents`
                            }), je > 0 && (0,
                                L.jsxs)(`span`, {
                                className: `ui-agtc__sum-run`,
                                children: [Hi.format(je), ` running`]
                            }), Me > 0 && (0,
                                L.jsxs)(`button`, {
                                type: `button`,
                                className: `ui-agtc__sum-btn`,
                                "data-kind": `waiting`,
                                "aria-expanded": v === `waiting`,
                                "aria-haspopup": `dialog`,
                                onClick: () => y(e => e === `waiting` ? null : `waiting`),
                                children: [Hi.format(Me), ` needs you`, (0,
                                        L.jsx)(Zi, {})]
                            }), Ne > 0 && (0,
                                L.jsxs)(`button`, {
                                type: `button`,
                                className: `ui-agtc__sum-btn`,
                                "data-kind": `failed`,
                                "aria-expanded": v === `failed`,
                                "aria-haspopup": `dialog`,
                                onClick: () => y(e => e === `failed` ? null : `failed`),
                                children: [Hi.format(Ne), ` failed`, (0,
                                        L.jsx)(Zi, {})]
                            }), (0,
                                L.jsx)(`span`, {
                                className: `ui-agtc__sum-cost`,
                                children: (0,
                                    L.jsx)(`span`, {
                                    className: `ui-agtc__amount`,
                                    "data-live": je > 0 ? `` : void 0,
                                    children: u(Ae)
                                })
                            })]
                    }), v && Pe.length > 0 && (0,
                        L.jsx)(`div`, {
                        className: `ui-agtc__pop`,
                        role: `dialog`,
                        "aria-label": v === `waiting` ? `Agents that need you` : `Agents that failed`,
                        onKeyDown: e => e.key === `Escape` && y(null),
                        children: Pe.map((e, t) => (0,
                            L.jsxs)(`div`, {
                            className: `ui-agtc__pop-item`,
                            children: [(0,
                                    L.jsxs)(`span`, {
                                    className: `ui-agtc__pop-head`,
                                    children: [(0,
                                            L.jsx)(`span`, {
                                            className: `ui-agtc__status`,
                                            "data-status": e.status,
                                            children: (0,
                                                L.jsx)(Xi, {
                                                status: e.status
                                            })
                                        }), (0,
                                            L.jsx)(`span`, {
                                            className: `ui-agtc__pop-name`,
                                            dir: `auto`,
                                            children: e.name
                                        }), (0,
                                            L.jsx)(`span`, {
                                            className: `ui-agtc__pop-task`,
                                            dir: `auto`,
                                            children: e.task
                                        })]
                                }), (v === `waiting` ? e.ask : e.error) && (0,
                                    L.jsx)(`span`, {
                                    className: `ui-agtc__pop-text`,
                                    dir: `auto`,
                                    children: v === `waiting` ? e.ask : e.error
                                }), (0,
                                    L.jsxs)(`span`, {
                                    className: `ui-agtc__pop-actions`,
                                    children: [(0,
                                            L.jsx)(`button`, {
                                            type: `button`,
                                            className: `ui-agtc__btn`,
                                            onClick: () => Fe(e, v === `waiting` ? `reject` : `dismiss`),
                                            children: v === `waiting` ? `Reject` : `Dismiss`
                                        }), (0,
                                            L.jsx)(`button`, {
                                            type: `button`,
                                            className: `ui-agtc__btn ui-agtc__btn--primary`,
                                            autoFocus: t === 0,
                                            onClick: () => Fe(e, v === `waiting` ? `approve` : `retry`),
                                            children: v === `waiting` ? `Approve` : `Retry`
                                        })]
                                })]
                        }, e.id))
                    })]
            }), n && (0,
                L.jsx)(`div`, {
                className: `ui-agtc__lead`,
                children: n
            }), (0,
                L.jsxs)(`div`, {
                ref: p,
                className: `ui-agtc__tree`,
                role: `tree`,
                "aria-label": d,
                style: {
                    "--ui-agtc-depth": ke
                },
                children: [(0,
                        L.jsx)(`svg`, {
                        className: `ui-agtc__links`,
                        width: M.w,
                        height: M.h,
                        "aria-hidden": `true`,
                        children: ce.map(e => (0,
                            L.jsx)(`g`, {
                            "data-dashed": e.dashed ? `` : void 0,
                            "data-muted": e.muted ? `` : void 0,
                            "data-fresh": Te.has(e.id) && e.leaving === void 0 && !qi() ? `` : void 0,
                            "data-leaving": e.leaving === void 0 ? void 0 : ``,
                            children: (0,
                                L.jsx)(`path`, {
                                d: e.d,
                                pathLength: e.dashed ? void 0 : 1,
                                className: `ui-agtc__link`,
                                style: {
                                    animationDelay: `${e.leaving === void 0 ? Math.max(0, e.enter - 160) : e.leaving}ms`
                                }
                            })
                        }, e.id))
                    }), (0,
                        L.jsxs)(`div`, {
                        className: `ui-agtc__root`,
                        "data-beside": t ? `` : void 0,
                        role: `treeitem`,
                        "aria-expanded": e.children?.length ? !g.includes(e.id) : void 0,
                        "aria-label": `${e.name}: ${Bi[e.status]}`,
                        children: [Ee(O, 0), t && (0,
                                L.jsx)(`div`, {
                                className: `ui-agtc__beside`,
                                role: `treeitem`,
                                "aria-label": `${t.name}: ${Bi[t.status]}, beside ${e.name}`,
                                children: Ee({
                                    agent: t,
                                    kids: []
                                }, 0)
                            })]
                    }), O.kids.length > 0 && (0,
                        L.jsx)(`div`, {
                        className: `ui-agtc__level`,
                        role: `group`,
                        children: O.kids.map(e => De(e, 1))
                    }), (0,
                        L.jsx)(`svg`, {
                        className: `ui-agtc__links ui-agtc__dots`,
                        width: M.w,
                        height: M.h,
                        "aria-hidden": `true`,
                        children: [...Ie].map(([e, t]) => (0,
                            L.jsx)(`circle`, {
                            cx: t.at[0],
                            cy: t.at[1],
                            r: 3.25,
                            className: `ui-agtc__dot`,
                            "data-muted": t.muted ? `` : void 0,
                            "data-leaving": t.leaving === void 0 ? void 0 : ``,
                            style: t.leaving === void 0 ? void 0 : {
                                animationDelay: `${t.leaving}ms`
                            }
                        }, e))
                    })]
            })]
    });
}
var oa = `.ui-agtc{--ui-agtc-card: #ffffff;--ui-agtc-strong: var(--oz-ink, #000000);--ui-agtc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));--ui-agtc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));--ui-agtc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));--ui-agtc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));--ui-agtc-line: var(--oz-border, rgba(0, 0, 0, 0.06));--ui-agtc-fill: var(--oz-subtle, rgba(0, 0, 0, 0.06));--ui-agtc-accent: rgba(0, 96, 226, 0.765);--ui-agtc-link: #83c7fe;--ui-agtc-link-muted: rgba(0, 0, 0, 0.12);--ui-agtc-brand-bg: #008ff519;--ui-agtc-brand-fg: #006dcbf2;--ui-agtc-ok-bg: #00a43319;--ui-agtc-ok-fg: #007d2ee0;--ui-agtc-warn-bg: #ff9c0029;--ui-agtc-warn-fg: var(--oz-warning, #b25e00);--ui-agtc-danger-bg: #f52b0018;--ui-agtc-danger-fg: #d72400da;--ui-agtc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));--ui-agtc-solid: var(--oz-primary, rgba(0, 0, 0, 0.88));--ui-agtc-on-solid: var(--oz-on-primary, #fcfcfc);--ui-agtc-pop: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.05);--ui-agtc-shadow: 0 0 0 0.5px var(--oz-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);--ui-agtc-card-w: 216px;--ui-agtc-indent: 32px;--ui-agtc-shine: rgba(0, 0, 0, 0.22);--ui-agtc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);position: relative;box-sizing: border-box;width: 100%;font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);font-size: 13px;font-weight: 400;line-height: 20px;color: var(--ui-agtc-text);text-align: left;-webkit-font-smoothing: antialiased}.ui-agtc *, .ui-agtc *::before, .ui-agtc *::after{box-sizing: border-box}:where(.ui-agtc) button{margin: 0;padding: 0;border: 0;background: none;font: inherit;color: inherit;text-align: inherit;cursor: pointer;-webkit-tap-highlight-color: transparent}.ui-agtc button:focus-visible{outline: 2px solid var(--ui-agtc-focus);outline-offset: 2px}.ui-agtc p{margin: 0}.ui-agtc svg{display: block;flex: none}.ui-agtc__bar{position: relative;z-index: 3;display: flex;flex-wrap: wrap;align-items: center;gap: 8px;min-width: 0;margin-bottom: 16px}.ui-agtc__spark{display: grid;flex: none;place-items: center;width: 16px;color: var(--ui-agtc-accent)}.ui-agtc__title{flex: 1 1 0;min-width: min(160px, 100%);overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font-weight: 500;color: var(--ui-agtc-strong)}.ui-agtc__sum{display: flex;flex-wrap: wrap;justify-content: flex-end;align-items: center;gap: 4px 10px;margin-left: auto;font-size: 12px;line-height: 16px;color: var(--ui-agtc-muted);font-variant-numeric: tabular-nums}.ui-agtc__sum-run{color: var(--ui-agtc-brand-fg)}.ui-agtc__sum-wait{color: var(--ui-agtc-warn-fg)}.ui-agtc__sum-fail{color: var(--ui-agtc-danger-fg)}.ui-agtc__sum-cost{min-width: 44px;color: var(--ui-agtc-ink);font-weight: 500;text-align: right}.ui-agtc__sum-btn{display: inline-flex;flex: none;white-space: nowrap;align-items: center;gap: 2px;height: 22px;margin: -3px 0;padding: 0 4px 0 7px;border-radius: var(--oz-radius-sm, 5px);font-size: 12px;font-weight: 500;transition: background-color 160ms ease}.ui-agtc__sum-btn[data-kind="waiting"]{background: var(--ui-agtc-warn-bg);color: var(--ui-agtc-warn-fg)}.ui-agtc__sum-btn[data-kind="failed"]{background: var(--ui-agtc-danger-bg);color: var(--ui-agtc-danger-fg)}.ui-agtc__sum-btn:hover{filter: saturate(1.3) brightness(0.97)}.ui-agtc__sum-btn > svg{transition: transform 220ms var(--ui-agtc-ease)}.ui-agtc__sum-btn[aria-expanded="true"] > svg{transform: rotate(180deg)}.ui-agtc__pop{max-height: min(440px, 70vh);overflow-y: auto;overscroll-behavior: contain;position: absolute;top: calc(100% + 8px);right: 0;z-index: 5;display: grid;gap: 4px;width: 300px;max-width: 100%;padding: 6px;border-radius: var(--oz-radius-lg, 10px);background: var(--oz-overlay, var(--ui-agtc-card));box-shadow: var(--oz-shadow-popover, var(--ui-agtc-pop));animation: ui-agtc-pop 200ms var(--ui-agtc-ease) both}.ui-agtc__pop-item{min-width: 0;display: grid;gap: 4px;padding: 8px 8px 8px;border-radius: calc(var(--oz-radius-sm, 5px) + 2px)}.ui-agtc__pop-item + .ui-agtc__pop-item{border-top: 0.5px solid var(--ui-agtc-line);border-radius: 0 0 calc(var(--oz-radius-sm, 5px) + 2px) calc(var(--oz-radius-sm, 5px) + 2px)}.ui-agtc__pop-head{display: flex;align-items: center;gap: 8px;min-width: 0}.ui-agtc__pop-head .ui-agtc__status{width: 20px;padding: 0;justify-content: center}.ui-agtc__pop-name{flex: 0 1 auto;min-width: 0;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;font-weight: 500;color: var(--ui-agtc-strong)}.ui-agtc__pop-task{flex: 1 1 0;min-width: 0;overflow: hidden;font-size: 12px;color: var(--ui-agtc-muted);white-space: nowrap;text-overflow: ellipsis}.ui-agtc__pop-text{overflow-wrap: anywhere;padding-left: 28px;font-size: 12px;line-height: 16px;color: var(--ui-agtc-text)}.ui-agtc__pop-actions{display: flex;justify-content: flex-end;gap: 6px;margin-top: 4px}.ui-agtc__btn{display: inline-flex;align-items: center;height: 28px;padding: 0 10px;border-radius: calc(var(--oz-radius, 7px) - 1px);background: var(--oz-surface, var(--ui-agtc-card));box-shadow: var(--ui-agtc-shadow);font-size: 13px;font-weight: 500;color: var(--ui-agtc-ink);transition: background-color 160ms ease, opacity 160ms ease}.ui-agtc__btn:hover{background: var(--ui-agtc-fill)}.ui-agtc__btn--primary{background: var(--ui-agtc-solid);box-shadow: none;color: var(--ui-agtc-on-solid)}.ui-agtc__btn--primary:hover{background: var(--ui-agtc-solid);opacity: 0.88}.ui-agtc__tree{position: relative;display: grid;justify-items: center}.ui-agtc__links{position: absolute;top: 0;left: 0;overflow: visible;pointer-events: none}.ui-agtc__link{fill: none;stroke: var(--ui-agtc-link);stroke-width: 1.5;stroke-linecap: round;transition: stroke 240ms ease}.ui-agtc__links [data-muted] .ui-agtc__link{stroke: var(--ui-agtc-link-muted)}.ui-agtc__links [data-fresh] .ui-agtc__link{stroke-dasharray: 1 1;stroke-dashoffset: 1;animation: ui-agtc-draw 420ms var(--ui-agtc-ease) both}.ui-agtc__dots{z-index: 2}.ui-agtc__dot{fill: var(--ui-agtc-card);stroke: var(--ui-agtc-link);stroke-width: 1.5;transition: stroke 240ms ease}.ui-agtc__dot[data-muted]{stroke: var(--ui-agtc-link-muted)}.ui-agtc__root{position: relative;z-index: 1}.ui-agtc[data-wide] .ui-agtc__root[data-beside]{display: grid;grid-template-columns: minmax(0, 1fr) var(--ui-agtc-card-w) minmax(0, 1fr);align-items: start;width: 100%}.ui-agtc[data-wide] .ui-agtc__root[data-beside] > :first-child{grid-column: 2}.ui-agtc[data-wide] .ui-agtc__root[data-beside]:has(+ .ui-agtc__level){margin-right: 0;padding-right: var(--ui-agtc-indent)}.ui-agtc__beside{width: var(--ui-agtc-card-w)}.ui-agtc[data-wide] .ui-agtc__beside{grid-column: 3;justify-self: start;margin-left: 56px}.ui-agtc:not([data-wide]) .ui-agtc__beside{width: auto;margin: 12px 0 0 var(--ui-agtc-step)}.ui-agtc__links [data-dashed] .ui-agtc__link{stroke-dasharray: 3 4;stroke-dashoffset: 0;animation: none}.ui-agtc__level{position: relative;z-index: 1;display: flex;align-items: flex-start;justify-content: center;gap: 8px;width: 100%;margin-top: 40px}.ui-agtc__level > .ui-agtc__hang{flex: none;width: calc(var(--ui-agtc-card-w) + var(--ui-agtc-indent) * var(--ui-agtc-col, 1))}.ui-agtc[data-wide] .ui-agtc__root:has(+ .ui-agtc__level){margin-right: var(--ui-agtc-indent)}.ui-agtc__hang{display: grid;align-content: start;gap: 12px}.ui-agtc__below{display: grid;gap: 12px;padding-left: var(--ui-agtc-indent)}.ui-agtc:not([data-wide]) .ui-agtc__tree{justify-items: stretch}.ui-agtc:not([data-wide]) .ui-agtc__tree{container-type: inline-size}.ui-agtc__node{width: var(--ui-agtc-card-w)}.ui-agtc:not([data-wide]) .ui-agtc__tree{--ui-agtc-step: min(var(--ui-agtc-indent), max(12px, (100cqw - 180px) / max(1, var(--ui-agtc-depth, 1))))}.ui-agtc:not([data-wide]) .ui-agtc__node{width: calc(100cqw - var(--ui-agtc-depth, 0) * var(--ui-agtc-step))}.ui-agtc:not([data-wide]) .ui-agtc__below{padding-left: var(--ui-agtc-step)}.ui-agtc:not([data-wide]) .ui-agtc__level{display: grid;gap: 12px;margin-top: 12px;padding-left: var(--ui-agtc-step)}.ui-agtc:not([data-wide]) .ui-agtc__level{justify-content: stretch}.ui-agtc:not([data-wide]) .ui-agtc__level > .ui-agtc__hang{width: auto}.ui-agtc__node{position: relative;display: grid;gap: 6px;padding: 10px 10px 8px;border-radius: calc(var(--oz-radius-lg, 10px) - 2px);background: var(--oz-surface, var(--ui-agtc-card));box-shadow: var(--oz-shadow-card, var(--ui-agtc-shadow));animation: ui-agtc-rise 360ms var(--ui-agtc-ease) both;transition: box-shadow 200ms ease, opacity 240ms ease}.ui-agtc__node[data-leaving]{animation: ui-agtc-leave ${Qi}ms var(--ui-agtc-ease) forwards;pointer-events: none}.ui-agtc__links [data-leaving] .ui-agtc__link{stroke-dasharray: 1 1;stroke-dashoffset: 0;animation: ui-agtc-retract ${Qi}ms var(--ui-agtc-ease) forwards}.ui-agtc__dot[data-leaving]{animation: ui-agtc-fade ${Qi}ms ease forwards}.ui-agtc__node[data-clickable]{cursor: pointer}.ui-agtc__lead{min-width: 0;margin-bottom: 24px}.ui-agtc__extra{min-width: 0;margin-top: -6px}.ui-agtc__extra-in{padding-top: 6px}.ui-agtc[data-picking] .ui-agtc__node:not([data-kept]){opacity: 0.4}.ui-agtc__node:focus-visible{outline: 2px solid var(--ui-agtc-focus);outline-offset: 2px}.ui-agtc__node[data-clickable]:hover{box-shadow: 0 0 0 0.5px var(--oz-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -2px rgba(0, 0, 0, 0.12)}.ui-agtc__node[data-status="queued"], .ui-agtc__node[data-status="stopped"]{opacity: 0.6}.ui-agtc__top{display: flex;align-items: center;gap: 8px;min-width: 0}.ui-agtc__avatar{display: grid;flex: none;place-items: center;width: 22px;height: 22px;border-radius: 6px;background: var(--ui-agtc-card);box-shadow: var(--ui-agtc-shadow);font-size: 10px;font-weight: 500;color: var(--ui-agtc-text)}.ui-agtc__avatar[data-logo] > svg{width: 13px;height: 13px}.ui-agtc__who{display: grid;flex: 1;min-width: 0}.ui-agtc__name{overflow: hidden;font-weight: 500;line-height: 16px;color: var(--ui-agtc-strong);white-space: nowrap;text-overflow: ellipsis}.ui-agtc__tools{display: inline-flex;margin-right: 6px;vertical-align: top}.ui-agtc__tool{display: grid;flex: none;place-items: center;width: 16px;height: 16px;border-radius: 4px;background: var(--ui-agtc-card);box-shadow: var(--ui-agtc-shadow)}.ui-agtc__tool + .ui-agtc__tool{margin-left: -4px}.ui-agtc__tool > svg{width: 10px;height: 10px}.ui-agtc__tool--more{width: auto;min-width: 16px;padding: 0 3px;font-size: 9px;font-weight: 600;line-height: 16px;color: var(--ui-agtc-muted);font-variant-numeric: tabular-nums}.ui-agtc__model{overflow: hidden;font-size: 11px;line-height: 14px;color: var(--ui-agtc-muted);white-space: nowrap;text-overflow: ellipsis}.ui-agtc__status{display: inline-flex;flex: none;align-self: start;align-items: center;gap: 4px;height: 18px;padding: 0 6px 0 4px;border-radius: calc(var(--oz-radius-sm, 5px) - 1px);background: var(--ui-agtc-fill);font-size: 11px;font-weight: 500;line-height: 16px;color: var(--ui-agtc-text);white-space: nowrap}.ui-agtc__status[data-status="running"]{background: var(--ui-agtc-brand-bg);color: var(--ui-agtc-brand-fg)}.ui-agtc__spin{animation: ui-agtc-spin 900ms linear infinite}.ui-agtc__status[data-status="waiting"]{background: var(--ui-agtc-warn-bg);color: var(--ui-agtc-warn-fg)}.ui-agtc__status[data-status="done"]{background: var(--ui-agtc-ok-bg);color: var(--ui-agtc-ok-fg)}.ui-agtc__status[data-status="failed"]{background: var(--ui-agtc-danger-bg);color: var(--ui-agtc-danger-fg)}.ui-agtc__task{text-align: start;overflow-wrap: anywhere;display: -webkit-box;overflow: hidden;margin: -2px -2px -3px !important;padding: 2px 2px 3px;font-size: 12px;line-height: 16px;color: var(--ui-agtc-text);-webkit-line-clamp: 2;-webkit-box-orient: vertical}.ui-agtc__meta{display: flex;align-items: center;gap: 6px;min-height: 20px}.ui-agtc__cost{flex: 1;min-width: 0;overflow: hidden;font-size: 11px;font-weight: 500;line-height: 16px;color: var(--ui-agtc-ink);white-space: nowrap;text-overflow: ellipsis;font-variant-numeric: tabular-nums}.ui-agtc__amount[data-live]{background: linear-gradient(90deg, currentColor 0%, currentColor 38%, var(--ui-agtc-shine) 50%, currentColor 62%, currentColor 100%) 0 0 / 300% 100%;-webkit-background-clip: text;background-clip: text;-webkit-text-fill-color: transparent;animation: ui-agtc-shine 1100ms linear infinite}.ui-agtc__time{font-weight: 400;color: var(--ui-agtc-muted)}.ui-agtc__fold{display: inline-flex;flex: none;align-items: center;gap: 2px;height: 20px;padding: 0 4px 0 6px;border-radius: var(--oz-radius-sm, 5px);font-size: 11px;font-weight: 500;color: var(--ui-agtc-muted);font-variant-numeric: tabular-nums;transition: background-color 160ms ease, color 160ms ease}.ui-agtc__fold:hover{background: var(--ui-agtc-fill);color: var(--ui-agtc-ink)}.ui-agtc__fold > svg{transition: transform 220ms var(--ui-agtc-ease)}.ui-agtc__fold[aria-expanded="false"] > svg{transform: rotate(-90deg)}@keyframes ui-agtc-shine{from{background-position: 100% 0}to{background-position: 0 0}}@keyframes ui-agtc-draw{to{stroke-dashoffset: 0}}@keyframes ui-agtc-retract{to{stroke-dashoffset: 1}}@keyframes ui-agtc-leave{to{opacity: 0;transform: translateY(4px) scale(0.97)}}@keyframes ui-agtc-fade{to{opacity: 0}}@keyframes ui-agtc-rise{from{opacity: 0;transform: translateY(6px) scale(0.98)}}@keyframes ui-agtc-spin{to{transform: rotate(360deg)}}@keyframes ui-agtc-pop{from{opacity: 0;transform: translateY(-4px) scale(0.98)}}@media (pointer: coarse){.ui-agtc__fold{height: 32px;padding: 0 8px 0 10px}}@media (prefers-reduced-motion: reduce){.ui-agtc *, .ui-agtc *::before, .ui-agtc *::after{animation: none !important;transition: none !important}}:where(.dark, [data-theme="dark"]) .ui-agtc{--ui-agtc-shine: rgba(255, 255, 255, 0.35);--ui-agtc-card: #1c1c1f;--ui-agtc-strong: var(--oz-ink, #ffffff);--ui-agtc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));--ui-agtc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));--ui-agtc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));--ui-agtc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));--ui-agtc-line: var(--oz-border, rgba(255, 255, 255, 0.08));--ui-agtc-fill: var(--oz-subtle, rgba(255, 255, 255, 0.08));--ui-agtc-accent: var(--oz-blue, #4fb0fe);--ui-agtc-link: var(--oz-info, #4fb0fe);--ui-agtc-link-muted: rgba(255, 255, 255, 0.14);--ui-agtc-brand-bg: #0077ff3a;--ui-agtc-brand-fg: #70b8ff;--ui-agtc-ok-bg: #00f04a1f;--ui-agtc-ok-fg: var(--oz-green, #5fc88a);--ui-agtc-warn-bg: #fb6a0025;--ui-agtc-warn-fg: var(--oz-warning, #ffb35c);--ui-agtc-danger-bg: #ff35232b;--ui-agtc-danger-fg: var(--oz-danger, #ff8a7a);--ui-agtc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));--ui-agtc-solid: var(--oz-primary, rgba(255, 255, 255, 0.92));--ui-agtc-on-solid: var(--oz-on-primary, #141416);--ui-agtc-pop: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6);--ui-agtc-shadow: 0 0 0 0.5px var(--oz-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4)}`;
export { aa as render };
