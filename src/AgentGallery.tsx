"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './agent-gallery-original.js';

/** One agent shown in the carousel. All text and numbers come from the caller. */
export interface AgentGalleryItem {
  id: string;
  name: string;
  description: string;
  /** Two accent colors for the card art, e.g. `['#a651f0', '#e9dafa']`. */
  colors: [string, string];
  /** Event that starts the agent. Shown as the "Triggered by" line when set. */
  trigger?: string;
  /** Ordered steps. Shown as context cards. */
  steps?: string[];
  /** Rule the agent must follow. Shown as the context hint. */
  guardrail?: string;
  /** Owner name. Shown with an avatar when set. */
  owner?: string;
  /** Label and value pairs shown as the KPI row, e.g. `[['Runs', '42']]`. */
  stats?: [string, string][];
}

export interface AgentGalleryProps {
  /** Agents to browse. Required; the component ships no sample data. */
  items: AgentGalleryItem[];
  /** Index of the agent shown first. Defaults to the middle item. */
  defaultIndex?: number;
  /** Heading above the carousel. Defaults to "Agents". */
  title?: string;
  /** Text under the heading. Omitted when empty. */
  subtitle?: string;
  /** Set to `false` to turn off decorative transitions. Defaults to `true`. */
  motion?: boolean;
  /** Extra class name for the root element. */
  className?: string;
  /** Inline styles for the root element. Custom properties are allowed. */
  style?: CSSProperties & {[variable: `--${string}`]: string | number};
}

const Gallery = render as unknown as ComponentType<AgentGalleryProps>;

/** Carousel of agent cards with a per-agent workspace preview. Props come from the app. */
export function AgentGallery(props: AgentGalleryProps) {
  return <Gallery {...props} />;
}
