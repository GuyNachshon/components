"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-handoff-original.js';

export interface HandoffAgent {
  id: string;
  name: string;
  model?: string;
  avatar?: ReactNode;
  description?: string;
  cost?: number;
}
export interface HandoffTask {
  id: string;
  title: string;
  description?: string;
  logo?: ReactNode;
  status: 'todo' | 'working' | 'done' | 'warning';
  agent?: string;
  note?: string;
  tools?: { id: string; name: string; logo?: ReactNode; detail?: string }[];
}
export interface HandoffContextItem {
  id: string;
  label: string;
  kind: 'file' | 'source' | 'fact' | 'decision' | 'note';
  lost?: boolean;
  why?: string;
}
export interface AgentHandoffRecord {
  id: string;
  from: string;
  to: string;
  /** The original board matches the task title; titles must be unique. */
  task: string;
  items: HandoffContextItem[];
}
export interface AgentHandoffProps {
  /** Ordered left to right. Queues connect adjacent agents. */
  agents: HandoffAgent[];
  tasks: HandoffTask[];
  handoffs: AgentHandoffRecord[];
  onAssign?: (task: HandoffTask, agent: HandoffAgent) => void;
  onRestore?: (handoff: AgentHandoffRecord, item: HandoffContextItem) => void;
  /** Defaults to USD. Return null to hide a cost. */
  formatCost?: (cost: number) => string | null;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Board = render as unknown as ComponentType<AgentHandoffProps>;
export function AgentHandoff({ motion = true, className, ...props }: AgentHandoffProps) {
  return <><style href="oz-handoff-motion" precedence="default">{`.ui-ahc.oz-motion-off *, .ui-ahc.oz-motion-off *::before, .ui-ahc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-ahc.oz-motion-off .ui-ahc__swap-layer[data-leaving]{display:none}@media(prefers-reduced-motion:reduce){.ui-ahc *,.ui-ahc *::before,.ui-ahc *::after{animation:none!important;transition:none!important}.ui-ahc__swap-layer[data-leaving]{display:none}}`}</style><Board {...props} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
