"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './threat-model-original.js';
export interface ThreatModelNode {id:string;name:string;detail?:string;kind:'person'|'agent'|'store'|'service';col:number;row:number;photo?:string;logo?:ReactNode;color?:string;tags?:string[]}
export interface ThreatModelFlow {id:string;from:string;to:string;label:string;data?:'public'|'internal'|'pii'|'secret';encrypted?:boolean;redacted?:boolean;risk?:{level:'medium'|'high';title:string;fix?:string}}
export interface ThreatModelBoundary {id:string;label:string;nodes:string[]}
export interface ThreatModelProps {name:string;nodes:ThreatModelNode[];flows:ThreatModelFlow[];boundaries?:ThreatModelBoundary[];/** Highlight an actual flow reported by the application. */activeFlow?:string;/** IDs whose risks the application has resolved. */resolved?:string[];onResolve?:(flowId:string)=>void;/** Visual particle travel time in milliseconds. */pace?:number;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Model=render as unknown as ComponentType<ThreatModelProps>;
export function ThreatModel({motion=true,className,...props}:ThreatModelProps){return <><style href="oz-threat-model-motion" precedence="default">{`.ui-tmc.oz-motion-off *,.ui-tmc.oz-motion-off *::before,.ui-tmc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Model {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
