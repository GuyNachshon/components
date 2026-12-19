"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './autonomy-dial-original.js';
export type AutonomyDialLevel=0|1|2;
export interface AutonomyDialAction {id:string;label:string;risk?:'safe'|'risky'|'destructive';detail?:string;icon?:ReactNode}
export interface AutonomyDialProps {actions:AutonomyDialAction[];/** 0 always asks, 1 asks for risky actions, 2 runs unpinned actions. */level?:AutonomyDialLevel;defaultLevel?:AutonomyDialLevel;onLevelChange?:(level:AutonomyDialLevel)=>void;/** Action IDs that always require approval. */pinned?:string[];defaultPinned?:string[];onPinnedChange?:(ids:string[])=>void;title?:string;subtitle?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Dial=render as unknown as ComponentType<AutonomyDialProps>;
/** Original autonomy selector and action groups. This UI emits preferences; the application enforces permissions. */
export function AutonomyDial({motion=true,className,...props}:AutonomyDialProps){return <><style href="oz-autonomy-motion" precedence="default">{`.ui-adlc.oz-motion-off *, .ui-adlc.oz-motion-off *::before,.ui-adlc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Dial {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
