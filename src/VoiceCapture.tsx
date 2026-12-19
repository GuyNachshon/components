"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './voice-capture-original.js';

export interface VoiceCaptureProps {
  /** Seconds elapsed in the current capture, shown as m:ss. Caller-driven; defaults to 0. */
  elapsed?: number;
  /** Level per bar, each 0 to 1, oldest first. Caller-driven; omitted means an empty well. */
  levels?: number[];
  /** Set to false to stop the glow drift and recording-dot blink. Defaults to true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties & {[variable:`--${string}`]:string|number};
}

const Original=render as unknown as ComponentType<VoiceCaptureProps>;
/** Voice recording indicator with level bars and elapsed time. Every value comes from the caller. */
export function VoiceCapture(props:VoiceCaptureProps){return <Original {...props}/>;}
