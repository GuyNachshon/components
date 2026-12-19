"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render,DEFAULT_SHAPES,DEFAULT_ANCHORS} from './world-map-original.js';

export interface WorldMapProps {
  /** Highlighted continent value (for example `asia`). Controlled when set. */
  continent?: string;
  /** Initially highlighted continent when `continent` is not controlled. */
  defaultContinent?: string;
  /** Called with the continent value when the switcher changes it. */
  onContinentChange?: (continent:string)=>void;
  /** Show the continent switcher. Off by default. */
  showSwitcher?: boolean;
  /** Accessible label, or a function that receives the highlighted continent value. */
  label?: string|((continent:string)=>string);
  /** Path data per continent value. Entries merge over the built-in shapes. */
  shapes?: Record<string,string>;
  /** Anchor point `[x, y]` per continent value. Entries merge over the built-in anchors. */
  anchors?: Record<string,[number,number]>;
  /** Set to false to turn off decorative animation. Default true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties & {[variable:`--${string}`]:string|number};
}

const Map=render as unknown as ComponentType<WorldMapProps>;
/** World map that highlights one continent. Props come from the app; no sample data is shown by default. */
export function WorldMap({shapes,anchors,...props}:WorldMapProps){
  return <Map {...props} shapes={{...DEFAULT_SHAPES,...shapes}} anchors={{...(DEFAULT_ANCHORS as unknown as Record<string,[number,number]>),...anchors}}/>;
}
