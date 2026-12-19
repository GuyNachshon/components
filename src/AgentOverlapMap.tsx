"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-overlap-map-original.js';
export interface OverlapPerson {id:string;name:string;note?:string;}
export interface OverlapSide {personId:string;agentName:string;harness?:string;}
export interface AgentOverlap {id:string;label:string;title:string;severity:'high'|'medium'|'low';sides:OverlapSide[];}
export interface OverlapHarness {name?:string;logo?:ReactNode;}
export interface AgentOverlapMapProps {
 people:OverlapPerson[];conflicts:AgentOverlap[];harnesses?:Record<string,OverlapHarness>;
 selectedPersonId?:string|null;selectedConflictId?:string|null;highlightedConflictId?:string|null;
 onSelectPerson?:(id:string|null)=>void;onSelectConflict?:(id:string|null)=>void;onHighlightConflict?:(id:string|null)=>void;
 height?:number;title?:string;empty?:ReactNode;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Map=render as unknown as ComponentType<AgentOverlapMapProps>;
export function AgentOverlapMap({motion=true,className,...props}:AgentOverlapMapProps){return <><style href="oz-agent-overlap-map-motion" precedence="default">{`.ui-aomc.oz-motion-off *,.ui-aomc.oz-motion-off *::before,.ui-aomc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Map {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
