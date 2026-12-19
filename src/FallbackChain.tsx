"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./fallback-chain-original.js';
export interface FallbackDetail{label:string;value:ReactNode}
export interface FallbackAttempt{model:string;provider?:string;logo?:ReactNode;providerLogo?:ReactNode;region?:string;status:'waiting'|'trying'|'failed'|'answered'|'skipped';startedAt?:number|Date;duration?:number;/** Attempt timeout in milliseconds. */timeout?:number;cost?:number;reason?:string;note?:string;details?:FallbackDetail[]}
export interface FallbackEndpoint{name?:string;logo?:ReactNode;text?:string;details?:FallbackDetail[]}
export interface FallbackChainProps{attempts:FallbackAttempt[];title?:string;route?:string;request?:FallbackEndpoint;response?:FallbackEndpoint;now?:number;onRetry?:()=>void;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<FallbackChainProps>;
export function FallbackChain({motion=true,className,...props}:FallbackChainProps){return <><style href="oz-fallback-motion" precedence="default">{`.ui-fbkc.oz-motion-off *{animation:none!important;transition:none!important}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
