"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-findings-original.js';
export interface FindingsAgent {
  id: string;
  name: string;
  model?: string;
  avatar?: ReactNode;
  total: number;
  done: number;
  step?: string;
  /** Omit to derive running/done from check counts. */
  status?: 'running' | 'done' | 'failed';
}
export interface AgentFinding {
  id: string;
  agentId: string;
  severity: 'critical' | 'warning' | 'note';
  title: string;
  location?: string;
  at?: Date | number | string;
}
export interface AgentFindingsProps {
  agents: FindingsAgent[];
  findings: AgentFinding[];
  title?: string;
  /** Visible feed rows, defaults to four; newest findings appear first. */
  rows?: number;
  /** Current epoch milliseconds. Supply for deterministic rendering; otherwise clock refreshes every 5s. */
  now?: number;
  onOpen?: (finding: AgentFinding) => void;
  /** Optional controlled agent filter. Null displays all findings. */
  selectedAgent?: string | null;
  onAgentChange?: (agentId: string | null) => void;
  /** Receives parsed epoch milliseconds (NaN if missing/invalid) and the current clock. */
  formatTime?: (at: number, now: number) => ReactNode;
  emptyAgents?: ReactNode;
  emptyFindings?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Findings = render as unknown as ComponentType<AgentFindingsProps>;
export function AgentFindings({ motion = true, className, ...props }: AgentFindingsProps) {
  return <><style href="oz-agent-findings-motion" precedence="default">{`.ui-afc.oz-motion-off *, .ui-afc.oz-motion-off *::before, .ui-afc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Findings {...props} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
