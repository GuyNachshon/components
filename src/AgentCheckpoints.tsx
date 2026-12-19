"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-checkpoints-original.js';
export interface AgentCheckpoint {
  id: string;
  /** Earlier checkpoint ID. Supply records in chronological order. */
  parent?: string;
  title: string;
  status?: 'done' | 'running' | 'failed' | 'stopped';
  icon?: ReactNode;
  /** Elapsed milliseconds. */
  at?: number;
  files?: number;
  cost?: number;
}
export interface AgentCheckpointsProps {
  checkpoints: AgentCheckpoint[];
  /** Current checkpoint ID; defaults to the last record. */
  head?: string;
  /** Requests a rewind; the consumer owns head and checkpoint history. */
  onRewind?: (checkpoint: AgentCheckpoint) => void;
  title?: string;
  task?: string;
  formatTime?: (milliseconds: number) => string;
  formatCost?: (cost: number) => string;
  empty?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Checkpoints = render as unknown as ComponentType<AgentCheckpointsProps>;
export function AgentCheckpoints({ motion = true, className, ...props }: AgentCheckpointsProps) {
  return <><style href="oz-checkpoints-motion" precedence="default">{`.ui-ackc.oz-motion-off *, .ui-ackc.oz-motion-off *::before, .ui-ackc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-ackc.oz-motion-off .ui-ackc__name{background:none!important;color:var(--ui-ackc-ink)!important}.ui-ackc.oz-motion-off .ui-ackc__glint{display:none}`}</style><Checkpoints {...props} motion={motion} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
