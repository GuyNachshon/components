"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-timing-original.js';
export interface TimingParticipant {id:string;name:string;kind?:'agent'|'person';color?:string;}
export interface TimingSegment {id?:string;who:string;state:'thinking'|'tool'|'waiting';start:number;end?:number|null;label?:string;}
export interface TimingHandoff {id?:string;from:string;to:string;at:number;label?:string;}
export type TimingSelection={segment:TimingSegment}|{handoff:TimingHandoff}|null;
export interface AgentTimingProps {
 participants:TimingParticipant[];segments:TimingSegment[];handoffs?:TimingHandoff[];
 /** Relative seconds. Omit now for a completed run; omit segment end while it is active. */now?:number;duration?:number;title?:string;
 /** Hover/keyboard inspection; receives normalized source records. */onInspect?:(selection:TimingSelection)=>void;
 empty?:ReactNode;emptyActivity?:ReactNode;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Timing=render as unknown as ComponentType<AgentTimingProps>;
export function AgentTiming({motion=true,className,...props}:AgentTimingProps){return <><style href="oz-agent-timing-motion" precedence="default">{`.ui-atgc.oz-motion-off *,.ui-atgc.oz-motion-off *::before,.ui-atgc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Timing {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
