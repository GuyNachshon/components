"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './collaboration-stream-original.js';
export interface CollaborationStreamAgent {id:string;name:string;model?:string;avatar?:ReactNode}
export interface CollaborationStreamAttachment {label:string;kind?:'file'|'folder'|'table'|'link'|'tool';preview?:string;meta?:string}
export interface CollaborationStreamMessage {id:string;from:string;to:string|string[];text?:string;kind?:'message'|'question'|'handoff'|'spawn';at?:string;typing?:boolean;replyTo?:string;attachments?:CollaborationStreamAttachment[];details?:{facts?:{label:string;value:ReactNode}[];items?:{label:string;detail?:string;icon?:ReactNode}[]}}
export interface CollaborationStreamDraft {text:string;to:string[];replyTo?:string}
export interface CollaborationStreamProps {agents:CollaborationStreamAgent[];messages:CollaborationStreamMessage[];task?:string;live?:boolean;selected?:string|null;onSelectedChange?:(id:string|null)=>void;focusAgent?:string|null;onFocusAgentChange?:(id:string|null)=>void;maxHeight?:number;logos?:Record<string,ReactNode>;onSend?:(message:CollaborationStreamDraft)=>void;placeholder?:string;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Stream=render as unknown as ComponentType<CollaborationStreamProps>;
/** Original agent conversation. Use sender ID "you" for user messages and recipient "all" for broadcasts. */
export function CollaborationStream({motion=true,className,...props}:CollaborationStreamProps){return <><style href="oz-collaboration-motion" precedence="default">{`.ui-crsc.oz-motion-off *, .ui-crsc.oz-motion-off *::before,.ui-crsc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Stream {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
