"use client";
import type{ComponentType,CSSProperties}from'react';import{WorkflowRunTimelineOriginal}from'./workflow-run-timeline-original.js';
export type WorkflowPhaseKind='trigger'|'lookup'|'agent'|'approval'|'action'|'wait'|'record';
export interface WorkflowPhase {id:string;kind:WorkflowPhaseKind;title?:string;start:number|Date;end?:number|Date;status?:'waiting'|'running'|'done'|'failed'|'needs-you';note?:string}
export interface WorkflowTimelineRun {id:string;label?:string;subject?:string;scheduled?:boolean;until?:number|Date;phases:readonly WorkflowPhase[]}
export interface WorkflowRunTimelineProps {runs:readonly WorkflowTimelineRun[];/** Finite epoch timestamps or valid Dates delimiting the viewport. */from:number|Date;to:number|Date;/** Epoch milliseconds; defaults to the live wall clock. */now?:number;labels?:Partial<Record<WorkflowPhaseKind,string>>;onShift?:(direction:-1|1)=>void;onOpen?:(runId:string)=>void;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=WorkflowRunTimelineOriginal as unknown as ComponentType<WorkflowRunTimelineProps>;
export function WorkflowRunTimeline(props:WorkflowRunTimelineProps){return <><style href="oz-workflow-run-timeline-motion" precedence="default">{`.ui-wrtc[data-motion="off"] *,.ui-wrtc[data-motion="off"] *::before,.ui-wrtc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
