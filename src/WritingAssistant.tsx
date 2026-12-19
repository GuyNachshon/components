"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './writing-assistant-original.js';
export interface WritingAssistantMessage {id:string|number;role:'user'|'assistant';text:string}
export interface WritingAssistantProps {
 name:string;tagline?:string;greeting:string;suggestions?:string[];placeholder?:string;
 /** Caller supplies completed or incrementally streamed message text. */
 messages:WritingAssistantMessage[];busy?:boolean;
 /** Requests generation; caller appends messages and manages busy/error state. */
 onSend:(text:string)=>void;onNewChat?:()=>void;
 /** Optional caller-owned dictation; the component never opens a microphone itself. */
 listening?:boolean;transcript?:string;onDictationStart?:()=>void;onDictationStop?:()=>void;
 motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Original=render as unknown as ComponentType<WritingAssistantProps>;
export function WritingAssistant({motion=true,className,...props}:WritingAssistantProps){return <><style href="oz-writing-assistant-motion" precedence="default">{`.ui-wac.oz-motion-off *,.ui-wac.oz-motion-off *::before,.ui-wac.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
