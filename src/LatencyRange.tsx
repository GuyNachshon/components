"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./latency-range-original.js';
export interface LatencyPoint{label:string;/** Percentiles in milliseconds. A missing percentile uses the other supplied value. */p50?:number;p95?:number;runs?:number}
export interface LatencyRangeProps{points:LatencyPoint[];target?:number;title?:string;icon?:ReactNode;actionLabel?:string;onAction?:()=>void;formatMs?:(milliseconds:number)=>string;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Range=render as unknown as ComponentType<LatencyRangeProps>;
export function LatencyRange({motion=true,className,...props}:LatencyRangeProps){return <><style href="oz-latency-range-motion" precedence="default">{`.ui-ltrc.oz-motion-off *,.ui-ltrc.oz-motion-off *::before,.ui-ltrc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Range {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
