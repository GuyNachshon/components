"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-board-original.js';

export type AgentBoardTone = 'orange' | 'blue' | 'purple' | 'teal' | 'pink' | 'green' | 'gray';
export interface AgentBoardAgent {
  id: string;
  name: string;
  logo?: ReactNode;
  tone?: AgentBoardTone;
  /** Omit to show activity while newly appended updates travel along the wires. */
  status?: 'idle' | 'working' | 'failed';
}
export interface AgentBoardProject {
  id: string;
  name: string;
  source?: { name: string; logo?: ReactNode };
  needs?: { agent?: string; text: string };
}
export interface AgentBoardOutput { id: string; name: string; icon?: ReactNode }
export interface AgentBoardLead extends AgentBoardAgent { agents?: string[] }
export interface AgentBoardDestination extends AgentBoardOutput { from?: string[] }
export interface AgentBoardUpdate {
  /** Stable and unique. Append a new ID to animate a new update. */
  id: string;
  agent: string;
  project: string;
  text: string;
  output?: string;
  ref?: string;
}
export interface AgentBoardTarget {
  kind: 'lead' | 'agent' | 'project' | 'output' | 'destination';
  id: string;
}
export interface AgentBoardProps {
  /** IDs must be unique across all node collections for highlighting. */
  agents: AgentBoardAgent[];
  projects: AgentBoardProject[];
  updates: AgentBoardUpdate[];
  outputs?: AgentBoardOutput[];
  /** First listed lead wins if an agent appears in more than one lead. */
  leads?: AgentBoardLead[];
  /** First listed destination wins if an output appears in more than one destination. */
  destinations?: AgentBoardDestination[];
  onReview?: (project: AgentBoardProject) => void;
  onOpen?: (target: AgentBoardTarget) => void;
  highlight?: string | null;
  onHighlight?: (id: string | null) => void;
  title?: string;
  empty?: ReactNode;
  /** Suffix for output totals; use "today" only when supplying today's updates. */
  countLabel?: string;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Board = render as unknown as ComponentType<AgentBoardProps>;
export function AgentBoard({ motion = true, className, ...props }: AgentBoardProps) {
  return <><style href="oz-agent-board-motion" precedence="default">{`.ui-agbc.oz-motion-off *, .ui-agbc.oz-motion-off *::before, .ui-agbc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-agbc.oz-motion-off .ui-agbc__swap-layer[data-leave]{display:none}@media(prefers-reduced-motion:reduce){.ui-agbc *,.ui-agbc *::before,.ui-agbc *::after{animation:none!important;transition:none!important}.ui-agbc__swap-layer[data-leave]{display:none}}`}</style><Board {...props} motion={motion} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
