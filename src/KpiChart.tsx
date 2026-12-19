"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./kpi-chart-original.js';
export interface KpiChartSeries {label:string;color:string;values:readonly(number|null)[]}
export interface KpiChartProps {title:string;value:ReactNode;delta?:number;labels:readonly string[];tooltipLabels?:readonly string[];series:readonly KpiChartSeries[];format?:(value:number)=>string;footer?:ReactNode;defaultIndex?:number;emptyText?:string;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<KpiChartProps>;
/** Original multiseries metric chart with pointer and keyboard inspection. Null values create gaps. */
export function KpiChart(props:KpiChartProps){return <><style href="oz-kpi-chart-motion" precedence="default">{`.ui-kpic[data-motion="off"] *, .ui-kpic[data-motion="off"] *::before, .ui-kpic[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
