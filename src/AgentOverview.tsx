"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-overview-original.js';

/** An agent shown on a run. `name` is optional; `id` drives the pixel mark. */
export interface AgentOverviewAgent {
  id: string;
  name?: string;
}

/** A labelled end of a transit route, e.g. an airport code and its name. */
export interface AgentOverviewEnd {
  code: string;
  label?: string;
}

/** A single run shown as a progress route. Times are in milliseconds. */
export interface AgentOverviewTransitProps {
  from: AgentOverviewEnd;
  to: AgentOverviewEnd;
  /** Progress from 0 to 1. Values outside the range are clamped. */
  progress?: number;
  /** Estimated time remaining while running. */
  eta?: number;
  /** Total time taken once done. */
  took?: number;
  status?: 'running' | 'done' | 'failed' | 'paused';
  agent?: AgentOverviewAgent;
  title?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** One time bucket of latency. `p50` and `p95` are in milliseconds. */
export interface AgentOverviewLatencyPoint {
  label: string;
  p50: number;
  p95: number;
  runs?: number;
}

/** Latency range chart across time buckets. */
export interface AgentOverviewLatencyProps {
  points: AgentOverviewLatencyPoint[];
  /** Target p95 in milliseconds, drawn as a goal line. */
  target?: number;
  title?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  /** Formats a millisecond value for display. */
  formatMs?: (ms: number) => string;
  className?: string;
}

/** A tool shown in the activity grid. */
export interface AgentOverviewTool {
  id: string;
  name: string;
  color?: string;
}

/** One day of activity. `counts` maps tool id to call count. */
export interface AgentOverviewDay {
  label: string;
  counts: Record<string, number>;
}

/** Tool activity grid across days. */
export interface AgentOverviewActivityProps {
  tools: AgentOverviewTool[];
  days: AgentOverviewDay[];
  /** Unit label for counts, e.g. "calls". */
  unit?: string;
  title?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** One slice of agent time. `ms` is the time spent in milliseconds. */
export interface AgentOverviewSlice {
  id: string;
  label: string;
  ms: number;
  color?: string;
}

/** Stacked time split across slices. */
export interface AgentOverviewTimeSplitProps {
  slices: AgentOverviewSlice[];
  /** Marks the last tick as live. */
  live?: boolean;
  /** Number of ticks in the strip, clamped to 12 to 160. */
  ticks?: number;
  title?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  /** Formats a millisecond value for display. */
  formatDuration?: (ms: number) => string;
  className?: string;
}

/** One run's token usage. `model` refers to a `models` entry by id. */
export interface AgentOverviewRun {
  id: string;
  tokens: number;
  label?: string;
  model?: string;
}

/** A model shown in the token budget legend. */
export interface AgentOverviewModel {
  id: string;
  name: string;
  color?: string;
}

/** Tokens per run against an optional limit. */
export interface AgentOverviewBudgetProps {
  runs: AgentOverviewRun[];
  /** Token limit per run. Runs above it are flagged. */
  limit?: number;
  models?: AgentOverviewModel[];
  title?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  /** Formats a token count for display. */
  formatTokens?: (tokens: number) => string;
  className?: string;
}

/**
 * A run window on a day timeline. `range` is `[startMinute, endMinute]` of the
 * day, so 0 to 1440 spans 24 hours. `start`, `end` and `now` use the same unit.
 */
export interface AgentOverviewWindowProps {
  range: [number, number];
  start?: number;
  end?: number;
  /** Current minute, shown as a live marker while it falls inside the window. */
  now?: number;
  /** Makes the window editable. Called with the new start and end minutes. */
  onChange?: (start: number, end: number) => void;
  /** Snap step in minutes while dragging. Defaults to 5. */
  step?: number;
  agent?: AgentOverviewAgent;
  label?: string;
  title?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** Props for `AgentOverview`. Every field is optional; an empty call renders an empty frame. */
export interface AgentOverviewProps {
  /** Heading above the grid. Omit to hide the heading. */
  title?: string;
  /** Muted line under the heading. */
  subtitle?: string;
  /** Tool activity panel. Omit to hide it. */
  activity?: AgentOverviewActivityProps;
  /** Time split panel. Omit to hide it. */
  timeSplit?: AgentOverviewTimeSplitProps;
  /** Token budget panel. Omit to hide it. */
  budget?: AgentOverviewBudgetProps;
  /** Latency range panel. Omit to hide it. */
  latency?: AgentOverviewLatencyProps;
  /** Run transit panel. Omit to hide it. */
  transit?: AgentOverviewTransitProps;
  /** Run window panel. Omit to hide it. */
  window?: AgentOverviewWindowProps;
  /** Set to false to turn off all animation and transitions. Defaults to true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const AgentOverview = render as unknown as ComponentType<AgentOverviewProps>;
