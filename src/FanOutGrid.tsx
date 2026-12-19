"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './fan-out-grid-original.js';
export interface FanOutTask {id:string;label:string;status:'done'|'running'|'retrying'|'failed'|'queued';worker?:string;/** Milliseconds relative to job start, using the same clock as now. */start?:number;end?:number;cost?:number;attempts?:number;error?:string;result?:string;}
export interface FanOutGridProps {tasks:FanOutTask[];job?:string;workers?:number;now?:number;title?:string;icon?:ReactNode;onRetry?:(taskIds:string[])=>void;onSelect?:(task:FanOutTask|null)=>void;formatCost?:(cost:number)=>string;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number};}
const Grid=render as unknown as ComponentType<FanOutGridProps>;
export function FanOutGrid({motion=true,className,...props}:FanOutGridProps){return <><style href="oz-fan-out-grid-motion" precedence="default">{`.ui-fogc.oz-motion-off *,.ui-fogc.oz-motion-off *::before,.ui-fogc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Grid {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
