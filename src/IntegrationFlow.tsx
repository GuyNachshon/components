"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './integration-flow-original.js';

export interface IntegrationFlowItem {
  /** Name shown under the icon, for example a service name. */
  name:string;
  /** Icon rendered inside the card. */
  icon:ReactNode;
  /** Optional heading above the name. Defaults to "API Integration". */
  title?:string;
  /** Render the icon in single-colour mode (black fill). */
  mono?:boolean;
}
export interface IntegrationFlowProps {
  /** Integrations that cycle through the flow. Nothing is rendered when empty. */
  items:IntegrationFlowItem[];
  /** Accessible label describing the flow. */
  label?:string;
  /** Title of the central hub card. */
  hubTitle?:string;
  /** Subtitle of the central hub card. */
  hubSubtitle?:string;
  /** Set to false to turn off decorative animation. Defaults to true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
}

const Flow=render as unknown as ComponentType<IntegrationFlowProps>;
/** Animated hub-and-spoke view of integrations feeding one central card. Data comes from the caller. */
export function IntegrationFlow(props:IntegrationFlowProps){return <Flow {...props}/>;}
