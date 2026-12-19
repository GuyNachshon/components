"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './agent-router-original.js';
export interface RouterAgent {id:string;name:string;model?:string;modelLogo?:ReactNode;logo?:ReactNode;human?:boolean;color?:string;status?:'active'|'idle'|'waiting'|'paused'|'done'|'failed';activity?:string;load?:number;queue?:number;}
export interface RouterRequest {id:string;title:string;from?:string;channel?:'email'|'chat'|'ticket'|'call'|'slack';icon?:ReactNode;preview?:string;status:'new'|'routing'|'routed'|'escalated'|'done';to?:string;confidence?:number;scores?:Record<string,number>;reason?:string;tags?:Array<string|{label:string;color?:string}>;}
export interface AgentRouterProps {
 /** Stable unique IDs; request destinations reference agent IDs. Scores/load/confidence use 0–1. */
 router:RouterAgent;agents:RouterAgent[];requests:RouterRequest[];title?:string;
 layout?:'lanes'|'columns';/** Request limit in columns and narrow layouts. */max?:number;
 onSelect?:(request:RouterRequest)=>void;onReroute?:(request:RouterRequest,agentId:string)=>void;
 motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Router=render as unknown as ComponentType<AgentRouterProps>;
export function AgentRouter({motion=true,max=4,className,...props}:AgentRouterProps){return <><style href="oz-agent-router-motion" precedence="default">{`.ui-artrc.oz-motion-off *,.ui-artrc.oz-motion-off *::before,.ui-artrc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-artrc.oz-motion-off .ui-artrc__link{stroke-dashoffset:0}`}</style><Router {...props} motion={motion} max={Number.isFinite(max)?Math.max(1,Math.floor(max)):4} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
