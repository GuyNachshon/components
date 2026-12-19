"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-consensus-original.js';

export interface ConsensusAgent { id: string; name: string; color?: string }
export interface ConsensusOption { id: string; label: string; detail?: string; icon?: ReactNode }
export interface ConsensusVote {
  agent: string;
  /** Omit while this agent is considering the options. */
  option?: string;
  /** Displayed as dissent when another option reaches consensus. */
  reason?: string;
}
export interface AgentConsensusProps {
  /** Stable, nonempty IDs. Duplicate IDs use their first entry. */
  agents: ConsensusAgent[];
  options: ConsensusOption[];
  /** Controlled display: last valid vote per agent wins. Unknown references are ignored. */
  votes: ConsensusVote[];
  /** Winning votes must EXCEED this fraction of all agents. Defaults to 0.5; ties never win. */
  quorum?: number;
  round?: number;
  title?: string;
  question?: string;
  empty?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Consensus = render as unknown as ComponentType<AgentConsensusProps>;
export function AgentConsensus({ motion = true, className, ...props }: AgentConsensusProps) {
  return <><style href="oz-agent-consensus-motion" precedence="default">{`.ui-cnsc.oz-motion-off *, .ui-cnsc.oz-motion-off *::before, .ui-cnsc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-cnsc.oz-motion-off .ui-cnsc__spark,.ui-cnsc.oz-motion-off [data-gone]{display:none}`}</style><Consensus {...props} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
