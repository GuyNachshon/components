"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./model-cascade-original.js';
export interface CascadeTier{id:string;name:string;subtitle?:string;kind?:'model'|'person';tone?:'blue'|'purple'|'pink'|'teal'|'orange'|'green';logo?:ReactNode;latencyMs?:number;/** Configured cost per thousand requests; summary metrics are estimates from tier rates. */costPer1k?:number}
export interface CascadeItem{id:string;title?:string;text?:string;source?:{name:string;logo?:ReactNode};output?:{name:string;value:string};/** Must match a supplied tier ID. */tier:string}
export interface ModelCascadeProps{items:CascadeItem[];tiers:CascadeTier[];baseline?:string;window?:number;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<ModelCascadeProps>;
export function ModelCascade({motion=true,className,...props}:ModelCascadeProps){return <><style href="oz-model-cascade-motion" precedence="default">{`.ui-mcasc.oz-motion-off *{animation:none!important;transition:none!important}.ui-mcasc.oz-motion-off [data-leave]{display:none!important}`}</style><Original {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
