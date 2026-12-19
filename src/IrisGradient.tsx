"use client";
import type {CSSProperties,ReactNode} from 'react';
import {render} from './iris-gradient-original.js';

/** Five colours, from paper (background) to accent. Defaults to the built-in lavender palette. */
export type IrisGradientColors = [paper:string,light:string,mid:string,deep:string,accent:string];
export interface IrisGradientProps {
  /** Content drawn on top of the gradient. */
  children?: ReactNode;
  /** Optional 5-colour palette: paper, light, mid, deep, accent. Unset values use the theme defaults. */
  colors?: IrisGradientColors;
  /** Animation speed in seconds per cycle. Ignored when `motion` is false. Default 20. */
  speed?: number;
  /** Fade toward the paper colour at the bottom edge, 0 to 1. Default 1. */
  fade?: number;
  /** Colour strength, 0 to 1. Default 0.75. */
  intensity?: number;
  /** Set to false to stop all animation (CSS and JavaScript loops); the gradient renders as a still frame. Default true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties & {[variable:`--${string}`]:string|number};
}
interface IrisGradientRenderProps extends Omit<IrisGradientProps,'motion'> {}

const Gradient = render as unknown as (props:IrisGradientRenderProps)=>ReactNode;
/** Animated WebGL gradient background. Renders with no props; all values come from the caller. */
export function IrisGradient({motion=true,speed=20,...props}:IrisGradientProps){return <Gradient {...props} speed={motion?speed:0}/>;}
