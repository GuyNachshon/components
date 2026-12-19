"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-recap-original.js';
export type RecapState='open'|'working'|'resolved'|'undone';
export interface RecapEvent {id:string;at:number|Date|string;kind:'done'|'needs'|'failed';title:string;detail?:string;logo?:ReactNode;count?:number;action?:string;doneLabel?:string;}
export interface AgentRecapProps {
 events:RecapEvent[];since:number|Date|string;until?:number|Date|string;title?:string;
 onAction?:(event:RecapEvent,action:'review'|'primary')=>void|Promise<void>;
 onUndo?:(event:RecapEvent)=>void;onRedo?:(event:RecapEvent)=>void;
 states?:Record<string,RecapState>;onStateChange?:(id:string,state:RecapState)=>void;
 limit?:number;board?:boolean;replay?:number;locale?:string;onHover?:(event:RecapEvent|null)=>void;
 motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Recap=render as unknown as ComponentType<AgentRecapProps>;
export function AgentRecap({motion=true,replay=1800,limit=3,className,...props}:AgentRecapProps){return <><style href="oz-agent-recap-motion" precedence="default">{`.ui-rcp.oz-motion-off *,.ui-rcp.oz-motion-off *::before,.ui-rcp.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-rcp__btn:disabled{cursor:default;opacity:.45}`}</style><Recap {...props} limit={Number.isFinite(limit)?Math.max(0,Math.floor(limit)):3} replay={motion?replay:0} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
