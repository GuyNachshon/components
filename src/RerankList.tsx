"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./rerank-list-original.js';
export interface RerankChunk{id:string;title:string;snippet?:string;source?:{name:string;logo?:ReactNode};/** Scores from0 to1 supplied by your retrieval/reranking pipeline. */similarity:number;relevance:number}
export interface RerankQuery{id:string;query:string;chunks:RerankChunk[];topK?:number}
export interface RerankListProps{queries:RerankQuery[];model:{id:string;name:string;subtitle?:string};topK?:number;/** True displays relevance order and chosen prompt chunks; no scoring is performed internally. */reranked?:boolean;/** Number of scores received, in similarity order, during reranking. */scoredCount?:number;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const List=render as unknown as ComponentType<RerankListProps>;
export function RerankList({motion=true,className,...props}:RerankListProps){return <><style href="oz-rerank-list-motion" precedence="default">{`.ui-rklc.oz-motion-off *,.ui-rklc.oz-motion-off *::before,.ui-rklc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-rklc.oz-motion-off [data-leave]{display:none}`}</style><List {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
