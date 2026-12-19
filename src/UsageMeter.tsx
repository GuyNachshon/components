"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./usage-meter-original.js';
export interface UsageMeterCategory {label:string;value:number;color?:string}
export interface UsageMeterLimit {label:string;used:number;total?:number|null;unit?:string;decimals?:number}
export interface UsageMeterPeriod {id:string;label:string}
export interface UsageMeterDay {label:string;value:number|null}
export type UsageMeterStatus = 'ok'|'warn'|'limit';
export interface UsageMeterProps {total:number;used:readonly UsageMeterCategory[];limits?:readonly UsageMeterLimit[];periods?:readonly UsageMeterPeriod[];period?:string;defaultPeriod?:string;onPeriodChange?:(id:string)=>void;resetAt?:Date|string|number;daily?:readonly UsageMeterDay[];onUpgrade?:(status:UsageMeterStatus)=>void;title?:string;plan?:ReactNode;unit?:string;warnAt?:number;upgradeLabel?:string;topUpLabel?:string;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
/** Original usage meter: category breakdown, plan limits, and daily trend. Values are supplied by the caller. */
export const UsageMeter = render as unknown as ComponentType<UsageMeterProps>;
