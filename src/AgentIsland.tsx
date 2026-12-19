"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './agent-island-original.js';
export interface AgentIslandStep {id:string;label:string;kind?:'think'|'search'|'read'|'edit'|'run'|'write'|'tool'|'done';detail?:string}
export interface AgentIslandProps {
 steps:AgentIslandStep[];agent?:{id:string;name:string;color?:string};
 status?:'working'|'paused'|'done'|'idle';progress?:number;
 /** Caller-supplied elapsed seconds; no simulated clock. */
 elapsed?:number;summary?:string;open?:boolean;defaultOpen?:boolean;
 onOpenChange?:(open:boolean)=>void;onPauseChange?:(paused:boolean)=>void;onStop?:()=>void;
 label?:string;emptyLabel?:string;maxVisibleSteps?:number;panelWidth?:number;motion?:boolean;className?:string;
 style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Island=render as unknown as ComponentType<AgentIslandProps>;
/** Original morphing agent island. State and progress are supplied by the caller. */
export function AgentIsland({motion=true,className,maxVisibleSteps=3,panelWidth=340,...props}:AgentIslandProps){return <><style href="oz-island-motion" precedence="default">{`.ui-islc.oz-motion-off *, .ui-islc.oz-motion-off *::before, .ui-islc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-islc.oz-motion-off .ui-islc__gone{display:none}`}</style><Island {...props} maxVisibleSteps={Number.isFinite(maxVisibleSteps)?Math.max(1,Math.floor(maxVisibleSteps)):3} panelWidth={Number.isFinite(panelWidth)?Math.max(120,panelWidth):340} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
