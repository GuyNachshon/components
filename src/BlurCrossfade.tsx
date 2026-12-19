"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './blur-crossfade-original.js';

export interface BlurCrossfadeProps {
  /** Identity of the content. Changing it crossfades from the previous children. */
  id?:string|number;
  /** Content to show. Supplied by the caller. */
  children?:ReactNode;
  /** Crossfade duration in milliseconds. Default 420. */
  duration?:number;
  /** Blur radius in pixels applied to the outgoing and incoming layers. Default 10. */
  blur?:number;
  /** Which box dimensions animate between the old and new size. Default 'height'. */
  morph?:'height'|'both'|'none';
  /** Root element tag. Default 'div'. */
  as?:'div'|'span';
  /** Set to false to turn off the decorative blur, fade and resize animation. Default true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties;
}

const Render=render as unknown as ComponentType<Omit<BlurCrossfadeProps,'motion'>>;

/** Crossfades content with a blur when `id` changes. Content and timing come from the app. */
export function BlurCrossfade({motion=true,duration,...props}:BlurCrossfadeProps){
  return <Render {...props} duration={motion?duration:0}/>;
}
