"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {RootCauseTreeOriginal} from './root-cause-tree-original.js';
export interface RootCauseNode {id:string;title:string;icon?:ReactNode;files?:readonly string[];detail?:string;status?:'open'|'checking'|'ruled-out'|'confirmed';gate?:'and'|'or';/** Elapsed milliseconds, formatted by formatTime. */at?:number;verdict?:string;evidence?:{kind:string;source?:string;content:string};children?:readonly RootCauseNode[]}
export interface RootCauseTreeProps {/** An acyclic tree with globally unique node IDs. Root represents the observed failure; statuses are supplied by your investigation. */failure:RootCauseNode;title?:string;onAction?:(node:RootCauseNode,action:'retry'|'fix')=>void;formatTime?:(milliseconds:number)=>string;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
/** Original hypothesis tree, confirmed paths, keyboard navigation, and evidence inspector. */
const Original = RootCauseTreeOriginal as unknown as ComponentType<RootCauseTreeProps>;
export function RootCauseTree(props:RootCauseTreeProps){return <><style href="oz-root-cause-tree-motion" precedence="default">{`.ui-rctc[data-motion="off"] *, .ui-rctc[data-motion="off"] *::before, .ui-rctc[data-motion="off"] *::after{animation:none!important;transition:none!important}.ui-rctc[data-motion="off"] .ui-rctc__line--path{stroke-dashoffset:0}.ui-rctc[data-motion="off"] .ui-rctc__card[data-status="checking"] .ui-rctc__name{background:none;color:var(--ui-rctc-ink)}`}</style><Original {...props}/></>;}
