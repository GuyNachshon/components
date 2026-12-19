"use client";
import type {ComponentType,CSSProperties} from 'react';import {render} from './setup-guide-original.js';
export interface SetupGuideTask {id:string;label:string;done?:boolean}
export interface SetupGuideGroup {id:string;title:string;tasks:SetupGuideTask[]}
export interface SetupGuideProps {title?:string;groups:SetupGuideGroup[];/** Requests completed task IDs; caller updates groups after saving. Task IDs must be unique across groups. */onChange?:(completedIds:string[])=>void;onEdit?:()=>void;onClose?:()=>void;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<SetupGuideProps>;
export function SetupGuide({motion=true,className,...props}:SetupGuideProps){return <><style href="oz-setup-guide-motion" precedence="default">{`.ui-sgdc.oz-motion-off *,.ui-sgdc.oz-motion-off *::before,.ui-sgdc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
