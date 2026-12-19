"use client";
import type {ComponentType,CSSProperties} from 'react';import {render} from './blocked-on-you-original.js';
export interface BlockedAgent {id:string;name:string;color?:string;}
export interface BlockedSpan {id:string;agent:string;kind:'work'|'wait';title:string;ask?:string;start:number|Date;end?:number|Date;}
export interface BlockedOnYouProps {agents:BlockedAgent[];spans:BlockedSpan[];from?:number|Date;to?:number|Date;/** Epoch milliseconds or Date; supplying now disables the internal clock. */now?:number|Date;onResolve?:(span:BlockedSpan)=>void;formatTime?:(milliseconds:number)=>string;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};}
const Blocked=render as unknown as ComponentType<BlockedOnYouProps>;
export function BlockedOnYou({motion=true,className,...props}:BlockedOnYouProps){return <><style href="oz-blocked-on-you-motion" precedence="default">{`.ui-blyc__now > b{white-space:nowrap}.ui-blyc.oz-motion-off *,.ui-blyc.oz-motion-off *::before,.ui-blyc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Blocked {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
