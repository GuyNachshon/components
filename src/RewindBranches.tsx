"use client";
import type {ComponentType, CSSProperties, ReactNode } from 'react';
import { RewindBranchesOriginal } from './rewind-branches-original.js';
export interface RewindTask { id: string; label: string; /** Seconds from the run's origin. */ start: number; end: number; tokens?: number; failed?: boolean; tool?: ReactNode }
export interface RewindCheckpoint { id: string; at: number; label: string }
export interface RewindBranch { id: string; name: string; /** Parent must occur earlier in branches; checkpoint belongs to that parent. */ parent?: string; checkpoint?: string; tone?: 'blue'|'purple'|'teal'|'orange'|'pink'|'green'; tasks: readonly RewindTask[]; checkpoints?: readonly RewindCheckpoint[]; result?: { ok: boolean; label: string }; /** Actual initial tokens, excluding inherited checkpoint tokens. */ base?: number }
export interface RewindBranchesProps { title?: string; branches: readonly RewindBranch[]; agentId?: string; contextLimit?: number; /** Position in the original presentation timeline, 0–1. Defaults to the full recorded history. Does not execute tasks. */ playbackProgress?: number; /** Relative timeline speed used to allocate task spans versus rewind transitions. */ speed?: number; playing?: boolean; onPlayingChange?: (playing: boolean) => void; motion?: boolean; className?: string; style?: CSSProperties & Record<`--${string}`, string|number> }
/** Recorded attempts, checkpoint ancestry, and token usage in the original animated composition. */
const Original = RewindBranchesOriginal as unknown as ComponentType<RewindBranchesProps>;
export function RewindBranches({title='Run history',branches,...props}: RewindBranchesProps) { return <><style href="oz-rewind-branches-motion" precedence="default">{`.ui-rwbc[data-motion="off"] *, .ui-rwbc[data-motion="off"] *::before, .ui-rwbc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original title={title} branches={branches} {...props}/></>; }
