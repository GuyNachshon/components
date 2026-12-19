"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './case-model-original.js';
export interface CaseModelStage {id:string;label:string}
export interface CaseModelItem {id:string;label:string;/** Arrival offset in milliseconds. Omit until received. */at?:number}
export interface CaseModelTask {id:string;stage:string;label:string;kind?:'agent'|'person'|'tool';by?:string;agentId?:string;color?:string;photo?:string;logo?:ReactNode;entry?:string[];optional?:boolean;/** Actual run-relative timestamps in milliseconds. */startedAt?:number;completedAt?:number}
export interface CaseModelMilestone {id:string;stage:string;label:string;entry?:string[];/** Actual completion offset in milliseconds. */at?:number}
export interface CaseModelCase {id:string;name:string;detail?:string;color?:string;stages:CaseModelStage[];items?:CaseModelItem[];tasks:CaseModelTask[];milestones?:CaseModelMilestone[];planned?:string[]}
export interface CaseModelProps {cases:CaseModelCase[];caseId?:string;defaultCase?:string;onCaseChange?:(id:string)=>void;/** Current run offset in milliseconds; this component never advances it. */elapsed:number;paused?:boolean;onPausedChange?:(paused:boolean)=>void;onRestart?:()=>void;onApprove?:(taskId:string)=>void;onPlan?:(taskId:string)=>void;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Model=render as unknown as ComponentType<CaseModelProps>;
export function CaseModel({motion=true,className,...props}:CaseModelProps){return <><style href="oz-case-motion" precedence="default">{`.ui-csmc.oz-motion-off *, .ui-csmc.oz-motion-off *::before,.ui-csmc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Model {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
