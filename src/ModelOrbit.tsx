"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

/*
 * Model Orbit – a wide card illustration, in a single self-contained file.
 * A wide gray track seen at a slant. AI model makers sit on it at even steps as app tiles with their marks, leaning back
 * with the track – nearer ones larger, the ones at the back smaller and paler – each with a number; point at one and a
 * dark tip shows its name. Thin blue beams arc from every tile to a white hub with the agent's pixel mark, landing on its
 * edge, and short blue sparks run along them now and then. Drag sideways to turn it; it glides to a stop when let go.
 * The artwork is drawn on a 960 × 540 viewBox. Decoration, so it is one image for screen readers.
 */

export type OrbitModel = {
  name: string;
  /** The maker's mark, drawn in a 24 × 24 box */
  logo: ReactNode;
};

export type ModelOrbitProps = {
  /** The models on the rim, in order around it */
  models: OrbitModel[];
  /** Show the small numbers next to the chips */
  labels?: boolean;
  /** Drag (or use the arrow keys) to turn the ring – on by default */
  draggable?: boolean;
  className?: string; style?: import("react").CSSProperties;
  /** Accessible description of the scene */
  label?: string;
};

/* ---------- Model makers: their own marks, as plain SVG so they scale with the chips ---------- */

/** Spark color: the accent color */
const SPARK = "#0090fe";

/** Sparks: short colored streaks that run along random beams toward the hub, fading from the head to the tail */
function Sparks({ id, beams }: { id: string; beams: { b: Beam; near: number }[] }) {
  const POOL = 7;
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const grads = useRef<(SVGLinearGradientElement | null)[]>([]);
  const beamsRef = useRef(beams);
  beamsRef.current = beams;
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    // Each spark waits a random moment, then runs one beam in 0.9–1.6 s
    const sparks = Array.from({ length: POOL }, () => ({ beam: 0, start: performance.now() + Math.random() * 2500, dur: 1200 }));
    let frame = 0;
    const tick = (now: number) => {
      const list = beamsRef.current;
      sparks.forEach((sp, k) => {
        const path = paths.current[k];
        const grad = grads.current[k];
        if (!path || !grad || !list.length) return;
        if (now < sp.start) {
          path.style.opacity = "0";
          return;
        }
        const p = (now - sp.start) / sp.dur;
        if (p >= 1) {
          // Rest a little, then pick a new beam
          sp.beam = Math.floor(Math.random() * list.length);
          sp.start = now + 300 + Math.random() * 2200;
          sp.dur = 900 + Math.random() * 700;
          path.style.opacity = "0";
          return;
        }
        const { b, near } = list[Math.min(sp.beam, list.length - 1)];
        const head = Math.min(1, p * 1.25);
        const tail = Math.max(0, head - 0.28);
        const pts = Array.from({ length: 9 }, (_, j) => along(b, tail + ((head - tail) * j) / 8));
        path.setAttribute("d", "M" + pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L"));
        const a = pts[0];
        const z = pts[pts.length - 1];
        grad.setAttribute("x1", a.x.toFixed(1));
        grad.setAttribute("y1", a.y.toFixed(1));
        grad.setAttribute("x2", z.x.toFixed(1));
        grad.setAttribute("y2", z.y.toFixed(1));
        // Fades in as it leaves the tile, out as it reaches the hub; paler at the back
        const edge = Math.min(1, p / 0.12, (1 - p) / 0.18);
        path.style.opacity = String(Math.max(0, edge) * (0.35 + near * 0.65));
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <g aria-hidden="true">
      <defs>
        {Array.from({ length: POOL }, (_, k) => (
          <linearGradient key={k} id={`${id}-spark${k}`} gradientUnits="userSpaceOnUse" ref={(el) => { grads.current[k] = el; }}>
            <stop offset="0" stopColor={SPARK} stopOpacity="0" />
            <stop offset="1" stopColor={SPARK} stopOpacity="1" />
          </linearGradient>
        ))}
      </defs>
      {Array.from({ length: POOL }, (_, k) => (
        <path key={k} className="ui-mor-spark" stroke={`url(#${id}-spark${k})`} ref={(el) => { paths.current[k] = el; }} style={{ opacity: 0 }} />
      ))}
    </g>
  );
}

const pointAt = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) * FLAT, near: (Math.sin(a) + 1) / 2 };
};

export function ModelOrbit({
  models,
  labels = true,
  draggable = true,
  style, className,
  label = "AI model makers around a ring, each linked to its center",
}: ModelOrbitProps) {
  const id = "ui-mor" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const list = models;
  /* Turning the ring: drag sideways and it follows, let go and it glides to a stop */
  const [turn, setTurn] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const drag = useRef<{ x: number; t: number; v: number } | null>(null);
  const glide = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  /** Degrees per pixel – a full drag across the card turns it about half way */
  const perPx = () => 180 / Math.max(240, box.current?.clientWidth ?? 760);
  useEffect(() => () => cancelAnimationFrame(glide.current), []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggable || e.button !== 0) return;
    cancelAnimationFrame(glide.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, t: performance.now(), v: 0 };
    setDragging(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const now = performance.now();
    const dx = e.clientX - d.x;
    // Dragging right brings the left side forward
    const step = -dx * perPx();
    d.v = step / Math.max(8, now - d.t);
    d.x = e.clientX;
    d.t = now;
    setTurn((t) => t + step);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    if (!d || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let v = d.v * 16;
    let last = performance.now();
    const run = (now: number) => {
      const dt = Math.min(48, now - last) / 16;
      last = now;
      v *= Math.pow(0.91, dt);
      if (Math.abs(v) < 0.02) return;
      setTurn((t) => t + v * dt);
      glide.current = requestAnimationFrame(run);
    };
    glide.current = requestAnimationFrame(run);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!draggable) return;
    const step = 360 / Math.max(1, Math.min(MAX, list.length)) / 2;
    if (e.key === "ArrowLeft") setTurn((t) => t + step);
    else if (e.key === "ArrowRight") setTurn((t) => t - step);
    else return;
    e.preventDefault();
  };

  // Chips, far side first so the near ones sit on top
  const nodes = list
    .slice(0, MAX)
    .map((m, i, all) => ({ ...m, i, deg: spot(i, all.length) + turn, ...pointAt(spot(i, all.length) + turn) }))
    .sort((a, b) => a.y - b.y);

  const beams = nodes.map((n) => ({ b: beamFor(n.x, n.y, n.near), near: n.near, i: n.i }));

  return (
    <div
      ref={box}
      className={["ui-mor", className].filter(Boolean).join(" ")}
      role="img"
      aria-label={draggable ? `${label} – drag or use the arrow keys to turn it` : label}
      tabIndex={draggable ? 0 : undefined}
      data-draggable={draggable || undefined}
      data-dragging={dragging || undefined}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey} style={style}
    >
      <style href="ui-model-orbit" precedence="default">
        {css}
      </style>
      <svg className="ui-mor-art" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          {/* A soft shadow under each chip */}
          <filter id={`${id}-lift`} x="-60%" y="-60%" width="220%" height="240%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" className="ui-mor-shadow" floodOpacity="0.08" />
            <feDropShadow dx="0" dy="1" stdDeviation="1" className="ui-mor-shadow" floodOpacity="0.06" />
          </filter>
        </defs>

        {/* A wide track, beams arcing from every tile to a glowing hub */}
        <defs>
          <linearGradient id={`${id}-band`} x1="0" y1={CY - R * FLAT} x2="0" y2={CY + R * FLAT} gradientUnits="userSpaceOnUse">
            <stop offset="0" className="ui-mor-band-far" />
            <stop offset="1" className="ui-mor-band-near" />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0" className="ui-mor-glow-in" />
            <stop offset="1" className="ui-mor-glow-out" />
          </radialGradient>
          {nodes.map((n) => (
            <linearGradient key={n.i} id={`${id}-beam${n.i}`} x1={n.x} y1={n.y} x2={beamFor(n.x, n.y, n.near).x1} y2={beamFor(n.x, n.y, n.near).y1} gradientUnits="userSpaceOnUse">
              <stop offset="0" className="ui-mor-beam-from" />
              <stop offset="1" className="ui-mor-beam-to" />
            </linearGradient>
          ))}
        </defs>
        <ellipse fill={`url(#${id}-glow)`} cx={CX} cy={CY} rx={R * 0.55} ry={R * 0.55 * FLAT} />
        <ellipse className="ui-mor-ripple" cx={CX} cy={CY} rx={R * 0.2} ry={R * 0.2 * FLAT} />
        <ellipse className="ui-mor-ripple" cx={CX} cy={CY} rx={R * 0.36} ry={R * 0.36 * FLAT} />
        <path className="ui-mor-track" fill={`url(#${id}-band)`} fillRule="evenodd" d={`${oval(R + 22)} ${oval(R - 22)}`} />
        <g transform={`translate(${CX} ${CY}) scale(1 ${LEAN})`}>
          <circle className="ui-mor-halo" r="44" />
          <circle className="ui-mor-chip" r={HUB_R} filter={`url(#${id}-lift)`} />
          {HUB.map((on, k) =>
            on ? <rect key={k} className="ui-mor-pixel" x={-10 + (k % 3) * 7} y={-10 + Math.floor(k / 3) * 7} width="5" height="5" rx="1.2" /> : null
          )}
        </g>
        {/* The beams land on the hub's edge, on top of it */}
        {beams.map(({ b, near, i }) => {
          const d = `M${b.x0.toFixed(1)} ${b.y0.toFixed(1)} Q${b.cx.toFixed(1)} ${b.cy.toFixed(1)} ${b.x1.toFixed(1)} ${b.y1.toFixed(1)}`;
          return (
            <g key={`b${i}`} style={{ opacity: 0.3 + near * 0.7 }}>
              <path className="ui-mor-beam-glow" d={d} stroke={`url(#${id}-beam${i})`} />
              <path className="ui-mor-beam" d={d} stroke={`url(#${id}-beam${i})`} />
            </g>
          );
        })}
        <Sparks id={id} beams={beams} />

        {/* The chips */}
        {nodes.map((n) => {
          const s = 0.75 + n.near * 0.35;
          const fade = 0.6 + n.near * 0.4;
          return (
            <g
              key={`n${n.i}`}
              className="ui-mor-node"
              transform={`translate(${n.x.toFixed(1)} ${n.y.toFixed(1)}) scale(${s.toFixed(3)})`}
              style={{ opacity: fade }}
              onPointerEnter={() => setHover(n.i)}
              onPointerLeave={() => setHover((h) => (h === n.i ? null : h))}
            >
              {/* The chip lies in the ring's plane; its mark stands upright so it stays legible */}
              <g transform={`scale(1 ${LEAN})`}>
                {/* An app tile with a hairline edge */}
                <rect className="ui-mor-chip ui-mor-tile" x="-30" y="-30" width="60" height="60" rx="18" filter={`url(#${id}-lift)`} />
              </g>
              <svg x="-12" y="-12" width="24" height="24" viewBox="0 0 24 24" overflow="visible">{n.logo}</svg>
              {labels && (
                <>
                  <text className="ui-mor-num" x="40" y="-22">
                    {String(n.i + 1).padStart(2, "0")}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      {/* The name, in a small dark tip above the logo you point at */}
      {nodes.map((n) =>
        n.i === hover && !dragging && String(n.name ?? "").trim() ? (
          <span
            key={`tip${n.i}`}
            className="ui-mor-tip"
            style={{ left: `${(n.x / W) * 100}%`, top: `${((n.y - 30 * LEAN * (0.75 + n.near * 0.35)) / H) * 100}%` }}
          >
            {n.name}
          </span>
        ) : null
      )}
    </div>
  );
}

const css = /* css */ `
.ui-mor {
  --ui-mor-ink: #171717;
  --ui-mor-chip: #ffffff;
  --ui-mor-halo: rgba(0, 0, 0, 0.1);
  --ui-mor-band: rgba(0, 0, 0, 0.035);
  --ui-mor-agent: rgba(0, 96, 226, 0.78);
  --ui-mor-num: rgba(0, 0, 0, 0.4);
  --ui-mor-shadow: #000000;
  --ui-mor-tip: rgba(0, 0, 0, 0.88);
  --ui-mor-tip-ink: #fcfcfc;
  --ui-mor-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
}
.ui-mor { position: relative; outline: none; touch-action: pan-y; -webkit-user-select: none; user-select: none; }
.ui-mor[data-draggable] { cursor: grab; }
.ui-mor[data-dragging] { cursor: grabbing; }
.ui-mor:focus-visible { outline: 2px solid var(--ui-mor-focus); outline-offset: 2px; border-radius: 12px; }
.ui-mor-art { display: block; width: 100%; height: 100%; overflow: visible; }
.ui-mor-node { cursor: default; }
.ui-mor[data-draggable] .ui-mor-node { cursor: inherit; }
/* The tip: a small dark label above the logo, like the chart tags */
.ui-mor-tip {
  position: absolute;
  z-index: 1;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--ui-mor-tip);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-mor-tip-ink);
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  pointer-events: none;
  transform: translate(-50%, calc(-100% - 8px));
  animation: ui-mor-tip 140ms ease-out both;
}
@keyframes ui-mor-tip { from { opacity: 0; transform: translate(-50%, calc(-100% - 4px)); } }
@media (prefers-reduced-motion: reduce) { .ui-mor-tip { animation: none; } }
.ui-mor-ink { fill: var(--ui-mor-ink); }
.ui-mor-pixel { fill: var(--ui-mor-agent); }
.ui-mor-band-far { stop-color: var(--ui-mor-band); stop-opacity: 0.35; }
.ui-mor-band-near { stop-color: var(--ui-mor-band); stop-opacity: 1; }
.ui-mor-glow-in { stop-color: var(--ui-mor-agent); stop-opacity: 0.16; }
.ui-mor-glow-out { stop-color: var(--ui-mor-agent); stop-opacity: 0; }
.ui-mor-ripple { fill: none; stroke: var(--ui-mor-agent); stroke-opacity: 0.18; stroke-width: 1; }
.ui-mor-beam-from { stop-color: var(--ui-mor-agent); stop-opacity: 0.08; }
.ui-mor-beam-to { stop-color: var(--ui-mor-agent); stop-opacity: 0.7; }
.ui-mor-beam { fill: none; stroke-width: 1.4; stroke-linecap: round; }
.ui-mor-beam-glow { fill: none; stroke-width: 6; stroke-linecap: round; opacity: 0.12; }
.ui-mor-tile { stroke: var(--ui-mor-halo); stroke-width: 1; }
.ui-mor-spark { fill: none; stroke-width: 2; stroke-linecap: round; }
.ui-mor-chip { fill: var(--ui-mor-chip); }
.ui-mor-halo { fill: none; stroke: var(--ui-mor-halo); stroke-width: 1; }
.ui-mor-shadow { flood-color: var(--ui-mor-shadow); }
.ui-mor-num { font-size: 12px; font-weight: 500; letter-spacing: 0.04em; fill: var(--ui-mor-num); font-variant-numeric: tabular-nums; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mor {
  --ui-mor-ink: #ededed;
  --ui-mor-chip: #232326;
  --ui-mor-halo: rgba(255, 255, 255, 0.1);
  --ui-mor-band: rgba(255, 255, 255, 0.05);
  --ui-mor-agent: rgba(77, 141, 255, 0.85);
  --ui-mor-num: rgba(255, 255, 255, 0.4);
  --ui-mor-shadow: #000000;
  --ui-mor-tip: rgba(255, 255, 255, 0.92);
  --ui-mor-tip-ink: #111111;
  --ui-mor-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
}
`;

const W = 960;
const H = 540;
const CX = 480;
const CY = 242;
const R = 432;
const FLAT = 0.5;
const LEAN = 0.62;
const MAX = 12;
const spot = (i: number, count: number) => 90 + (i * 360) / count;
const HUB = [1, 0, 1, 1, 1, 1, 1, 0, 1];
const oval = (r: number) => `M${CX - r} ${CY} a${r} ${r * FLAT} 0 1 0 ${2 * r} 0 a${r} ${r * FLAT} 0 1 0 ${-2 * r} 0 Z`;
const HUB_R = 32;
type Beam = { x0: number; y0: number; cx: number; cy: number; x1: number; y1: number };
const beamFor = (x: number, y: number, near: number): Beam => {
  const cx = (x + CX) / 2;
  const cy = Math.min(y, CY) - 30 - 50 * near;
  const len = Math.hypot(CX - cx, CY - cy) || 1;
  const dx = (CX - cx) / len;
  const dy = (CY - cy) / len;
  const t = 1 / Math.sqrt((dx / HUB_R) ** 2 + (dy / (HUB_R * LEAN)) ** 2);
  return { x0: x, y0: y, cx, cy, x1: CX - dx * t, y1: CY - dy * t };
};
const along = (b: Beam, t: number) => {
  const u = 1 - t;
  return { x: u * u * b.x0 + 2 * u * t * b.cx + t * t * b.x1, y: u * u * b.y0 + 2 * u * t * b.cy + t * t * b.y1 };
};