"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './cited-answer-original.js';
export interface CitedSegment {text:string;cite?:string[];paragraph?:boolean;}
export interface CitedSource {id:string;site:string;title:string;icon?:ReactNode;url?:string;date?:string;quote?:string;highlight?:string[];}
export interface CitedAnswerProps {segments:CitedSegment[];sources:CitedSource[];pagesRead?:number;defaultOpen?:string;onOpenSource?:(source:CitedSource)=>void;onPreviewChange?:(id:string|null)=>void;action?:{label:string;onClick:()=>void};motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};}
const Answer=render as unknown as ComponentType<CitedAnswerProps>;
/** Citation IDs refer to sources with stable unique IDs; unknown citations are omitted. */
export function CitedAnswer({motion=true,className,...props}:CitedAnswerProps){return <><style href="oz-cited-answer-motion" precedence="default">{`.ui-cac.oz-motion-off *,.ui-cac.oz-motion-off *::before,.ui-cac.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-cac.oz-motion-off .ui-cac__swap-item[data-out]{display:none}`}</style><Answer {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
