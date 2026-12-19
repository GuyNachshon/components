"use client";
import type {ComponentType,CSSProperties} from 'react';import {render} from './flow-builder-original.js';
export type FlowBuilderKind='trigger'|'action'|'agent'|'branch'|'wait';
export interface FlowBuilderStep {id:string;kind:FlowBuilderKind;title:string;detail?:string;note?:string;icon?:string;paths?:{id:string;label:string;steps:FlowBuilderStep[]}[]}
export interface FlowBuilderTemplate {kind:FlowBuilderKind;title:string;detail?:string;note?:string;icon?:string;paths?:string[]}
export interface FlowBuilderProps {name?:string;steps?:FlowBuilderStep[];defaultSteps?:FlowBuilderStep[];onStepsChange?:(steps:FlowBuilderStep[])=>void;templates?:FlowBuilderTemplate[];triggers?:FlowBuilderTemplate[];status?:Record<string,'idle'|'running'|'done'|'failed'|'skipped'>;/** Actual measured milliseconds keyed by step ID. */durations?:Record<string,number>;selected?:string|null;defaultSelected?:string|null;onSelect?:(stepId:string|null)=>void;onRun?:()=>void;onStop?:()=>void;height?:number;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Builder=render as unknown as ComponentType<FlowBuilderProps>;
export function FlowBuilder({motion=true,className,...props}:FlowBuilderProps){return <><style href="oz-flow-builder-motion" precedence="default">{`.ui-flbc.oz-motion-off *,.ui-flbc.oz-motion-off *::before,.ui-flbc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Builder {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
