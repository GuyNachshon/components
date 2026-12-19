"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './voice-orb-original.js';

export type VoiceOrbState = 'idle'|'listening'|'thinking'|'speaking';
export interface VoiceOrbProps {
  /** Current voice state. Defaults to 'idle'. */
  state?:VoiceOrbState;
  /** Caller-driven audio level from 0 to 1, used while listening or speaking. Defaults to 0. */
  level?:number;
  /** Diameter in pixels. Defaults to 220. */
  size?:number;
  /** Number of particles on the sphere. Defaults to 520. */
  dots?:number;
  /** Particle colour in any CSS colour. Defaults to the theme accent. */
  accent?:string;
  /** true shows the default state labels, false hides them, or an object overrides label text per state. */
  label?:boolean|Partial<Record<VoiceOrbState,string>>;
  /** Respond to pointer movement over the orb. Defaults to true. */
  interactive?:boolean;
  /** When set, the orb renders as a button and calls this on press. */
  onPress?:() => void;
  /** Turn off decorative animation, including the JavaScript render loop. Defaults to true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
}

const Orb=render as unknown as ComponentType<VoiceOrbProps>;
/** Animated voice-assistant orb. Every value comes from the caller; nothing is simulated. */
export function VoiceOrb(props:VoiceOrbProps){return <Orb {...props}/>;}
