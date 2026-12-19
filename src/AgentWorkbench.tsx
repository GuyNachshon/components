"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-workbench-original.js';
export interface WorkbenchFact {label:string;value?:ReactNode;}
export interface WorkbenchTool {id:string;name:string;logo?:ReactNode;scope?:string;last?:string;when?:string;details?:WorkbenchFact[];}
export interface WorkbenchFile {id:string;name:string;logo?:ReactNode;meta?:string;details?:WorkbenchFact[];}
export interface WorkbenchStep {id:string;text:string;/** Tool ID, or reserved user/files connection. */at:string;running?:boolean;}
export type WorkbenchSelection={kind:'agent'|'tool'|'file';id:string}|null;
export interface AgentWorkbenchProps {
 user:{name:string;message?:string;avatar?:ReactNode;photo?:string};agent:{id:string;name:string;subtitle?:string;details?:WorkbenchFact[]};
 /** Tool IDs must not use reserved user/files connection IDs. */tools:WorkbenchTool[];files?:WorkbenchFile[];steps:WorkbenchStep[];reading?:string;done?:boolean;title?:string;
 onInspect?:(selection:WorkbenchSelection)=>void;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Workbench=render as unknown as ComponentType<AgentWorkbenchProps>;
export function AgentWorkbench({motion=true,className,...props}:AgentWorkbenchProps){return <><style href="oz-agent-workbench-motion" precedence="default">{`.ui-awbc.oz-motion-off *,.ui-awbc.oz-motion-off *::before,.ui-awbc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-awbc.oz-motion-off [data-leaving]{display:none}`}</style><Workbench {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
