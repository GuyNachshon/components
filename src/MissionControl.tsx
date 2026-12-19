"use client";
import type {CSSProperties} from 'react';
import type {AgentTreeAgent} from './AgentTree.js';
import {render} from './mission-control-original.js';

export type MissionControlFilter = 'all'|'running'|'waiting'|'failed';
/** A timeline entry. `at` is any value `new Date()` accepts; events older than the window are hidden by the caller. */
export interface MissionControlEvent {agent:string;kind:'needs'|'failed'|'done'|'waiting'|'running';at:string|number|Date;title?:string;detail?:string;text?:string;label?:string}
export interface MissionControlProps {
  /** Root agents, each with optional nested `children`. Required; pass `[]` for an empty board. */
  agents?:AgentTreeAgent[];
  /** Timeline entries shown beside the board. */
  events?:MissionControlEvent[];
  /** Epoch ms of the window start for the recap and timeline. Defaults to one hour before render. */
  since?:number;
  /** Epoch ms used as "now" for elapsed time. Defaults to the live clock. */
  now?:number;
  /** Controlled status filter. */
  filter?:MissionControlFilter;
  /** Initial filter when uncontrolled. Defaults to `all`. */
  defaultFilter?:MissionControlFilter;
  onFilterChange?:(filter:MissionControlFilter)=>void;
  onApprove?:(agent:AgentTreeAgent)=>void;
  onReject?:(agent:AgentTreeAgent)=>void;
  onRetry?:(agent:AgentTreeAgent)=>void;
  onDismiss?:(agent:AgentTreeAgent)=>void;
  /** Heading text. Defaults to "Mission control". */
  title?:string;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
  /** Set `false` to turn off decorative CSS transitions and animations. Defaults to `true`. */
  motion?:boolean;
}

const Original=render as unknown as (props:MissionControlProps & {agents:AgentTreeAgent[]})=>ReturnType<typeof render>;

/** Live overview of agent runs with filters, approvals, recap and timeline. Props come from the app. */
export function MissionControl({agents=[],since=Date.now()-3_600_000,...props}:MissionControlProps){return <Original agents={agents} since={since} {...props}/>;}
