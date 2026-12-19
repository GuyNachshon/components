"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './breakdown-chart-original.js';
export interface BreakdownDimension {key:string;label:string;values:string[];colors?:Record<string,string>;icons?:Record<string,ReactNode>}
export interface BreakdownMeasure {key:string;label:string;unit:string;/** Omit to count records; otherwise sums finite numeric field values. */field?:string}
export interface BreakdownSelection {measure:string;slice:string;segment:string}
export interface BreakdownChartProps {records:Record<string,unknown>[];dimensions:BreakdownDimension[];measures:BreakdownMeasure[];title?:string;defaultMeasure?:string;defaultSlice?:string;defaultSegment?:string;onSelectionChange?:(selection:BreakdownSelection)=>void;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<BreakdownChartProps>;
/** Missing dimensions/measures render nothing; empty records render zero totals. */
export function BreakdownChart({motion=true,className,...props}:BreakdownChartProps){return <><style href="oz-breakdown-chart-motion" precedence="default">{`.ui-bcc.oz-motion-off *,.ui-bcc.oz-motion-off *::before,.ui-bcc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
