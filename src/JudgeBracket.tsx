"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./judge-bracket-original.js';
export interface JudgeContender{id:string;name:string;icon?:ReactNode;meta?:string}
export interface JudgeVerdict{winner:string;scores?:Record<string,number>;reason?:string}
export interface JudgeBracketProps{contenders:JudgeContender[];/** Match keys use zero-based round:index, e.g.0:0. */verdicts?:Record<string,JudgeVerdict>;judging?:string;judge?:string;task?:string;title?:string;onPick?:(contender:JudgeContender)=>void;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<JudgeBracketProps>;
export function JudgeBracket({motion=true,className,...props}:JudgeBracketProps){return <><style href="oz-judge-motion" precedence="default">{`.ui-jbc.oz-motion-off *{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
