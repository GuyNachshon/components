"use client";
import type {ComponentType,CSSProperties} from 'react';import {render} from './diff-timeline-original.js';
export interface DiffTimelineEdit {/** Seconds since run start. */at:number;file:string;added:number;removed:number;diff?:{kind:'add'|'del'|'context';text:string}[]}
export interface DiffTimelineProps {agent:{id:string;name:string};context?:string;edits:DiffTimelineEdit[];/** Seconds since run start; defaults to the final edit. */elapsed?:number;/** Chart duration in seconds. */duration?:number;live?:boolean;maxRows?:number;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Timeline=render as unknown as ComponentType<DiffTimelineProps>;
// Original absolute tick labels need intrinsic width at the right chart edge.
export function DiffTimeline({motion=true,className,duration,...props}:DiffTimelineProps){return <><style href="oz-diff-timeline-motion" precedence="default">{`.ui-dtlc__axis > span{white-space:nowrap}.ui-dtlc.oz-motion-off *,.ui-dtlc.oz-motion-off *::before,.ui-dtlc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Timeline {...props} duration={duration===undefined?undefined:Number.isFinite(duration)?Math.max(1,duration):undefined} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
