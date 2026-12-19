"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-ledger-original.js';
export interface LedgerEntry {
  /** Unique stable identity; dependencies refer to these IDs. */
  id: string;
  /** Finite epoch milliseconds. */
  at: number;
  action: string;
  target?: string;
  system: string;
  icon?: ReactNode;
  change?: [before: string, after: string];
  detail?: string;
  dependsOn?: string[];
  reversible?: boolean;
}
export interface AgentLedgerProps {
  entries: LedgerEntry[];
  agent?: string;
  now?: number;
  undone?: string[];
  defaultUndone?: string[];
  /** Receives the selected ID and all reversible dependents. Consumer performs the actual undo. */
  onUndo?: (ids: string[]) => void;
  /** Receives the selected ID and its currently undone dependents. */
  onRedo?: (ids: string[]) => void;
  /** Preview which changes would be affected by undoing this entry. */
  pointAt?: string | null;
  title?: string;
  empty?: ReactNode;
  formatTime?: (at: number, now: number) => string;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Ledger = render as unknown as ComponentType<AgentLedgerProps>;
export function AgentLedger({ motion = true, className, ...props }: AgentLedgerProps) {
 return <><style href="oz-ledger-motion" precedence="default">{`.ui-ldgc.oz-motion-off *,.ui-ldgc.oz-motion-off *::before,.ui-ldgc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-ldgc__act:disabled{cursor:default;opacity:.35}`}</style><Ledger {...props} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
