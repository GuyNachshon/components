"use client";
import type{ComponentType,CSSProperties}from'react';import{render}from'./repo-map-original.js';
export interface RepoEdit{agent:string;added?:number;removed?:number}
export interface RepoFile{path:string;lines:number;edits?:RepoEdit[]}
export interface RepoAgent{id:string;name:string;color?:string;file?:string;action?:'read'|'edit';task?:string}
export interface RepoMapProps{files:RepoFile[];agents:RepoAgent[];title?:string;branch?:string;depth?:number;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Map=render as unknown as ComponentType<RepoMapProps>;
export function RepoMap({motion=true,className,...props}:RepoMapProps){return <><style href="oz-repo-map-motion" precedence="default">{`.ui-rpmc.oz-motion-off *,.ui-rpmc.oz-motion-off *::before,.ui-rpmc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Map {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
