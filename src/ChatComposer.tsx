"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './chat-composer-original.js';

export interface ChatComposerModel {id:string;name:string;description?:string;Logo?:ComponentType}
export interface ChatComposerApp {id:string;name:string;Logo:ComponentType}
export type ChatComposerApproval = 'ask'|'auto'|'full';
export interface ChatComposerProps {placeholder?:string;dictation?:string;models?:ChatComposerModel[];onSend?:(message:string,options:{model:string})=>void;onModelChange?:(model:ChatComposerModel)=>void;onAttach?:(id:string)=>void;approval?:ChatComposerApproval;onApprovalChange?:(approval:ChatComposerApproval)=>void;onLearnMore?:()=>void;folders?:string[];folder?:string|null;onFolderChange?:(folder:string|null)=>void;apps?:ChatComposerApp[];connectedApps?:string[];onAppsChange?:(apps:string[])=>void;foot?:ReactNode;tray?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}

const Composer=render as unknown as ComponentType<ChatComposerProps>;
/** Chat message composer with dictation, model and approval pickers, folder and app connections. */
export function ChatComposer(props:ChatComposerProps){return <Composer {...props}/>;}
