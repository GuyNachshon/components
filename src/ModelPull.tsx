"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./model-pull-original.js';
export type ModelPullPhase='pulling'|'verifying'|'loading'|'ready'|'failed';
export type ModelPullLayerStatus='queued'|'pulling'|'verifying'|'done'|'failed';
export interface ModelPullModel{name?:string;detail?:string;icon?:ReactNode}
export interface ModelPullLayer{id:string;label?:string;part?:string;kind?:string;size:number;done?:number;status?:ModelPullLayerStatus;digest?:string}
/** Sizes and speed are in bytes, eta in seconds, loaded is a 0 to 1 fraction. Nothing is simulated. */
export interface ModelPullProps{model:ModelPullModel;layers:readonly ModelPullLayer[];phase:ModelPullPhase;speed?:number;eta?:number;loaded?:number;error?:string;onRun?:()=>void;onRetry?:()=>void;title?:string;className?:string;style?:CSSProperties&Record<`--${string}`,string|number>}
/** Original model download panel with per-layer progress, digest verification, and load steps. */
export const ModelPull=render as unknown as ComponentType<ModelPullProps>;
