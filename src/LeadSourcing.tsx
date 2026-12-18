"use client";

import { useId, useSyncExternalStore } from "react";

/*
 * Lead Sourcing – a small card illustration, in a single self-contained file.
 * A product tile in the middle, connected to configurable integration marks,
 * with four empty tiles fading out around it. A colored shine runs along the connecting line.
 * The artwork is drawn on a 320 × 240 viewBox inside a 3 : 2 frame.
 */

export type LeadSourcingProps = {
  /** SVG children drawn in a 24 by 24 viewBox. */
  leftMark?: import("react").ReactNode;
  rightMark?: import("react").ReactNode;
  centerMark?: import("react").ReactNode;
  className?: string; style?: import("react").CSSProperties;
  /** Accessible description of the scene */
  label?: string;
};

/** Diagonal tiles: corner, x, y and the inner corner they fade out from */
const TILES = [
  ["tl", 67, 27, 117, 77],
  ["tr", 203, 27, 203, 77],
  ["bl", 67, 163, 117, 163],
  ["br", 203, 163, 203, 163],
] as const;

export function LeadSourcing({
  leftMark, rightMark, centerMark,
  style, className,
  label = "A product tile connected to integrations, surrounded by empty tiles",
}: LeadSourcingProps) {
  const id = useSvgId();
  const reducedMotion = useReducedMotion();

  return (
    <div className={["ui-ls", className].filter(Boolean).join(" ")} role="img" aria-label={label} style={style}>
      {/* React 19 hoists this into <head> once, no matter how many instances render */}
      <style href="ui-lead-sourcing" precedence="default">
        {css}
      </style>
      <svg className="ui-ls-art" viewBox="0 0 320 240" aria-hidden="true">
        <defs>
          {/* Drop shadow plus a thin light-gray inner edge at the bottom of each tile */}
          <filter id={`${id}-tile`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="dropBlur" />
            <feOffset in="dropBlur" dx="0" dy="3" result="dropOffset" />
            <feFlood className="ui-ls-drop" floodColor="#000000" floodOpacity="0.06" result="dropColor" />
            <feComposite in="dropColor" in2="dropOffset" operator="in" result="dropShadow" />
            <feOffset in="SourceAlpha" dx="0" dy="-4" result="alphaUp" />
            <feComposite in="SourceAlpha" in2="alphaUp" operator="out" result="bottomSliver" />
            <feFlood className="ui-ls-sliver" floodColor="#EAECEF" floodOpacity="1" result="innerColor" />
            <feComposite in="innerColor" in2="bottomSliver" operator="in" result="innerShadow" />
            <feMerge>
              <feMergeNode in="dropShadow" />
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="innerShadow" />
            </feMerge>
          </filter>
          <filter id={`${id}-blur`} x="-100%" y="-300%" width="300%" height="700%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <linearGradient id={`${id}-blob`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFA0AB" stopOpacity="0.6" />
            <stop offset="33%" stopColor="#FFB89E" stopOpacity="0.6" />
            <stop offset="66%" stopColor="#C8A8E5" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#A8B5FF" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id={`${id}-edge`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop className="ui-ls-gray" offset="0%" stopColor="#E4E7EC" />
            <stop offset="18%" stopColor="#FFB5BC" />
            <stop offset="40%" stopColor="#FFC5AB" />
            <stop offset="60%" stopColor="#D5BBEF" />
            <stop offset="82%" stopColor="#B5C0FF" />
            <stop className="ui-ls-gray" offset="100%" stopColor="#E4E7EC" />
          </linearGradient>
          {/* Gray line with a colored shine that sweeps across every 5 seconds */}
          <linearGradient id={`${id}-shine`} gradientUnits="userSpaceOnUse" x1="-195" y1="120" x2="195" y2="120">
            <stop className="ui-ls-gray" offset="0%" stopColor="#E4E7EC" />
            <stop className="ui-ls-gray" offset="43%" stopColor="#E4E7EC" />
            <stop offset="46%" stopColor="#FF6B5C" />
            <stop offset="48%" stopColor="#FFB89E" />
            <stop offset="50%" stopColor="#C8A8E5" />
            <stop offset="52%" stopColor="#A8B5FF" />
            <stop className="ui-ls-gray" offset="56%" stopColor="#E4E7EC" />
            <stop className="ui-ls-gray" offset="100%" stopColor="#E4E7EC" />
            {!reducedMotion && (
              <>
                <animate
                  attributeName="x1"
                  values="-195;125;125"
                  keyTimes="0;0.3;1"
                  dur="3.6s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="x2"
                  values="195;515;515"
                  keyTimes="0;0.3;1"
                  dur="3.6s"
                  repeatCount="indefinite"
                />
              </>
            )}
          </linearGradient>
          {/* Empty tiles: built like the middle row, then masked so they fade out radially
              from their inner corner (towards the center) to the outer corner */}
          {TILES.map(([corner, x, y, ix, iy]) => (
            <g key={corner}>
              <radialGradient id={`${id}-fade-${corner}`} gradientUnits="userSpaceOnUse" cx={ix} cy={iy} r="78">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="38%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <mask id={`${id}-mask-${corner}`} maskUnits="userSpaceOnUse" x={x - 16} y={y - 16} width="82" height="88">
                <rect x={x - 16} y={y - 16} width="82" height="88" fill={`url(#${id}-fade-${corner})`} />
              </mask>
            </g>
          ))}
          {/* Fades the line out at its far left and right ends */}
          <linearGradient id={`${id}-ends`} gradientUnits="userSpaceOnUse" x1="25" y1="120" x2="295" y2="120">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="22%" stopColor="#FFFFFF" />
            <stop offset="78%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
          <mask id={`${id}-ends-mask`} maskUnits="userSpaceOnUse" x="20" y="115" width="280" height="10">
            <rect x="20" y="115" width="280" height="10" fill={`url(#${id}-ends)`} />
          </mask>
        </defs>

        {/* Glow sitting on the bottom edge of the middle tile */}
        <ellipse cx="160" cy="152" rx="22" ry="8" fill={`url(#${id}-blob)`} filter={`url(#${id}-blur)`} />

        {/* Connecting line */}
        <line
          x1="25"
          y1="120"
          x2="295"
          y2="120"
          stroke={`url(#${id}-shine)`}
          strokeWidth="1.5"
          mask={`url(#${id}-ends-mask)`}
        />

        {/* Left integration */}
        <rect
          x="45"
          y="95"
          width="50"
          height="50"
          rx="10"
          className="ui-ls-tile"
          fill="#FFFFFF"
          stroke="#E4E7EC"
          strokeWidth="0.5"
          filter={`url(#${id}-tile)`}
        />
        <svg x={58} y={108} width={24} height={24} viewBox="0 0 24 24">{leftMark ?? <circle cx="12" cy="12" r="9" fill="currentColor" />}</svg>

        {/* Right integration */}
        <rect
          x="225"
          y="95"
          width="50"
          height="50"
          rx="10"
          className="ui-ls-tile"
          fill="#FFFFFF"
          stroke="#E4E7EC"
          strokeWidth="0.5"
          filter={`url(#${id}-tile)`}
        />
        <svg x={238} y={107} width={26} height={26} viewBox="0 0 24 24">{rightMark ?? <rect x="3" y="3" width="18" height="18" fill="currentColor" />}</svg>

        {/* Four empty echo tiles on the diagonals – same 3D tile as the middle row, fading outwards */}
        {TILES.map(([corner, x, y]) => (
          <g key={corner} mask={`url(#${id}-mask-${corner})`}>
            <rect
              x={x}
              y={y}
              width="50"
              height="50"
              rx="10"
              className="ui-ls-tile"
              fill="#FFFFFF"
              stroke="#E4E7EC"
              strokeWidth="0.5"
              filter={`url(#${id}-tile)`}
            />
          </g>
        ))}

        {/* Middle product tile, with a colored bottom edge */}
        <rect
          x="128"
          y="88"
          width="64"
          height="64"
          rx="14"
          className="ui-ls-tile"
          fill="#FFFFFF"
          stroke="#E4E7EC"
          strokeWidth="0.5"
          filter={`url(#${id}-tile)`}
        />
        <path
          d="M128 138 A 14 14 0 0 0 142 152 L178 152 A 14 14 0 0 0 192 138"
          fill="none"
          stroke={`url(#${id}-edge)`}
          strokeWidth="0.5"
        />
        <svg x={146} y={106} width={28} height={28} viewBox="0 0 24 24">{centerMark ?? <path d="M12 2 22 12 12 22 2 12Z" fill="currentColor" />}</svg>
      </svg>
    </div>
  );
}

/** Unique ids for gradients, filters and masks, so several illustrations on one page don't clash */
const useSvgId = () => "ui-ls" + useId().replace(/[^a-zA-Z0-9_-]/g, "");

/** True when the visitor asked for reduced motion (SVG <animate> ignores CSS media queries) */
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}


const css = /* css */ `
.ui-ls {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
}
.ui-ls-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ls-tile { fill: #232326; stroke: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-ls-drop { flood-opacity: 0.4; }
:where(.dark, [data-theme="dark"]) .ui-ls-sliver { flood-color: #1a1a1c; }
:where(.dark, [data-theme="dark"]) .ui-ls-gray { stop-color: #3a3a3f; }
:where(.dark, [data-theme="dark"]) .ui-ls-mark { fill: #ededed; }
`;