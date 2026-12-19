"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './agent-inbox-original.js';
export interface AgentInboxTask {
 id:string;title:string;status:'waiting'|'running'|'done'|'failed';
 description?:string;agent?:string;steps?:{label:string;time?:string}[];
 /** Real start timestamp enables the elapsed clock. */
 startedAt?:Date|string|number;
 /** Fixed elapsed milliseconds when no start timestamp is supplied. */
 elapsed?:number;sources?:number;tools?:number;
}
export interface AgentInboxProps {
 tasks:AgentInboxTask[];
 onApprove?:(task:AgentInboxTask)=>void;
 onReject?:(task:AgentInboxTask)=>void;
 onRetry?:(task:AgentInboxTask)=>void;
 onOpen?:(task:AgentInboxTask)=>void;
 title?:string;view?:'board'|'list';defaultView?:'board'|'list';
 onViewChange?:(view:'board'|'list')=>void;
 lanes?:('needs'|'running'|'done')[];
 highlight?:string;empty?:ReactNode;motion?:boolean;className?:string;
 style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Inbox=render as unknown as ComponentType<AgentInboxProps>;
/** Action callbacks receive the caller's task; the consumer updates task status. */
export function AgentInbox({motion=true,className,...props}:AgentInboxProps){return <><style href="oz-inbox-motion" precedence="default">{`.ui-aic.oz-motion-off *, .ui-aic.oz-motion-off *::before, .ui-aic.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-aic .ui-aic__btn:disabled{opacity:.45;cursor:not-allowed}`}</style><Inbox {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
