"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-flame-graph-original.js';

export type FlameMetric = 'time' | 'tokens' | 'cost';
export interface FlameNode {
  /** Stable ID, unique within the tree. */
  id: string;
  name: string;
  kind: 'agent' | 'llm' | 'tool';
  /** Finite, nonnegative milliseconds relative to the beginning of this run. */
  start: number;
  end?: number;
  status?: 'running' | 'done' | 'failed' | 'stopped';
  /** Own usage only; descendant usage is aggregated by the graph. */
  tokens?: number;
  cost?: number;
  model?: string;
  tool?: string;
  detail?: string;
  error?: string;
  color?: string;
  icon?: ReactNode;
  /** Acyclic child tree; never include an ancestor in its descendants. */
  children?: FlameNode[];
}
export interface AgentFlameGraphProps {
  root: FlameNode | null;
  /** Controlled elapsed milliseconds. */
  now?: number;
  /** Epoch milliseconds; enables a live elapsed clock for running nodes. */
  startedAt?: number;
  metric?: FlameMetric;
  defaultMetric?: FlameMetric;
  onMetricChange?: (metric: FlameMetric) => void;
  zoomId?: string | null;
  defaultZoomId?: string | null;
  onZoomChange?: (id: string | null, node: FlameNode) => void;
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  title?: string;
  rootLabel?: string;
  formatCost?: (cost: number) => string;
  /** Requests retry; the consumer updates the run tree when its state changes. */
  onRetry?: (node: FlameNode) => void;
  empty?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Graph = render as unknown as ComponentType<AgentFlameGraphProps>;
export function AgentFlameGraph({ root, empty = 'No run data', motion = true, className, style, ...props }: AgentFlameGraphProps) {
  if (!root) return <div className={className} style={style} role="status">{empty}</div>;
  return <><style href="oz-flame-graph-motion" precedence="default">{`.ui-afgc.oz-motion-off *,.ui-afgc.oz-motion-off *::before,.ui-afgc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Graph {...props} root={root} style={style} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
