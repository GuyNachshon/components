"use client";
import type{ComponentType,CSSProperties}from'react';import{render}from'./date-range-picker-original.js';
export interface DateRange {start:Date;end:Date}
export type DateRangeComparison='off'|'previous'|'year';
export interface DateRangePreset {id:string;label:string;range:(today:Date)=>DateRange}
export interface DateRangePickerProps {value?:DateRange;defaultValue?:DateRange;onChange?:(range:DateRange,comparison:DateRange|null,mode:DateRangeComparison)=>void;presets?:readonly DateRangePreset[];compare?:boolean;defaultCompare?:DateRangeComparison;weekStartsOn?:0|1;min?:Date;/** Defaults to today. */max?:Date;today?:Date;defaultOpen?:boolean;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<DateRangePickerProps>;
/** Original two-month range calendar, date presets and comparison period. Dates use local calendar days. */
export function DateRangePicker(props:DateRangePickerProps){return <><style href="oz-date-range-picker-motion" precedence="default">{`.ui-drpc[data-motion="off"] *, .ui-drpc[data-motion="off"] *::before, .ui-drpc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
