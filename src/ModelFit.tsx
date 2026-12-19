"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './model-fit-original.js';
export interface ModelFitModel {id:string;name:string;/** Parameters in billions. */params:number;context?:string;icon?:ReactNode;/** Actual model sizes in GB by quantization ID; otherwise estimated as params*bits/8 + 0.6 GB. */sizes?:Record<string,number>}
export interface ModelFitMachine {name:string;detail?:string;icon?:ReactNode;/** Memory in GB. */total:number;free?:number}
export interface ModelFitQuant {id:string;label:string;bits:number}
export interface ModelFitProps {models:ModelFitModel[];machine:ModelFitMachine;quants?:ModelFitQuant[];quant?:string;onQuantChange?:(id:string)=>void;title?:string;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<ModelFitProps>;
/** Original memory-fit heuristic; speed labels are estimates, not measured inference benchmarks. */
export function ModelFit({motion=true,className,...props}:ModelFitProps){return <><style href="oz-model-fit-motion" precedence="default">{`.ui-mfitc.oz-motion-off *{animation:none!important;transition:none!important}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
