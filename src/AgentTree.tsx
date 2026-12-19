"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './agent-tree-original.js';

export type AgentTreeStatus = 'queued'|'running'|'waiting'|'done'|'failed'|'stopped';
export interface AgentTreeAgent {id:string;name:string;status:AgentTreeStatus;task?:string;model?:string;avatar?:ReactNode;tools?:ReactNode[];extra?:ReactNode;cost?:number;started?:number;ended?:number;ask?:string;error?:string;children?:AgentTreeAgent[]}
export interface AgentTreeProps {root:AgentTreeAgent;beside?:AgentTreeAgent;top?:ReactNode;lead?:ReactNode;collapsed?:string[];defaultCollapsed?:string[];onCollapsedChange?:(ids:string[])=>void;selected?:string;onSelect?:(agent:AgentTreeAgent)=>void;onResolve?:(agent:AgentTreeAgent,action:'approve'|'reject'|'retry'|'dismiss')=>void;now?:number;formatCost?:(cost:number)=>string;title?:string;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}

const Tree=render as unknown as ComponentType<AgentTreeProps>;
/** Live tree of agents with cost, time, sub-agent folding and approvals. Props come from the app. */
export function AgentTree(props:AgentTreeProps){return <Tree {...props}/>;}
