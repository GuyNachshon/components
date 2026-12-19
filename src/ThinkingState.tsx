"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './thinking-state-original.js';
export interface ThinkingSource {label:string;icon?:ReactNode;href?:string;tooltip?:string}
export interface ThinkingStep {kind?:'search'|'text';label:string;activeLabel?:string;sources?:ThinkingSource[];moreSources?:ThinkingSource[]}
export interface ThinkingStateProps {/** Application-provided public activity labels. */steps:ThinkingStep[];done?:boolean;doneLabel?:string;/** Elapsed seconds reported by the application. */elapsed?:number;activeIndex?:number;visibleCount?:number;open?:boolean;defaultOpen?:boolean;onOpenChange?:(open:boolean)=>void;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const State=render as unknown as ComponentType<ThinkingStateProps>;
export function ThinkingState({motion=true,className,...props}:ThinkingStateProps){return <><style href="oz-thinking-state-motion" precedence="default">{`.ui-thinkc.oz-motion-off *,.ui-thinkc.oz-motion-off *::before,.ui-thinkc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><State {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
