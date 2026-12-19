"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-sequence-original.js';
export interface AgentSequenceParticipant {id:string;name:string;kind?:'agent'|'tool'|'person';color?:string;logo?:ReactNode;model?:string;description?:string}
export interface AgentSequenceMessage {id:string;from:string;to:string;label:string;kind?:'call'|'reply';replyTo?:string;at?:number;status?:'failed'|'waiting';frame?:string;detail?:string}
export interface AgentSequenceProps {participants:AgentSequenceParticipant[];messages:AgentSequenceMessage[];title?:string;running?:boolean;onSelect?:(message:AgentSequenceMessage|null)=>void;times?:boolean;formatTime?:(milliseconds:number)=>string;emptyLabel?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Sequence=render as unknown as ComponentType<AgentSequenceProps>;
/** Original participant lifelines, call/reply arrows and inspectable message frames. */
export function AgentSequence({motion=true,className,...props}:AgentSequenceProps){return <><style href="oz-sequence-motion" precedence="default">{`.ui-asqc.oz-motion-off *, .ui-asqc.oz-motion-off *::before, .ui-asqc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Sequence {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
