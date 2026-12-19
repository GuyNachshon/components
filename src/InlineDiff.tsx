"use client";
import type {ComponentType,CSSProperties,Ref} from 'react';import {render} from './inline-diff-original.js';
export type InlineDiffChange={type:'equal';text:string}|{type:'change';remove:string;insert:string};
export interface InlineDiffHandle {highlight:(index:number|null)=>void;accept:(index:number)=>void;reject:(index:number)=>void;acceptAll:()=>void;rejectAll:()=>void;undo:()=>void;reset:()=>void}
export interface InlineDiffProps {original?:string;suggested?:string;/** Explicit segments take precedence over original/suggested. */changes?:InlineDiffChange[];onChange?:(text:string)=>void;onDone?:(text:string)=>void;label?:string;ref?:Ref<InlineDiffHandle>;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Diff=render as unknown as ComponentType<InlineDiffProps>;
/** Original inline review with individual/bulk acceptance, rejection and undo. Callbacks return the resulting text. */
export function InlineDiff({motion=true,className,...props}:InlineDiffProps){return <><style href="oz-inline-diff-motion" precedence="default">{`.ui-dfc.oz-motion-off *,.ui-dfc.oz-motion-off *::before,.ui-dfc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Diff {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
