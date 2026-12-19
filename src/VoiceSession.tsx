"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{VoiceSessionOriginal}from'./voice-session-original.js';
export interface VoiceLatency {label:string;ms:number;color?:string;icon?:ReactNode}
export interface VoiceTurn {id:string;speaker:'person'|'agent';text:string;/** Number of spoken characters in an agent turn. */spoken?:number;interrupted?:boolean;responseMs?:number;latency?:readonly VoiceLatency[]}
export interface VoiceLevels {/** Actual normalized audio amplitudes 0–1. */person?:number;agent?:number}
export interface VoiceSetting {id:string;label:string;icon?:ReactNode;checked?:boolean;onSelect?:()=>void}
export interface VoiceSessionProps {agent:{id?:string;name:string;color?:string};title?:string;subtitle?:string;personName?:string;personAvatar?:string;status:'connecting'|'listening'|'thinking'|'speaking'|'ended';turns?:readonly VoiceTurn[];levels?:VoiceLevels;/** Recorded waveform samples, oldest first, used on mount. */initialLevels?:readonly VoiceLevels[];/** Epoch milliseconds. */startedAt?:number;budgetMs?:number;paused?:boolean;onPauseChange?:(paused:boolean)=>void;onBargeIn?:()=>void;settings?:readonly {title?:string;items:readonly VoiceSetting[]}[];showTranscript?:boolean;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=VoiceSessionOriginal as unknown as ComponentType<VoiceSessionProps>;
/** Voice telemetry and controls; your application supplies audio levels, transcript, and session actions. */
export function VoiceSession(props:VoiceSessionProps){return <><style href="oz-voice-session-motion" precedence="default">{`.ui-vsnc[data-motion="off"],.ui-vsnc[data-motion="off"] *,.ui-vsnc[data-motion="off"] *::before,.ui-vsnc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
