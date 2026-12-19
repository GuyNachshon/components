"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './agent-finder-original.js';
export interface FinderFile {
 id:string;name:string;type?:string;logo?:ReactNode;tool?:string;detail?:string;
 size?:string;duration?:string;updated?:string;failed?:boolean;request?:string;response?:string;
}
export interface FinderAgent {
 id:string;name:string;status?:'running'|'waiting'|'failed'|'done'|'idle';
 model?:string;logo?:ReactNode;task?:string;progress?:number;tokens?:number;cost?:number;updated?:string;
 children?:FinderAgent[];files?:FinderFile[];
}
export type FinderAction='open'|'quick-look'|'info'|'pause'|'restart'|'start'|'duplicate'|'copy-id'|'copy-request'|'copy-response'|'remove'|'retry';
export interface AgentFinderProps {
 agents:FinderAgent[];
 title?:string;subtitle?:string;defaultView?:'icons'|'list';
 onOpen?:(agent:FinderAgent)=>void;
 onOpenFile?:(file:FinderFile,owner:FinderAgent)=>void;
 onSelect?:(agent:FinderAgent|null,file?:FinderFile)=>void;
 /** Consumer owns mutations; clipboard actions also copy the requested text. */
 onAction?:(action:FinderAction,agent:FinderAgent,file?:FinderFile)=>void;
 onArrange?:(positions:Record<string,{x:number;y:number}>,folder:FinderAgent|null)=>void;
 formatCost?:(cost:number)=>string;
 empty?:ReactNode;motion?:boolean;className?:string;
 style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Finder=render as unknown as ComponentType<AgentFinderProps>;
export function AgentFinder({motion=true,className,...props}:AgentFinderProps){return <><style href="oz-finder-motion" precedence="default">{`.ui-afdc.oz-motion-off *, .ui-afdc.oz-motion-off *::before, .ui-afdc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Finder {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
