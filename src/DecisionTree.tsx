"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './decision-tree-original.js';
export interface DecisionNote {text:string;note:string;source?:string;}
export interface TreeDecisionOption {label:string;icon?:ReactNode;pick?:boolean;effects?:(string|(string|DecisionNote)[])[];apps?:ReactNode[];next?:{question:string;options:TreeDecisionOption[]};}
export interface TreeDecision {id:string;agent:string;question:string;context?:string;model?:string;icon?:ReactNode;risk?:'low'|'medium'|'high';options:TreeDecisionOption[];}
export type TreeDecisionChoice={index:number;option:TreeDecisionOption;then?:{index:number;option:TreeDecisionOption}}|{other:string};
export interface DecisionTreeProps {decisions:TreeDecision[];/** Successful completion accepts the decision; failures preserve it for retry. Return an actual reply for a custom instruction if available. */onChoose?:(decision:TreeDecision,choice:TreeDecisionChoice)=>void|string|Promise<void|string>;allowOther?:boolean;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};}
const Tree=render as unknown as ComponentType<DecisionTreeProps>;
export function DecisionTree({motion=true,className,...props}:DecisionTreeProps){return <><style href="oz-decision-tree-motion" precedence="default">{`.ui-dctc.oz-motion-off *,.ui-dctc.oz-motion-off *::before,.ui-dctc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-dctc.oz-motion-off .ui-dctc__link{stroke-dashoffset:0}`}</style><Tree {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
