"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './agent-steering-original.js';
export interface AgentSteeringNote {id:string;text:string;picked?:'now'|'next'|boolean}
export interface AgentSteeringStep {id:string;title:string;status?:'pending'|'active'|'done';notes?:AgentSteeringNote[];/** Epoch milliseconds or Date. */startedAt?:number|Date;/** Milliseconds. */duration?:number}
export interface AgentSteeringProps {
 title:string;agent?:string;steps:AgentSteeringStep[];queue:AgentSteeringNote[];status?:'running'|'paused'|'done';startedAt?:number|Date;/** Completed run duration in milliseconds. */duration?:number;
 onQueue?:(text:string)=>void;onInterrupt?:(text:string,queuedId?:string)=>void;onRemove?:(id:string)=>void;
 draft?:string;onDraftChange?:(draft:string)=>void;onPause?:()=>void;onResume?:()=>void;placeholder?:string;highlight?:string[];compose?:boolean;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Steering=render as unknown as ComponentType<AgentSteeringProps>;
/** Original run steps with queued guidance and immediate steering. Data changes belong to the consumer. */
export function AgentSteering({motion=true,className,...props}:AgentSteeringProps){return <><style href="oz-steering-motion" precedence="default">{`.ui-stc.oz-motion-off *, .ui-stc.oz-motion-off *::before,.ui-stc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-stc.oz-motion-off[data-status="running"] .ui-stc__step[data-status="active"] .ui-stc__step-title{background:none;color:var(--ui-stc-ink)}`}</style><Steering {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
