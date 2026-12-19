"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./tool-calls-network-original.js';
export interface NetworkAgent{id:string;name:string;color?:string}
export interface NetworkRetry{start:number;duration?:number;code?:string|number;error?:string}
/** start/end/phases use milliseconds relative to the run; startedAt uses epoch milliseconds. */
export interface NetworkCall{id:string;agent:string;name:string;kind:'llm'|'tool';status:'queued'|'running'|'done'|'failed';start:number;end?:number;detail?:string;icon?:ReactNode;code?:string|number;error?:string;request?:unknown;response?:unknown;tokensIn?:number;tokensOut?:number;bytes?:number;phases?:{queued?:number;waiting?:number};retries?:NetworkRetry[]}
export interface ToolCallsNetworkProps{calls:NetworkCall[];agents?:NetworkAgent[];now?:number;startedAt?:number;live?:boolean;openId?:string|null;defaultOpenId?:string|null;onOpenChange?:(id:string|null,call?:NetworkCall)=>void;rows?:number;title?:string;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<ToolCallsNetworkProps>;
export function ToolCallsNetwork({motion=true,className,...props}:ToolCallsNetworkProps){return <><style href="oz-tool-calls-network-motion" precedence="default">{`.ui-tcnc.oz-motion-off *,.ui-tcnc.oz-motion-off *::before,.ui-tcnc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
