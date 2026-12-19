"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {useState} from 'react';
import {render} from './mission-timeline-original.js';

export type MissionStatus = 'queued'|'running'|'waiting'|'done'|'failed'|'stopped';
export type MissionFilter = 'all'|'running'|'waiting'|'failed';
/** A unit of work shown on an agent's lane. Times are epoch milliseconds. */
export interface MissionTask {id:string;title:string;status:MissionStatus;start?:number;end?:number;tools?:ReactNode[]}
/** An agent in the mission. Nested `children` are sub-agents, folded under their parent. */
export interface MissionAgent {id:string;name:string;status:MissionStatus;task?:string;model?:string;avatar?:ReactNode;tools?:ReactNode[];cost?:number;started?:number;ended?:number;ask?:string;error?:string;tasks?:MissionTask[];children?:MissionAgent[]}
/** A "since you looked" entry. `agent` is the id of the MissionAgent it refers to. */
export interface MissionEvent {id:string;agent:string;at:number|Date|string;kind:'done'|'needs'|'failed';title:string;detail?:string;count?:number;logo?:ReactNode}
export interface MissionTimelineProps {
  /** Agent tree from the app. Nothing is sampled or simulated by the library. */
  agents:MissionAgent[];
  /** Recent events for the "Since you looked" recap. */
  events?:MissionEvent[];
  /** Start of the recap window, epoch milliseconds. Defaults to one hour before the first render. */
  since?:number;
  /** Current time, epoch milliseconds. Pass it from the app so the lanes stay in sync. */
  now?:number;
  /** Visible time span of the lanes, in milliseconds. */
  span?:number;
  /** Controlled status filter. Omit to let the component manage it. */
  filter?:MissionFilter;
  /** Initial filter when uncontrolled. Defaults to 'all'. */
  defaultFilter?:MissionFilter;
  onFilterChange?:(filter:MissionFilter)=>void;
  onApprove?:(agent:MissionAgent)=>void;
  onReject?:(agent:MissionAgent)=>void;
  onRetry?:(agent:MissionAgent)=>void;
  onDismiss?:(agent:MissionAgent)=>void;
  /** Accessible and visible heading. */
  title?:string;
  /** Turns off decorative animation when false. Default true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
}

const Original = render as unknown as ComponentType<MissionTimelineProps>;
const motionOff = '.ui-mtc.oz-motion-off *,.ui-mtc.oz-motion-off *::before,.ui-mtc.oz-motion-off *::after{animation:none!important;transition:none!important}';

/** Filterable mission view: agent lanes, a "Needs you" inbox and a recap of recent events. */
export function MissionTimeline({motion=true,className,since,...props}:MissionTimelineProps){
  // The recap formats `since` and throws on undefined, so fall back to a stable one-hour window.
  const [defaultSince] = useState(() => Date.now() - 3_600_000);
  return <>{!motion && <style href="oz-mission-timeline-motion" precedence="default">{motionOff}</style>}<Original {...props} since={since ?? defaultSince} className={[!motion && 'oz-motion-off', className].filter(Boolean).join(' ') || undefined}/></>;
}
