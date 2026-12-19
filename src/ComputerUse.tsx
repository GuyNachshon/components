"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './computer-use-original.js';
export interface ComputerUseStep {id:string;label:string;detail?:string;kind?:'open'|'type'|'select'|'scroll'|'wait'|'check'|'click'}
export interface ComputerUseProps {agent:{id?:string;name:string;color?:string};model?:{name:string;logo?:ReactNode};url?:string;steps:ComputerUseStep[];/** Zero-based active step index. */current:number;status?:'running'|'done'|'failed';cursor?:{x:number;y:number;/** Change this value to replay the click indicator. */click?:string|number};control?:'agent'|'you';onTakeOver?:()=>void;onHandBack?:()=>void;children?:ReactNode;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Viewer=render as unknown as ComponentType<ComputerUseProps>;
/** Original browser activity viewer; screen content, progress and control state are application-owned. */
export function ComputerUse({motion=true,className,...props}:ComputerUseProps){return <><style href="oz-computer-motion" precedence="default">{`.ui-cpuc.oz-motion-off *, .ui-cpuc.oz-motion-off *::before,.ui-cpuc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Viewer {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
