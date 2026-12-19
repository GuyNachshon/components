"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './context-map-original.js';
export interface ContextBlock {id:string;kind:'system'|'tools'|'memory'|'file'|'chat'|'result'|'summary';label:string;tokens:number;icon?:ReactNode;detail?:string;items?:{label:string;icon?:ReactNode}[];}
export interface ContextMapAgent {id:string;name:string;model?:string;limit?:number;icon?:ReactNode;}
export interface ContextMapCompaction {before:ContextBlock[];summarized?:string[];dropped?:string[];summary?:string;}
export interface ContextMapProps {blocks:ContextBlock[];limit?:number;model?:string;modelIcon?:ReactNode;agents?:ContextMapAgent[];agent?:string;onAgentChange?:(id:string)=>void;compaction?:ContextMapCompaction|null;view?:'before'|'after';onViewChange?:(view:'before'|'after')=>void;status?:string;onSelect?:(block:ContextBlock|null)=>void;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};}
const Map=render as unknown as ComponentType<ContextMapProps>;
export function ContextMap({motion=true,className,...props}:ContextMapProps){return <><style href="oz-context-map-motion" precedence="default">{`.ui-cmpc.oz-motion-off *,.ui-cmpc.oz-motion-off *::before,.ui-cmpc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Map {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
