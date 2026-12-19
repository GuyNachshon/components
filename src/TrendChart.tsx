"use client";
import type{ComponentType,CSSProperties}from'react';import{render}from'./trend-chart-original.js';
export interface TrendChartSeries {label:string;values:readonly(number|null)[];color?:string;previous?:boolean}
export interface TrendChartProps {labels:readonly string[];tooltipLabels?:readonly string[];series:readonly TrendChartSeries[];variant?:'line'|'bar'|'sparkline';format?:(value:number)=>string;axisFormat?:(value:number)=>string;height?:number;axis?:boolean|'x';tooltip?:boolean;zero?:boolean;index?:number|null;onIndexChange?:(index:number|null)=>void;defaultIndex?:number;label?:string;emptyText?:string;fill?:boolean;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<TrendChartProps>;
/** Original line, bar and sparkline chart, with controlled inspection and animated data transitions. */
export function TrendChart(props:TrendChartProps){return <><style href="oz-trend-chart-motion" precedence="default">{`.ui-trc[data-motion="off"] *, .ui-trc[data-motion="off"] *::before, .ui-trc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
