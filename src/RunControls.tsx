"use client";
import type {ComponentType,CSSProperties}from'react';
import{RunControlsOriginal}from './run-controls-original.js';
export type RunControlStatus='idle'|'running'|'stopped'|'error'|'done';
export type RunControlMode='chat'|'act';
export type RunControlPermission='ask'|'edits'|'full';
export interface RunSteer {/** Character offset in answer at which this instruction was applied. */at:number;text:string}
export interface RunQueueItem {id:string;text:string}
export interface RunControlsProps {agent?:{id:string;name:string};prompt?:string;answer?:string;status?:RunControlStatus;steers?:readonly RunSteer[];queue?:readonly RunQueueItem[];mode?:RunControlMode;onModeChange?:(mode:RunControlMode)=>void;permission?:RunControlPermission;onPermissionChange?:(permission:RunControlPermission)=>void;/** Context utilization 0–1. */context?:number;/** Duration in seconds. */took?:number;onSend?:(text:string)=>void;onSteer?:(text:string)=>void;onQueue?:(text:string)=>void;onUnqueue?:(id:string)=>void;onStop?:()=>void;onResume?:()=>void;onRetry?:()=>void;onDismiss?:()=>void;placeholder?:string;className?:string;motion?:boolean;style?:CSSProperties & Record<`--${string}`,string|number>}
/** All run state, permissions and actions are supplied by the application. This UI does not execute or authorize work. */
const Original = RunControlsOriginal as unknown as ComponentType<RunControlsProps>;
export function RunControls(props:RunControlsProps){return <><style href="oz-run-controls-motion" precedence="default">{`.ui-rclc[data-motion="off"] *, .ui-rclc[data-motion="off"] *::before, .ui-rclc[data-motion="off"] *::after{animation:none!important;transition:none!important}.ui-rclc button:disabled{cursor:default;opacity:.45}`}</style><Original {...props}/></>;}
