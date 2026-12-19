"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './inspect-composer-original.js';

export interface InspectComposerProps {
  /** Text shown in the main composer. Empty by default. */
  message?: string;
  /** Line shown above the main composer. Pass null or omit to hide it. */
  above?: string|null;
  /** Approval mode label shown in the toolbar, such as "Auto". */
  mode?: string;
  /** Runs the decorative row-highlight animation. Set false for a static frame. Default true. */
  motion?: boolean;
  /** Extra milliseconds each row highlight stays visible. Default 1600. */
  hold?: number;
  /** Milliseconds before the first highlight starts. Default 600. */
  delay?: number;
  /** Mirror the layout to the opposite side. Default true. */
  mirror?: boolean;
  /** Remove the 3D tilt. Default false. */
  flat?: boolean;
  className?: string;
  style?: CSSProperties;
}

const Original=render as unknown as ComponentType<InspectComposerProps>;
/** Decorative composer preview that highlights its own rows. Content and sizing come from the app. */
export function InspectComposer(props:InspectComposerProps){return <Original {...props}/>;}
