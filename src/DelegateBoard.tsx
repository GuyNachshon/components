"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './delegate-board-original.js';
export interface DelegateBoardAgent {id:string;name:string;model?:string;avatar?:ReactNode;/** Remaining time on current task, in minutes. */current?:number;/** Currency amount per minute, using formatCost. */rate?:number}
export interface DelegateBoardTask {id:string;title:string;agentId?:string|null;/** Estimated minutes. */estimate?:number;tools?:ReactNode[]}
export interface DelegateBoardProps {agents:DelegateBoardAgent[];tasks:DelegateBoardTask[];onAssign:(taskId:string,agentId:string|null)=>void;/** Current Unix timestamp in milliseconds, for queue estimates. */now:number;mode?:'manual'|'auto';defaultMode?:'manual'|'auto';onModeChange?:(mode:'manual'|'auto')=>void;suggestion?:{taskId:string;agentId:string};formatCost?:(cost:number)=>string;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Board=render as unknown as ComponentType<DelegateBoardProps>;
/** Drag or keyboard-assign tasks. The caller applies assignments and implements any auto mode. */
export function DelegateBoard({motion=true,className,...props}:DelegateBoardProps){return <><style href="oz-delegate-board-motion" precedence="default">{`.ui-dbc.oz-motion-off *,.ui-dbc.oz-motion-off *::before,.ui-dbc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Board {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
