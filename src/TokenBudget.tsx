"use client";
import type {ComponentType,CSSProperties,ReactNode}from'react';import{TokenBudgetOriginal}from './token-budget-original.js';
export interface TokenBudgetRun {id:string;label?:string;tokens:number;model?:string}
export interface TokenBudgetModel {id:string;name:string;color?:string}
export interface TokenBudgetProps {runs:readonly TokenBudgetRun[];limit?:number;models?:readonly TokenBudgetModel[];title?:string;icon?:ReactNode;actionLabel?:string;onAction?:()=>void;formatTokens?:(tokens:number)=>string;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
/** Original per-run usage chart, budget threshold, model legend and keyboard inspector. */
const Original = TokenBudgetOriginal as unknown as ComponentType<TokenBudgetProps>;
export function TokenBudget(props:TokenBudgetProps){return <><style href="oz-token-budget-motion" precedence="default">{`.ui-tbgc[data-motion="off"] *, .ui-tbgc[data-motion="off"] *::before, .ui-tbgc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>;}
