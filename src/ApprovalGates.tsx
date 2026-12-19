"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './approval-gates-original.js';
export type GateDecision='approved'|'edited'|'rejected';
export interface ApprovalGate {id:string;agent:string;avatar?:ReactNode;kind:'tool'|'file'|'agent'|'message';action:string;reason?:string;status:'open'|GateDecision;at?:string;note?:string;input?:string;diff?:Array<{file:string;lines:Array<{type:'add'|'del'|'ctx';text:string}>}>;files?:string[];context?:string[];holds?:string[];}
export interface ApprovalGatesProps {
 /** Decisions are controlled: update gate status only after your app accepts the requested decision. */gates:ApprovalGate[];task?:string;live?:boolean;onDecide?:(id:string,decision:GateDecision,editedInput?:string)=>void;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Gates=render as unknown as ComponentType<ApprovalGatesProps>;
export function ApprovalGates({motion=true,className,...props}:ApprovalGatesProps){return <><style href="oz-approval-gates-motion" precedence="default">{`.ui-gatec.oz-motion-off *,.ui-gatec.oz-motion-off *::before,.ui-gatec.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-gatec__btn:disabled{opacity:.45;cursor:default}`}</style><Gates {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
