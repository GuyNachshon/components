"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './model-usage-original.js';
export type ModelUsageMetric = 'tokens' | 'cost' | 'requests';
export type ModelUsageTotals = Partial<Record<ModelUsageMetric, number>>;
export interface ModelUsageModel {id:string;name:string;usage?:ModelUsageTotals;/** Task ID to per-metric usage. */tasks?:Record<string,ModelUsageTotals>}
export interface ModelUsageCompany {id:string;name:string;logo?:ReactNode;color?:string;models?:ModelUsageModel[]}
export interface ModelUsageKind {label:string;color:string;icon?:ReactNode}
export interface ModelUsageProps {companies:ModelUsageCompany[];metrics?:readonly ModelUsageMetric[];defaultMetric?:ModelUsageMetric;title?:string;/** Totals for the previous period, used for the change badge. */previous?:ModelUsageTotals;since?:string;/** Overrides or extends the built-in task labels, colors, and icons. */kinds?:Record<string,ModelUsageKind>;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<ModelUsageProps>;
/** Original per-company usage chart with stacked model bars, task breakdown, and keyboard inspection. */
export function ModelUsage({motion=true,className,...props}:ModelUsageProps){return <><style href="oz-model-usage-motion" precedence="default">{`.ui-muc.oz-motion-off *, .ui-muc.oz-motion-off *::before, .ui-muc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
