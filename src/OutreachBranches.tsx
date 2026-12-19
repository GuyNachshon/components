"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './outreach-branches-original.js';

export interface OutreachBranchesTiles {
  /** Content for the left tile (56 x 56 viewBox units), e.g. an icon. */
  left?: ReactNode;
  /** Content for the centre tile (64 x 64 viewBox units). */
  center?: ReactNode;
  /** Content for the right tile (56 x 56 viewBox units). */
  right?: ReactNode;
}
export interface OutreachBranchesProps {
  /** Tile content supplied by the caller. Empty tiles render as plain white squares. */
  tiles?: OutreachBranchesTiles;
  /** Accessible description of the diagram. */
  label?: string;
  /** Set to false to stop the decorative flowing lines. Defaults to true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties & {[variable:`--${string}`]:string|number};
}

const Diagram=render as unknown as ComponentType<OutreachBranchesProps>;
/** Decorative diagram of one trunk branching into three tiles. Tile content comes from the app. */
export function OutreachBranches(props:OutreachBranchesProps){return <Diagram {...props}/>;}
