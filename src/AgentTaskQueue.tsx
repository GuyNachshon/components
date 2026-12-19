"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-task-queue-original.js';
export interface QueueJob {id:string;title:string;text?:string;icon?:ReactNode;/** Estimated seconds. */eta?:number;tools?:number;}
export interface AgentTaskQueueProps {
 /** First job is running; remaining jobs are waiting. Stable unique IDs recommended. */
 jobs:QueueJob[];agent?:{id?:string;name?:string;color?:string};progress?:number;/** Seconds elapsed. */elapsed?:number;done?:number;
 open?:boolean;defaultOpen?:boolean;onOpenChange?:(open:boolean)=>void;onJobsChange?:(jobs:QueueJob[])=>void;
 /** Consumer must pause execution while held and resume when false. */onHoldChange?:(held:boolean)=>void;
 label?:string;formatTime?:(seconds:number)=>string;empty?:ReactNode;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Queue=render as unknown as ComponentType<AgentTaskQueueProps>;
export function AgentTaskQueue({motion=true,className,...props}:AgentTaskQueueProps){return <><style href="oz-agent-task-queue-motion" precedence="default">{`.ui-atqc.oz-motion-off *,.ui-atqc.oz-motion-off *::before,.ui-atqc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-atqc.oz-motion-off [data-pos="gone"]{display:none}`}</style><Queue {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
