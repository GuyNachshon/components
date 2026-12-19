"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';
import{render}from'./agent-time-split-original.js';
export interface TimeSlice{id:string;label:string;ms:number;color?:string}
export interface AgentTimeSplitProps{slices:TimeSlice[];/** Marks the first slice live without inventing elapsed time. */live?:boolean;ticks?:number;title?:string;icon?:ReactNode;actionLabel?:string;onAction?:()=>void;formatDuration?:(milliseconds:number)=>string;emptyLabel?:string;otherLabel?:(count:number)=>string;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<AgentTimeSplitProps>;
export function AgentTimeSplit({motion=true,className,...props}:AgentTimeSplitProps){return <><style href="oz-time-split-motion" precedence="default">{`.ui-atsc.oz-motion-off *,.ui-atsc.oz-motion-off *::before,.ui-atsc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
