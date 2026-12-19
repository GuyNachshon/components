"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './agent-graph-original.js';
export interface AgentGraphNode {
 id:string;name:string;kind:'agent'|'tool'|'user';lead?:boolean;
 status?:'idle'|'working'|'waiting'|'error'|'done';
 short?:string;detail?:string;doing?:string;icon?:ReactNode;cost?:number;
}
export interface AgentGraphCall {
 id:string;from:string;to:string;
 /** Epoch milliseconds; use the same time basis as now. */
 at:number;
 status?:'pending'|'ok'|'error';label?:string;ms?:number;
}
export interface AgentGraphProps {
 nodes:AgentGraphNode[];
 calls?:AgentGraphCall[];
 edges?:[string,string][];
 /** Controlled clock in milliseconds. Omitting this uses the real clock. */
 now?:number;
 heatWindow?:number;
 onSelect?:(node:AgentGraphNode|null)=>void;
 height?:number;formatCost?:(cost:number)=>string;title?:string;
 motion?:boolean;className?:string;
 style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Graph=render as unknown as ComponentType<AgentGraphProps>;
export function AgentGraph({motion=true,className,...props}:AgentGraphProps){return <><style href="oz-graph-motion" precedence="default">{`.ui-aggc.oz-motion-off *, .ui-aggc.oz-motion-off *::before, .ui-aggc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Graph {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
