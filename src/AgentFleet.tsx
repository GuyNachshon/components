"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-fleet-original.js';
export type FleetStatus = 'queued' | 'running' | 'waiting' | 'done' | 'failed' | 'stopped';
export type FleetResolution = 'approve' | 'reject' | 'retry' | 'dismiss';
export interface FleetStep {
  title: string;
  tool?: ReactNode;
  /** Defaults to done when omitted. */
  status?: FleetStatus;
  /** Elapsed milliseconds. */
  took?: number;
}
export interface FleetAgent {
  /** Unique across the entire tree. Children must not contain cycles. */
  id: string;
  name: string;
  task: string;
  status: FleetStatus;
  model?: string;
  avatar?: ReactNode;
  tools?: ReactNode[];
  /** Own cost only; totals include descendant costs automatically. */
  cost?: number;
  started?: number;
  ended?: number;
  ask?: string;
  error?: string;
  steps?: FleetStep[];
  children?: FleetAgent[];
}
export interface AgentFleetProps {
  agents: FleetAgent[];
  /** Controlled expanded top-level agent; null collapses every branch. */
  open?: string | null;
  defaultOpen?: string | null;
  onOpenChange?: (id: string | null) => void;
  onSelect?: (agent: FleetAgent) => void;
  /** Available on waiting/failed sub-agents. The parent updates state after resolution. */
  onResolve?: (agent: FleetAgent, action: FleetResolution) => void;
  /** Epoch milliseconds; omit to update elapsed time against the live clock. */
  now?: number;
  formatCost?: (cost: number) => ReactNode;
  title?: string;
  /** Reveals the containing branch and dims nodes outside the path to this agent. */
  highlight?: string;
  empty?: ReactNode;
  emptyChildren?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Fleet = render as unknown as ComponentType<AgentFleetProps>;
export function AgentFleet({ motion = true, className, ...props }: AgentFleetProps) {
  return <><style href="oz-agent-fleet-motion" precedence="default">{`.ui-agfc.oz-motion-off *, .ui-agfc.oz-motion-off *::before, .ui-agfc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Fleet {...props} motion={motion} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
