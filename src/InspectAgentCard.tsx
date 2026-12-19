"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './inspect-agent-card-original.js';

export interface InspectAgentCardAgent {
  /** Agent name shown in the header; the first two letters become the avatar when `avatar` is omitted. */
  name:string;
  /** Model label shown under the name. */
  model?:string;
  /** Avatar node, usually a 13px logo. */
  avatar?:ReactNode;
  /** Tool icons; the first three are shown. */
  tools?:ReactNode[];
  /** Task text, clamped to two lines. */
  task?:string;
  /** `running` shows the spinner, `done` shows the check. */
  status?:'running'|'done';
  /** Cost label, e.g. "$0.42". */
  cost?:string;
  /** Elapsed time label, e.g. "48s". */
  time?:string;
}

export interface InspectAgentCardProps {
  /** Main card with the inspection frame. Omit to render an empty card. */
  agent?:InspectAgentCardAgent;
  /** Optional card stacked behind the main card. */
  above?:InspectAgentCardAgent;
  /** Set false to stop the inspection cycle and hold the first selection. Default true. */
  motion?:boolean;
  /** Mirror the perspective to the left. */
  mirror?:boolean;
  /** Remove the 3D tilt. */
  flat?:boolean;
  className?:string;
  style?:CSSProperties;
}

type OriginalProps = Omit<InspectAgentCardProps,'motion'> & {playing:boolean};
const Card = render as unknown as ComponentType<OriginalProps>;

/** Decorative card that cycles an inspection frame across its rows. Props come from the app; no sample data. */
export function InspectAgentCard({motion = true, ...props}: InspectAgentCardProps) {
  return <Card {...props} playing={motion}/>;
}
