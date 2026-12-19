"use client";
import type {ComponentType,CSSProperties,ReactNode}from'react';
import{RunTransitOriginal}from './run-transit-original.js';
export interface RunTransitEndpoint {code:string;label?:string}
export interface RunTransitProps {from:RunTransitEndpoint;to:RunTransitEndpoint;/** Completion 0–1 supplied by your run. */progress:number;/** Remaining and elapsed durations in milliseconds. */eta?:number;took?:number;status?:'running'|'paused'|'failed'|'done';agent?:{id:string;name:string};title?:string;icon?:ReactNode;actionLabel?:string;onAction?:()=>void;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
/** Original transit progress display; never advances progress or executes the transfer itself. */
const Original = RunTransitOriginal as unknown as ComponentType<RunTransitProps>;
export function RunTransit(props:RunTransitProps){return <><style href="oz-run-transit-motion" precedence="default">{`.ui-rtrc[data-motion="off"] *, .ui-rtrc[data-motion="off"] *::before, .ui-rtrc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>;}
