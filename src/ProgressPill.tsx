"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './progress-pill-original.js';

export interface ProgressPillProps {
  /** Task name shown at the top of the pill. */
  title?: string;
  /** Who is working; shown before the current step. */
  name?: string;
  /** Identity that seeds the pixel mark, so the same id always draws the same pattern. */
  agent?: string;
  /** Ordered step labels. The pill shows the label at `step`. */
  steps: string[];
  /** Index of the active step, starting at 0. */
  step?: number;
  /** Shows the finished state at 100%. */
  done?: boolean;
  /** Decorative animation (pulsing mark, sheen, glow). Set false to turn it off. Default true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
}

const Pill=render as unknown as ComponentType<ProgressPillProps>;
/** Compact progress pill for a running task. All content comes from props. */
export function ProgressPill(props:ProgressPillProps){return <Pill {...props}/>;}
