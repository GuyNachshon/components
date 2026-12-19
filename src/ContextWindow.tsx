"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./context-window-original.js';
export interface ContextWindowItem{id:string;label:string;tokens:number;locked?:boolean}
export interface ContextWindowPart{id:string;label:string;tokens?:number;items?:ContextWindowItem[];color?:string;compact?:boolean|number;locked?:boolean}
export interface ContextWindowProps{parts:ContextWindowPart[];limit:number;title?:string;model?:string;modelIcon?:ReactNode;onRemoveItem?:(partId:string,itemId:string)=>void;onCompact?:(partId:string)=>void|Promise<void>;action?:{label:string;onClick:()=>void};warnAt?:number;cells?:number;columns?:number;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<ContextWindowProps>;
export function ContextWindow({motion=true,cells=216,columns=36,className,...props}:ContextWindowProps){return <><style href="oz-context-window-motion" precedence="default">{`.ui-cwc.oz-motion-off *{animation:none!important;transition:none!important}`}</style><Original {...props} motion={motion} cells={Number.isFinite(cells)?Math.max(1,Math.min(1000,Math.round(cells))):216} columns={Number.isFinite(columns)?Math.max(1,Math.min(100,Math.round(columns))):36} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
