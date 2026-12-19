"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./conflict-radar-original.js';
export interface ConflictAgent{id:string;name:string;model?:string;status?:'running'|'done';icon?:ReactNode;avatar?:string}
export interface ConflictFile{path:string;edits:{agentId:string;lines?:[number,number];active?:boolean;summary?:string}[]}
export interface ConflictRadarProps{agents:ConflictAgent[];files:ConflictFile[];title?:string;resolved?:Record<string,string>;onResolve?:(path:string,agentId:string)=>void;onMerge?:()=>void;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<ConflictRadarProps>;
export function ConflictRadar({motion=true,className,...props}:ConflictRadarProps){return <><style href="oz-conflict-motion" precedence="default">{`.ui-crc.oz-motion-off *{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
