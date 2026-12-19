"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './confidence-gate-original.js';
export interface ConfidenceGateDecision {id:string;score:number;title?:string;text?:string;correct?:boolean;source?:{name:string;logo?:ReactNode};output?:{name:string;value:ReactNode}}
export interface ConfidenceGateTarget {label:string;via?:string;logo?:ReactNode}
export interface ConfidenceGateProps {decisions:ConfidenceGateDecision[];model?:{id?:string;name:string;subtitle?:string};auto:ConfidenceGateTarget;review:ConfidenceGateTarget;threshold?:number;defaultThreshold?:number;onThresholdChange?:(threshold:number)=>void;min?:number;window?:number;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Gate=render as unknown as ComponentType<ConfidenceGateProps>;
/** Original threshold visualization. Scores and correctness are consumer data; routing enforcement belongs to the application. */
// Keep the threshold label on one line inside its original narrow marker.
export function ConfidenceGate({motion=true,className,...props}:ConfidenceGateProps){return <><style href="oz-confidence-motion" precedence="default">{`.ui-cgtc__flag{white-space:nowrap}.ui-cgtc.oz-motion-off *, .ui-cgtc.oz-motion-off *::before,.ui-cgtc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Gate {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
