"use client";
import type{ComponentType,CSSProperties,ReactNode,MouseEventHandler,HTMLAttributes}from'react';import{render}from'./stat-card-original.js';
export interface StatCardProps {label:string;value:number|string|null;format?:(value:number)=>string;change?:number;changeFormat?:(value:number)=>string;changeLabel?:string;lowerIsBetter?:boolean;icon?:ReactNode;chart?:ReactNode;layout?:'stacked'|'inline';footer?:ReactNode;loading?:boolean;href?:string;onClick?:MouseEventHandler<HTMLButtonElement>;hitProps?:HTMLAttributes<HTMLElement>;action?:ReactNode;selected?:boolean;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<StatCardProps>;
/** Original metric card, with count tween, change indicator and caller-supplied chart/action slots. */
export function StatCard(props:StatCardProps){return <><style href="oz-stat-card-motion" precedence="default">{`.ui-statc[data-motion="off"] *, .ui-statc[data-motion="off"] *::before, .ui-statc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
