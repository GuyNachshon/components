"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-branches-original.js';

export interface BranchAgent {
  id: string;
  name: string;
  /** Omit for the root agent. Parents must precede their children. */
  parent?: string;
  start?: number;
  end?: number;
  base?: number;
  summary?: number;
  tone?: 'blue' | 'purple' | 'teal' | 'orange' | 'pink' | 'green';
}
export interface BranchTask {
  id: string;
  agent: string;
  label: string;
  start: number;
  end: number;
  tokens?: number;
  tool?: ReactNode;
  failed?: boolean;
}
export interface AgentBranchesProps {
  title: string;
  agents: BranchAgent[];
  tasks: BranchTask[];
  duration?: number;
  /** Controlled elapsed seconds. Disables internal playback; update from your run. */
  time?: number;
  /** Initial elapsed seconds for optional replay. */
  startAt?: number;
  /** Visible timeline span in seconds. */
  window?: number;
  contextLimit: number;
  /** Explicit opt-in to looping replay of supplied task history. Defaults to false. */
  autoPlay?: boolean;
  speed?: number;
  onTime?: (seconds: number) => void;
  empty?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Branches = render as unknown as ComponentType<AgentBranchesProps>;
export function AgentBranches({ autoPlay = false, startAt = 0, motion = true, className, ...props }: AgentBranchesProps) {
  // Keep the now label on one line inside its original zero-width timeline marker.
  return <><style href="oz-branches-motion" precedence="default">{`.ui-abrc__now>span{white-space:nowrap}.ui-abrc.oz-motion-off *, .ui-abrc.oz-motion-off *::before, .ui-abrc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Branches {...props} autoPlay={autoPlay} startAt={startAt} motion={motion} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
