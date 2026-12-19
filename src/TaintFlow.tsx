"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./taint-flow-original.js';
export interface TaintParticipant{id:string;name:string;kind?:'agent'|'person'|'tool';untrusted?:boolean;color?:string;logo?:ReactNode}
export interface TaintMessage{id:string;from:string;to:string;label?:string;detail?:string;kind?:'reply';replyTo?:string;tainted?:boolean;blocked?:string}
/** Displays caller-supplied provenance and blocked-message records; does not inspect or execute messages. */
export interface TaintFlowProps{participants:TaintParticipant[];messages:TaintMessage[];title?:string;guard?:string;running?:boolean;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<TaintFlowProps>;
export function TaintFlow({motion=true,className,...props}:TaintFlowProps){return <><style href="oz-taint-flow-motion" precedence="default">{`.ui-tntc.oz-motion-off *,.ui-tntc.oz-motion-off *::before,.ui-tntc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
