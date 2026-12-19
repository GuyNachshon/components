"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-issue-stack-original.js';
export interface IssueStackOwner { id: string; name: string; color?: string; working?: boolean; }
export interface StackIssue {
  id: string;
  title: string;
  text?: string;
  time?: string;
  icon?: ReactNode;
  color?: string;
  priority?: 'urgent' | 'high' | 'medium' | 'low';
  users?: number;
  diff?: { add: number; del: number };
  ref?: { kind: 'pr' | 'merged' | 'branch'; label: string };
  owner?: IssueStackOwner;
}
export interface AgentIssueStackProps {
  issues: StackIssue[];
  variant?: 'stack' | 'cycle';
  /** Presentation-only cycling; does not change issue data. Pauses on hover/focus. */
  autoPlay?: boolean;
  interval?: number;
  index?: number;
  defaultIndex?: number;
  onChange?: (issue: StackIssue, index: number) => void;
  label?: string;
  empty?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Stack = render as unknown as ComponentType<AgentIssueStackProps>;
export function AgentIssueStack({ autoPlay = false, motion = true, className, ...props }: AgentIssueStackProps) {
  return <><style href="oz-issue-stack-motion" precedence="default">{`.ui-aisc.oz-motion-off *,.ui-aisc.oz-motion-off *::before,.ui-aisc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Stack {...props} autoPlay={autoPlay} motion={motion} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
