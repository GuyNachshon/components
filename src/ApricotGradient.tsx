"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './apricot-gradient-original.js';

/** Paper, light, mid, deep and accent colours, in that order. Any CSS colour string; omitted slots use the theme defaults. */
export type ApricotGradientColors = [paper:string,light:string,mid:string,deep:string,accent:string];
export interface ApricotGradientProps {
  /** Content drawn on top of the gradient. */
  children?:ReactNode;
  /** Five-colour ramp: paper, light, mid, deep, accent. Sets the --ui-apg-* variables on the root. */
  colors?:ApricotGradientColors;
  /** Seconds for one full animation cycle. Default 20. Ignored when `motion` is false. */
  speed?:number;
  /** How strongly the bottom edge fades back to paper, 0 to 1. Default 1. */
  fade?:number;
  /** Colour strength, 0 to 1. Default 0.75. */
  intensity?:number;
  /** Set false to freeze the gradient on a still frame. Default true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
}

const Gradient=render as unknown as ComponentType<Omit<ApricotGradientProps,'motion'|'speed'> & {speed:number}>;
/** Animated WebGL gradient background with a CSS fallback and caller-supplied content. Set `motion={false}` to freeze it. */
export function ApricotGradient({motion=true,speed=20,...props}:ApricotGradientProps){return <Gradient {...props} speed={motion?speed:0}/>;}
