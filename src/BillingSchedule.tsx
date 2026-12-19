"use client";
import type {ComponentType,CSSProperties} from 'react';import {render} from './billing-schedule-original.js';
export type BillingRepeat='once'|'monthly'|'quarterly'|'yearly';
export interface BillingProduct {name:string;repeat:BillingRepeat;price:number}
export type BillingLine=({id:string;kind:'product';timing:'advance'|'arrears'}&BillingProduct)|{id:string;kind:'discount';name:string;percent:number}|{id:string;kind:'minimum';name:string;amount:number};
export interface BillingScheduleValue {phase:string;/** Local ISO date YYYY-MM-DD. */start:string;duration:'milestone'|'1m'|'3m'|'6m'|'12m';lines:BillingLine[]}
export interface BillingScheduleProps {title?:string;currency?:string;catalog:BillingProduct[];value:BillingScheduleValue;onChange:(value:BillingScheduleValue)=>void;discountPercent?:number;minimumAmount?:number;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<BillingScheduleProps>;
/** Original editor totals are a schedule preview; callers own billing execution and persistence. */
export function BillingSchedule({motion=true,className,...props}:BillingScheduleProps){return <><style href="oz-billing-schedule-motion" precedence="default">{`.ui-bsc.oz-motion-off *,.ui-bsc.oz-motion-off *::before,.ui-bsc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
