"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-lanes-original.js';
export interface LaneAgent { id: string; name: string; model?: string; avatar?: ReactNode }
export interface LaneTask {
  id: string; agentId: string; title: string;
  status: 'done' | 'running' | 'waiting' | 'failed';
  /** Epoch milliseconds or a valid Date. */
  start: number | Date;
  end?: number | Date;
  /** Destination task ID. */
  handoffTo?: string;
  tools?: ReactNode[]; ask?: string; summary?: string[];
}
export interface AgentLanesProps {
  agents: LaneAgent[]; tasks: LaneTask[];
  /** Positive visible time window in milliseconds. Defaults to thirty minutes. */
  span?: number;
  /** Epoch milliseconds; omit for a live clock. */
  now?: number;
  onApprove?: (task: LaneTask) => void; onReject?: (task: LaneTask) => void;
  onOpen?: (task: LaneTask) => void;
  title?: string; highlight?: string; motion?: boolean; empty?: ReactNode;
  className?: string; style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Original = render as unknown as ComponentType<AgentLanesProps>;
export function AgentLanes({ agents, tasks, span = 1_800_000, motion = true, empty = 'No agents', className, style, ...props }: AgentLanesProps) {
  if (!agents.length) return <div role="status" className={className} style={style}>{empty}</div>;
  const known = new Set(agents.map(agent => agent.id));
  return <><style href="oz-agent-lanes-motion" precedence="default">{`.ui-alc.oz-motion-off *,.ui-alc.oz-motion-off *::before,.ui-alc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-alc__now>span{white-space:nowrap}.ui-alc__btn:disabled{opacity:.45;cursor:not-allowed}`}</style><Original {...props} agents={agents} tasks={tasks.filter(task => known.has(task.agentId))} span={Number.isFinite(span) && span > 0 ? span : 1_800_000} motion={motion} style={style} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
