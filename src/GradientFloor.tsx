"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './gradient-floor-original.js';

export interface GradientFloorProps {children?:ReactNode;colors?:[string,string,string];speed?:number;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}

const Floor=render as unknown as ComponentType<GradientFloorProps>;
/** Drifting gradient panel that fills its box and sits behind caller content. `speed` is the drift cycle in seconds; `motion={false}` freezes it. */
export function GradientFloor(props:GradientFloorProps){return <Floor {...props}/>;}
