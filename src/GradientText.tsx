"use client";
import type {CSSProperties,ComponentType,ElementType,ReactNode} from 'react';
import {render} from './gradient-text-original.js';

export interface GradientTextProps {
  /** Text to paint with the gradient. Comes from the app. */
  children:ReactNode;
  /** Up to four colors, used as stops 1 to 4. Missing stops repeat the previous color. Defaults to the built-in palette. */
  colors?:string[];
  /** Seconds for one full gradient flow cycle. Default 8. */
  speed?:number;
  /** Reveal the gradient with a sweep once scrolled into view. Default true. */
  sweep?:boolean;
  /** Set false to turn off decorative animation (flow and sweep). The gradient stays visible. Default true. */
  motion?:boolean;
  /** Element to render as. Default `span`. */
  as?:ElementType;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
}

const Text=render as unknown as ComponentType<GradientTextProps>;
/** Text filled with an animated gradient. Props come from the app. */
export function GradientText(props:GradientTextProps){return <Text {...props}/>;}
