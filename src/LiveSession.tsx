"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import type {AgentSteeringProps,AgentSteeringStep} from './AgentSteering.js';
import type {CollaborationStreamAgent,CollaborationStreamDraft,CollaborationStreamMessage} from './CollaborationStream.js';
import type {ContextWindowPart} from './ContextWindow.js';
import {render} from './live-session-original.js';

export interface LiveSessionContext {parts:ContextWindowPart[];limit:number;model?:string;modelIcon?:ReactNode}
export interface LiveSessionProps {
  /** Agents taking part in the session, shown in the stream. Defaults to none. */
  agents?:CollaborationStreamAgent[];
  /** Stream messages between you and the agents. Defaults to none. */
  messages?:CollaborationStreamMessage[];
  /** Session title, used as the region label. */
  task?:string;
  /** Plan steps shown in the steering panel. Defaults to none. */
  steps?:AgentSteeringStep[];
  status?:AgentSteeringProps['status'];
  startedAt?:AgentSteeringProps['startedAt'];
  /** Shared context window. Omit to hide it. */
  context?:LiveSessionContext;
  /** Whether the session is still receiving messages. */
  live?:boolean;
  /** Avatars keyed by agent id. */
  logos?:Record<string,ReactNode>;
  focusAgent?:string|null;
  onFocusAgentChange?:(id:string|null)=>void;
  onSend?:(message:CollaborationStreamDraft)=>void;
  onPause?:AgentSteeringProps['onPause'];
  onResume?:AgentSteeringProps['onResume'];
  /** Stream height in pixels. */
  maxHeight?:number;
  /** Heading of the plan panel. */
  planTitle?:string;
  /** Heading of the shared context panel. */
  contextTitle?:string;
  /** Set to false to turn off decorative animation. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
}

const Original=render as unknown as ComponentType<LiveSessionProps>;
/** Live session with the agent stream, plan steering and shared context. All data comes from the app. */
export function LiveSession(props:LiveSessionProps){return <Original {...props}/>;}
