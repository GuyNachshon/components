"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './petri-net-original.js';
export interface PetriPlace{id:string;label:string;col:number;row:number;tokens?:number;kind?:'end'}
/** Input/output IDs must be unique existing places; each arc consumes or produces one token. Invalid transitions are disabled. */
export interface PetriTransition{id:string;label:string;col:number;row:number;inputs:string[];outputs:string[];agent?:{id:string;name:string;color?:string};person?:{name:string;photo?:string};phase?:'in'|'work'|'out';fired?:number}
/** Markings and execution phases are caller-owned; onFire requests execution without inventing completion. */
export interface PetriNetProps{name:string;places:PetriPlace[];transitions:PetriTransition[];onFire?:(id:string)=>void;/** Presentation speed in milliseconds. */pace?:number;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<PetriNetProps>;
export function PetriNet({motion=true,className,...props}:PetriNetProps){return <><style href="oz-petri-net-motion" precedence="default">{`.ui-pnc.oz-motion-off *,.ui-pnc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-pnc.oz-motion-off [data-shine]{background:none;-webkit-text-fill-color:currentColor}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
