"use client";
import type {ComponentType,CSSProperties,ReactNode}from'react';import{TokenFlowOriginal}from'./token-flow-original.js';
export interface TokenFlowApp {name:string;icon?:ReactNode;path?:string;color?:string;tile?:string}
export interface TokenFlowSource {id:string;label?:string;kind?:'system'|'user'|'agent'|'tool'|'file'|'memory';color?:string;avatar?:string;file?:string;apps?:readonly TokenFlowApp[];total?:number}
export interface TokenFlowModel {id:string;label?:string;color?:string;logo?:ReactNode;/** Dollars per million tokens, used only if a link has no explicit cost. */price?:number}
export interface TokenFlowOutcome {id:string;label?:string;tone?:'delivered'|'retried'|'wasted';color?:string}
export interface TokenFlowLink {/** Source→model or model→outcome IDs. */from:string;to:string;tokens:number;/** Explicit dollars; preferred over the model's estimated flat price. */cost?:number}
export interface TokenFlowProps {sources:readonly TokenFlowSource[];models:readonly TokenFlowModel[];outcomes:readonly TokenFlowOutcome[];links:readonly TokenFlowLink[];previous?:{tokens?:number;cost?:number};unit?:'tokens'|'cost';defaultUnit?:'tokens'|'cost';onUnitChange?:(unit:'tokens'|'cost')=>void;streaming?:boolean;title?:string;height?:number;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
/** Original token/cost flow diagram. Totals use the larger of input and output sums, avoiding double-counting a balanced flow. */
const Original = TokenFlowOriginal as unknown as ComponentType<TokenFlowProps>;
export function TokenFlow(props:TokenFlowProps){return <><style href="oz-token-flow-motion" precedence="default">{`.ui-tflc .ui-tflc__scroll{margin-bottom:0}.ui-tflc[data-motion="off"] *, .ui-tflc[data-motion="off"] *::before, .ui-tflc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>;}
