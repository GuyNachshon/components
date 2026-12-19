"use client";
import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { render } from './agent-metro-map-original.js';
export interface MetroLine { id: string; name: string; stations: string[]; color?: string; at?: string; status?: 'idle' | 'running' | 'done' | 'waiting' | 'failed'; model?: string; logo?: ReactNode }
export interface MetroStation { id: string; label: string; col: number; row: number; labelSide?: 'above' | 'below' | 'left' | 'right' | 'above-left' | 'above-right' | 'below-left' | 'below-right'; status?: 'now' | 'done' | 'ahead' | 'waiting' | 'failed'; detail?: string; duration?: string; tools?: {name: string; logo?: ReactNode}[] }
export type MetroSelection = {line: MetroLine} | {station: MetroStation} | null;
export interface AgentMetroMapProps { lines: MetroLine[]; stations: MetroStation[]; title?: string; onApprove?: (station: MetroStation)=>void; onReject?: (station: MetroStation)=>void; onSelect?: (selection: MetroSelection)=>void; empty?: ReactNode; motion?: boolean; className?: string; style?: CSSProperties & {[variable: `--${string}`]: string | number} }
const Original = render as unknown as ComponentType<AgentMetroMapProps>;
export function AgentMetroMap({lines,stations,empty='No stations',motion=true,className,style,...props}:AgentMetroMapProps){
 if(!stations.length)return <div role="status" className={className} style={style}>{empty}</div>;
 return <><style href="oz-metro-motion" precedence="default">{`.ui-ammc.oz-motion-off *,.ui-ammc.oz-motion-off *::before,.ui-ammc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} lines={lines} stations={stations} motion={motion} style={style} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;
}
