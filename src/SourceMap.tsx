"use client";
import type {ComponentType,CSSProperties} from 'react';import type {ExtractionDocument,ExtractionField} from './ExtractionReview.js';import {render} from './extraction-source-map-original.js';
export interface SourceMapField extends ExtractionField {flag?:{fixed?:string|number|boolean}}
export interface SourceMapDocument extends Omit<ExtractionDocument,'fields'> {fields:SourceMapField[]}
export interface SourceMapProps {docs:SourceMapDocument[];model:{id:string;name:string;subtitle?:string};selected?:string|null;onSelect?:(field:SourceMapField,document:SourceMapDocument)=>void;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Map=render as unknown as ComponentType<SourceMapProps>;
/** Displays supplied extraction records and their source quotes. Document arrows browse caller documents. */
export function SourceMap({motion=true,className,...props}:SourceMapProps){return <><style href="oz-source-map-motion" precedence="default">{`.ui-smpc.oz-motion-off *,.ui-smpc.oz-motion-off *::before,.ui-smpc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-smpc.oz-motion-off .ui-smpc__swap-layer[data-leave]{display:none}`}</style><Map {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
