"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './model-router-original.js';
export interface ModelRouterModel {id:string;name:string;provider?:string;logo?:ReactNode;color?:string;/** p95 latency in seconds. */p95?:number;/** USD per thousand tokens. */cost?:number}
export interface ModelRouterStrategy {id:string;label:string;shares:Record<string,number>}
export interface ModelRouterPolicy {strategy:string;fallback:{enabled:boolean;from:string;to:string}}
export interface ModelRouterProps {models:ModelRouterModel[];strategies:ModelRouterStrategy[];live:ModelRouterPolicy;version?:number;environment?:string;/** Apply the policy and update live/version on success. Rejections preserve draft and live policy. */onDeploy?:(policy:ModelRouterPolicy)=>void|Promise<void>;onDeployError?:(error:unknown)=>void;onChange?:(draft:ModelRouterPolicy)=>void;title?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Router=render as unknown as ComponentType<ModelRouterProps>;
export function ModelRouter({motion=true,className,...props}:ModelRouterProps){return <><style href="oz-model-router-motion" precedence="default">{`.ui-mrc.oz-motion-off *,.ui-mrc.oz-motion-off *::before,.ui-mrc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-mrc.oz-motion-off [data-out]{display:none}`}</style><Router {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
