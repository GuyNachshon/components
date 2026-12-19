"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './agent-mode-original.js';

export interface AgentModeProps {
  /** Composer text shown before the agent is targeted. Default: "Ask anything". */
  placeholder?: string;
  /** Composer text shown when the agent is targeted (hover or `active`). Default: "Give the agent a task". */
  agentPlaceholder?: string;
  /** Label beside the agent pill. Default: "Agent". */
  label?: string;
  /** Stable agent identifier; it seeds the pixel mark shown in the pill. Default: "agent". */
  agent?: string;
  /** Forces the targeted state on (true) or off (false). Omit to follow hover only. */
  active?: boolean;
  /** Decorative animation. Set false to hold the static frame. Default: true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties & {[variable:`--${string}`]:string|number};
}

const Original=render as unknown as ComponentType<AgentModeProps>;
/** Decorative agent-mode composer preview. Every value comes from the caller; nothing is simulated. */
export function AgentMode(props:AgentModeProps){return <Original {...props}/>;}
