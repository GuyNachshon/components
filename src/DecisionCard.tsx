"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './decision-card-original.js';
export type DecisionCardAnswer='approve'|'decline'|{option:string}|{text:string};
export interface DecisionCardOption {id:string;title:string;summary?:string;recommended?:boolean;preview?:ReactNode;blocks?:{x:number;y:number;w:number;h:number;r?:number;tone?:string}[]}
export interface DecisionCardDecision {id:string;kind:'approval'|'pick'|'choice';task?:string;question:string;options?:DecisionCardOption[];facts?:{label:string;value:ReactNode}[]}
export type DecisionCardLabels=Partial<Record<'needsYou'|'later'|'show'|'recommended'|'approve'|'decline'|'own'|'send'|'answered'|'previous'|'next'|'allDone',string>> & {waiting?:(count:number)=>string;of?:(index:number,count:number)=>string};
export interface DecisionCardProps {decisions:DecisionCardDecision[];onDecide:(id:string,answer:DecisionCardAnswer)=>void;onLater?:(id:string)=>void;defaultFolded?:boolean;/** Change this value to reopen the card. */reveal?:string|number;labels?:DecisionCardLabels;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Card=render as unknown as ComponentType<DecisionCardProps>;
export function DecisionCard({motion=true,className,...props}:DecisionCardProps){return <><style href="oz-decision-card-motion" precedence="default">{`.ui-dcc.oz-motion-off *, .ui-dcc.oz-motion-off *::before,.ui-dcc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Card {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
