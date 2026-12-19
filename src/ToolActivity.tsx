"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './tool-activity-original.js';
export interface ToolActivityTool {id:string;name:string;color?:string}
export interface ToolActivityDay {label:string;counts:Record<string,number>}
export interface ToolActivityProps {tools:ToolActivityTool[];/** Chronological samples; last entry supplies the latest total. */days:ToolActivityDay[];latestLabel?:string;unit?:string;title?:string;icon?:ReactNode;actionLabel?:string;onAction?:()=>void;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Activity=render as unknown as ComponentType<ToolActivityProps>;
export function ToolActivity({motion=true,className,...props}:ToolActivityProps){return <><style href="oz-tool-activity-motion" precedence="default">{`.ui-aact.oz-motion-off *,.ui-aact.oz-motion-off *::before,.ui-aact.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Activity {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
