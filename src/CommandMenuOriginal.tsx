"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './command-menu-original-source.js';
export interface OriginalCommand {id:string;label:string;hint?:string;keywords?:string;icon?:ReactNode;logo?:ReactNode;keys?:readonly string[]}
export interface OriginalCommandGroup {id:string;label?:string;commands:readonly OriginalCommand[]}
export interface CommandMenuOriginalProps {groups:readonly OriginalCommandGroup[];placeholder?:string;/** Receives the chosen command ID. Confirmation appears only after this resolves. */onRun?:(id:string)=>void|Promise<void>;/** Enables the original contextual assistant search row. */onAsk?:(query:string)=>void|Promise<void>;onClose?:()=>void;autoFocus?:boolean;/** Enables Cmd/Ctrl+K and suggestion number shortcuts. */shortcuts?:boolean;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<CommandMenuOriginalProps>;
/** Original animated command menu. The suggestions group receives number shortcuts; command IDs should be unique. */
export function CommandMenuOriginal(props:CommandMenuOriginalProps){return <><style href="oz-command-menu-original-motion" precedence="default">{`.ui-cmc[data-motion="off"] *, .ui-cmc[data-motion="off"] *::before, .ui-cmc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
