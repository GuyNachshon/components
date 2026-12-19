"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './context-relay-original.js';
export interface ContextRelayInstance {id:string;name:string;model?:string;modelLogo?:ReactNode;color?:string;status?:'idle'|'working'|'handing-off'|'retired';used:number;limit:number;activity?:string}
export interface ContextRelayTask {id:string;owner:string;title:string;status:'queued'|'working'|'done';source?:string;kind?:string;icon?:ReactNode;tokens?:number;tags?:(string|{label:string;color?:string})[]}
export interface ContextRelayHandoff {from:string;to:string;summary:string;tokens?:number}
export interface ContextRelayProps {instances:ContextRelayInstance[];tasks:ContextRelayTask[];handoffs?:ContextRelayHandoff[];title?:string;slots?:number;warnAt?:number;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Relay=render as unknown as ComponentType<ContextRelayProps>;
/** Original context usage lanes. Moving a task's owner animates a supplied handoff; this component does not execute transfers. */
export function ContextRelay({motion=true,className,...props}:ContextRelayProps){return <><style href="oz-relay-motion" precedence="default">{`.ui-ctxrc.oz-motion-off *, .ui-ctxrc.oz-motion-off *::before,.ui-ctxrc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Relay {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
