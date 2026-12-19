"use client";
import type {ComponentType,CSSProperties,ReactNode}from'react';
import {render}from'./kpi-board-original.js';

export type KpiBoardKind = 'money'|'count';
export interface KpiBoardStat {id:string;label:string;kind:KpiBoardKind;labels:readonly string[];values:readonly number[];previous:number;lowerIsBetter?:boolean}
export interface KpiBoardSegmentData {current:readonly number[];previous:readonly number[]}
export interface KpiBoardOverview {title:string;labels:readonly string[];current:readonly number[];previous:readonly number[];segments?:Readonly<Record<string,KpiBoardSegmentData>>}
export interface KpiBoardFocus {title:string;note?:string;metric:string;unit:string;unitOne?:string;labels:readonly string[];values:readonly number[];previous:number}
/** Caller-supplied figures for one date range. */
export interface KpiBoardRangeData {stats:readonly KpiBoardStat[];overview:KpiBoardOverview;focus:KpiBoardFocus}
export interface KpiBoardOption {id:string;label:string}
export interface KpiBoardAction {label:string;onClick:() => void}

export interface KpiBoardProps {
  /** Figures keyed by range id. Each entry must match a `ranges` id. */
  data:Readonly<Record<string,KpiBoardRangeData>>;
  /** Selectable date ranges. The range picker is hidden when empty. */
  ranges?:readonly KpiBoardOption[];
  /** Controlled range id. */
  range?:string;
  /** Initial range id when uncontrolled. Defaults to the first range. */
  defaultRange?:string;
  onRangeChange?:(id:string) => void;
  /** Selectable overview segments. Requires `data.overview.segments` keyed by id. */
  segments?:readonly KpiBoardOption[];
  /** Controlled segment id. */
  segment?:string;
  /** Initial segment id when uncontrolled. Defaults to the first segment. */
  defaultSegment?:string;
  onSegmentChange?:(id:string) => void;
  /** Caption after the overview and focus deltas. */
  compareLabel?:string;
  /** Label for the current period in the focus legend. */
  currentLabel?:string;
  /** Label for the previous period in the focus legend. */
  previousLabel?:string;
  /** Formats money values. Defaults to USD. */
  formatMoney?:(value:number) => string;
  /** Icon shown next to the focus metric. */
  icon?:ReactNode;
  /** Board heading. */
  title?:string;
  /** Optional button in the focus card header. */
  setup?:KpiBoardAction;
  /** Optional button at the bottom of the focus card. */
  action?:KpiBoardAction;
  /** Set false to turn off decorative animation (count-up, entrance rise, chart transitions). */
  motion?:boolean;
  className?:string;
  style?:CSSProperties & Record<`--${string}`,string|number>;
}

const Original=render as unknown as ComponentType<KpiBoardProps>;
const motionOff='.ui-kbc[data-motion="off"] *, .ui-kbc[data-motion="off"] *::before, .ui-kbc[data-motion="off"] *::after{animation:none!important;transition:none!important}';

/** Range and segment KPI board with stat tiles, an overview chart and a focus metric. All figures come from props. */
export function KpiBoard({ranges=[],...props}:KpiBoardProps){return <><style href="oz-kpi-board-motion" precedence="default">{motionOff}</style><Original ranges={ranges} {...props}/></>;}
