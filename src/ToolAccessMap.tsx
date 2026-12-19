"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './tool-access-map-original.js';
export interface ToolAccessCall {id:string;status:'running'|'done'|'failed';input?:unknown;output?:unknown;error?:string;/** Milliseconds since run start. */at?:number;duration?:number;replay?:boolean}
export interface ToolAccessTool {id:string;name:string;description?:string;icon?:ReactNode;calls?:ToolAccessCall[]}
export interface ToolAccessAgent {id:string;name:string;avatar?:ReactNode;model?:string;status:'queued'|'running'|'waiting'|'done'|'failed';task?:string;tools:ToolAccessTool[]}
export interface ToolAccessMapProps {agents:ToolAccessAgent[];tools?:ToolAccessTool[];agent?:string;defaultAgent?:string;onAgentChange?:(id:string)=>void;/** Requests a replay; application executes it and supplies resulting calls. */onReplay?:(call:ToolAccessCall,input:unknown,tool:ToolAccessTool,agent:ToolAccessAgent)=>void;formatTime?:(milliseconds:number)=>string;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Map=render as unknown as ComponentType<ToolAccessMapProps>;
export function ToolAccessMap({motion=true,className,...props}:ToolAccessMapProps){return <><style href="oz-tool-access-map-motion" precedence="default">{`.ui-tamc.oz-motion-off *,.ui-tamc.oz-motion-off *::before,.ui-tamc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Map {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
