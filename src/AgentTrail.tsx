"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-trail-original.js';
export type AgentTrailState='done'|'running'|'pending'|'waiting'|'failed'|'declined';
export interface AgentTrailSubstep {id?:string;title:string;state?:AgentTrailState;detail?:string}
export interface AgentTrailStep {id:string;title:string;state?:AgentTrailState;substeps?:AgentTrailSubstep[];tool?:{name:string;logo?:ReactNode};gate?:boolean;ask?:string;status?:string;/** Milliseconds, or a consumer-formatted label. */duration?:number|string;/** Epoch milliseconds; live elapsed time is shown only when supplied. */startedAt?:number}
export type AgentTrailLabels=Partial<Record<'title'|'running'|'approval'|'waiting'|'failed'|'declined'|'done'|'pending'|'empty'|'untitled'|'earlier'|'more'|'fewer'|'approve'|'decline',string>>;
export interface AgentTrailProps {steps:AgentTrailStep[];title?:string;agent?:{name:string;logo?:ReactNode};expanded?:string[];onExpandedChange?:(ids:string[])=>void;onApprove?:(step:AgentTrailStep)=>void;onDecline?:(step:AgentTrailStep)=>void;labels?:AgentTrailLabels;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Trail=render as unknown as ComponentType<AgentTrailProps>;
/** Original branching trail, expandable substeps and inline approval gate. */
export function AgentTrail({motion=true,className,...props}:AgentTrailProps){return <><style href="oz-trail-motion" precedence="default">{`.ui-atrc.oz-motion-off *, .ui-atrc.oz-motion-off *::before,.ui-atrc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Trail {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
