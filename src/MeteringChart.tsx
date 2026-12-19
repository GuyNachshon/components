"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./metering-chart-original.js';
export interface MeteringBreakdown {label:string;value:number;logo?:ReactNode}
export interface MeteringPoint {label:string;value:number|null;breakdown?:readonly MeteringBreakdown[]}
export interface MeteringTotal {label:string;value:number;format?:(value:number)=>string}
export interface MeteringChartProps {title:string;data:readonly MeteringPoint[];totals?:readonly MeteringTotal[];period?:ReactNode;live?:boolean;badge?:ReactNode;format?:(value:number)=>string;axisFormat?:(value:number)=>string;colors?:readonly string[];accent?:string;height?:number;emptyText?:string;breakdownLimit?:number;otherLabel?:string;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<MeteringChartProps>;
/** Original usage bars and breakdown tooltip. Live highlights the latest caller sample; it never manufactures usage. */
export function MeteringChart(props:MeteringChartProps){return <><style href="oz-metering-chart-motion" precedence="default">{`.ui-mtrc[data-motion="off"] *, .ui-mtrc[data-motion="off"] *::before, .ui-mtrc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
