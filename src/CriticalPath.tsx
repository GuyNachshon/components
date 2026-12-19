"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './critical-path-original.js';
export interface CriticalLane {id:string;name:string;color?:string;model?:string;person?:boolean;logo?:ReactNode;}
export interface CriticalSpan {id:string;name:string;lane:string;/** Times are milliseconds relative to run start. */duration:number;start?:number;deps?:string[];kind?:string;failed?:boolean;logo?:ReactNode;}
export interface CriticalPathChange {durations:Record<string,number>;lanes:Record<string,string>;end:number;baseEnd:number;critical:string[];}
export interface CriticalPathProps {lanes:CriticalLane[];spans:CriticalSpan[];title?:string;step?:number;hint?:string;/** Reports local what-if edits after interaction; replacing spans resets the experiment. */onChange?:(change:CriticalPathChange)=>void;formatDuration?:(milliseconds:number)=>string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};}
const Path=render as unknown as ComponentType<CriticalPathProps>;
export function CriticalPath({motion=true,step=500,className,...props}:CriticalPathProps){return <><style href="oz-critical-path-motion" precedence="default">{`.ui-crpc.oz-motion-off *,.ui-crpc.oz-motion-off *::before,.ui-crpc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Path {...props} step={Number.isFinite(step)&&step>0?step:500} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
