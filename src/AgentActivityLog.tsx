"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-activity-log-original.js';

export interface ActivityLogAgent {
  id: string;
  name: string;
  color?: string;
  person?: boolean;
}
export interface AgentActivityEntry {
  id: string;
  kind: 'read' | 'edit' | 'tool' | 'message' | 'test' | 'ask' | 'done' | 'error';
  action: string;
  agent?: string;
  group?: string;
  thread?: string;
  merges?: string[];
  at?: Date | string | number;
  status?: 'running' | 'done' | 'failed';
  chip?: { label: string; icon?: ReactNode; href?: string };
  after?: string;
  badge?: string;
  quote?: string;
  answer?: 'approved' | 'denied';
}
export interface AgentActivityLogProps {
  entries: AgentActivityEntry[];
  agents?: ActivityLogAgent[];
  onAnswer?: (entry: AgentActivityEntry, answer: 'approved' | 'denied') => void;
  title?: string;
  task?: string;
  formatTime?: (date: Date) => string;
  empty?: ReactNode;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Log = render as unknown as ComponentType<AgentActivityLogProps>;
export function AgentActivityLog({ motion = true, className, ...props }: AgentActivityLogProps) {
  return <><style href="oz-activity-log-motion" precedence="default">{`.ui-aalc.oz-motion-off *, .ui-aalc.oz-motion-off *::before, .ui-aalc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-aalc.oz-motion-off .ui-aalc__live{background:none;color:var(--ui-aalc-muted)}.ui-aalc.oz-motion-off .ui-aalc__entry{mask:none}.ui-aalc.oz-motion-off .ui-aalc__pulse{display:none}`}</style><Log {...props} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
