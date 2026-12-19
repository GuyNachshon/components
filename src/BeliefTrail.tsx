"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './belief-trail-original.js';
export interface BeliefTrailSource {id:string;title?:string;domain?:string;href?:string;icon?:ReactNode;note?:string;/** Caller-supplied score from 0–100; absent/null means reading. */belief?:number|null}
export interface BeliefTrailProps {sources:BeliefTrailSource[];agent:{id:string;name:string;color?:string};prior?:number;/** Total expected source count; reserves pending rows. */expected?:number;labels?:{no?:string;yes?:string};title?:string;question?:string;emptyLabel?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Trail=render as unknown as ComponentType<BeliefTrailProps>;
/** Original source-by-source trajectory. Scores are supplied by the application, not calculated by this UI. */
export function BeliefTrail({motion=true,className,...props}:BeliefTrailProps){return <><style href="oz-belief-motion" precedence="default">{`.ui-btrc.oz-motion-off *, .ui-btrc.oz-motion-off *::before,.ui-btrc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Trail {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
