"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./token-forecast-original.js';
export interface TokenForecastPoint{label:string;value?:number;forecast?:number;low?:number;high?:number;tick?:string}
export interface TokenForecastEvent{at:number;label:string;logo?:ReactNode}
export interface TokenForecastPeriod{id:string;label:string}
export interface TokenForecastProps{title:string;periods?:readonly TokenForecastPeriod[];period?:string;onPeriodChange?:(id:string)=>void;points:readonly TokenForecastPoint[];events?:readonly TokenForecastEvent[];usedLabel?:string;forecastLabel?:string;likelyLabel?:string;possibleLabel?:string;unit?:string;format?:(value:number)=>string;className?:string;style?:CSSProperties}
/** Original usage-and-forecast chart with fan bands, period switch, events and keyboard inspection. Caller supplies all numbers. */
export const TokenForecast=render as unknown as ComponentType<TokenForecastProps>;
