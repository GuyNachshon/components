"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './compact-breakdown-original.js';
export interface CompactBreakdownItem {id?:string;label:string;value:number;color?:string}
export interface CompactBreakdownPeriod {id:string;label:string}
export interface CompactBreakdownProps {title?:string;items:CompactBreakdownItem[];periods?:CompactBreakdownPeriod[];period?:string;defaultPeriod?:string;onPeriodChange?:(period:string)=>void;/** Percentage change supplied by the caller. */delta?:number;format?:(value:number)=>string;totalLabel?:string;footer?:ReactNode;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<CompactBreakdownProps>;
export function CompactBreakdown({motion=true,className,...props}:CompactBreakdownProps){return <><style href="oz-compact-breakdown-motion" precedence="default">{`.ui-cbc.oz-motion-off *,.ui-cbc.oz-motion-off *::before,.ui-cbc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
