"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-cursors-original.js';
export interface CursorAgent { id: string; name: string; avatar?: ReactNode; color?: string; tint?: string; cost?: number }
export interface CursorTextBlock { id: string; kind?: 'paragraph' | 'title' | 'heading' | 'item' | 'code'; text: string }
export interface CursorTableCell { id: string; text: string; tone?: 'gray' | 'blue' | 'green' | 'amber' }
export interface CursorTableBlock { id: string; kind: 'table'; rows: CursorTableCell[][]; addRow?: boolean }
export interface CursorImageBlock {
  id: string; kind: 'image'; src?: string; alt?: string; text?: string; loading?: boolean;
  /** Fraction of document width, clamped to 0.2–1. */
  width?: number;
  ratio?: number;
  float?: 'left' | 'right';
  /** Optional actual asset dimensions; no invented image resolution is displayed. */
  dimensions?: string;
}
export type CursorBlock = CursorTextBlock | CursorTableBlock | CursorImageBlock;
export interface CursorSuggestion { id: string; agent: string; block: string; at: number; remove?: number; insert?: string; note?: string }
export interface CursorComment { id: string; agent: string; block: string; text: string; at?: number; x?: number; y?: number; open?: boolean; time?: string }
export interface AgentCursor {
  block: string;
  /** UTF-16 character offset into the block, or into the suggestion named by `in`. */
  at?: number;
  in?: string;
  /** Nonnegative selection length in UTF-16 characters. */
  select?: number;
  doing?: string;
  typing?: boolean;
  point?: 'corner';
  press?: boolean;
}
export interface AgentCursorsProps {
  agents: CursorAgent[];
  /** IDs must be unique across blocks, table cells, comments and suggestions. */
  blocks: CursorBlock[];
  cursors: Record<string, AgentCursor | null | undefined>;
  suggestions?: CursorSuggestion[];
  comments?: CursorComment[];
  /** Parent applies accepted edits and adjusts other suggestion/cursor offsets. */
  onAccept?: (suggestion: CursorSuggestion) => void;
  onReject?: (suggestion: CursorSuggestion) => void;
  onAcceptAll?: () => void;
  onResolveComment?: (comment: CursorComment) => void;
  onReply?: (comment: CursorComment, text: string) => void;
  onAddRow?: (table: CursorTableBlock) => void;
  following?: string | null;
  onFollowingChange?: (agentId: string | null) => void;
  tabs?: { id: string; label: string }[];
  tab?: string;
  onTabChange?: (id: string) => void;
  /** Optional faded viewport height in pixels. Omit for the entire document. */
  height?: number;
  formatCost?: (cost: number) => ReactNode;
  title?: string;
  motion?: boolean;
  className?: string;
  style?: CSSProperties & { [variable: `--${string}`]: string | number };
}
const Cursors = render as unknown as ComponentType<AgentCursorsProps>;
export function AgentCursors({ motion = true, className, ...props }: AgentCursorsProps) {
  return <><style href="oz-agent-cursors-motion" precedence="default">{`.ui-acuc.oz-motion-off *, .ui-acuc.oz-motion-off *::before, .ui-acuc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-acuc.oz-motion-off .ui-acuc__cursor[data-gone]{display:none}`}</style><Cursors {...props} className={[className, !motion && 'oz-motion-off'].filter(Boolean).join(' ')} /></>;
}
