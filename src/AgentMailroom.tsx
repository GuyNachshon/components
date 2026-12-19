"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './agent-mailroom-original.js';
export interface AgentMailroomMessage {id:string;subject:string;from:string;body?:string;at?:string;state?:'new'|'reading'|'routing'|'routed';to?:string;why?:string;source?:{label:string;icon?:ReactNode}}
export interface AgentMailroomTeam {id:string;name:string;color?:string;count?:number;agents:{id:string;name:string}[]}
export interface AgentMailroomProps {
 mail:AgentMailroomMessage[];teams:AgentMailroomTeam[];dispatcher?:{id:string;name:string;role?:string};limit?:number;title?:string;
 selectedId?:string|null;defaultSelectedId?:string|null;onSelectionChange?:(message:AgentMailroomMessage|null)=>void;
 motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
const Mailroom=render as unknown as ComponentType<AgentMailroomProps>;
/** Displays caller-owned routing state; selecting mail opens the original detail sheet. */
export function AgentMailroom({motion=true,className,...props}:AgentMailroomProps){return <><style href="oz-mailroom-motion" precedence="default">{`.ui-mrmc.oz-motion-off *, .ui-mrmc.oz-motion-off *::before, .ui-mrmc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-mrmc.oz-motion-off .ui-mrmc__light{display:none}.ui-mrmc.oz-motion-off .ui-mrmc__subject[data-busy]{background:none;color:inherit}`}</style><Mailroom {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
