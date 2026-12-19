"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './tilt-card-original.js';

export interface TiltCardProps {
  /** Card content. Rendered inside the tilting surface. */
  children?: ReactNode;
  /** Maximum tilt in degrees on each axis. Default 10. */
  maxTilt?: number;
  /** Show the light sheen that follows the pointer. Default true. */
  glare?: boolean;
  /** Scale while the pointer is over the card. Default 1.02. */
  scale?: number;
  /** CSS perspective in pixels. Default 900. */
  perspective?: number;
  /** Set false to turn off pointer tilt, glare and hover lift. Default true. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties & {[variable:`--${string}`]:string|number};
}

const Tilt=render as unknown as ComponentType<TiltCardProps>;
/** Card that tilts toward the pointer with an optional glare. Content and size come from the app. */
export function TiltCard(props:TiltCardProps){return <Tilt {...props}/>;}
