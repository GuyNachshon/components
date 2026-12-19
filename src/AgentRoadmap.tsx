"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './agent-roadmap-original.js';
export interface RoadmapLane {
 id:string;name:string;
 /** Calendar dates in YYYY-MM-DD format. */
 start:string;target:string;projected?:string;
 progress?:number;progressLabel?:string;history?:number[];
 health?:'on-track'|'at-risk'|'off-track'|'waiting'|'done';
 status?:string;working?:boolean;after?:string|string[];
 agent?:{id?:string;name?:string;color?:string};
 needs?:{label:string;action?:string};
}
export interface AgentRoadmapProps {
 lanes:RoadmapLane[];from?:string;to?:string;today?:string;grid?:number;
 onAction?:(lane:RoadmapLane)=>void;onOpen?:(lane:RoadmapLane)=>void;
 empty?:ReactNode;motion?:boolean;className?:string;
 style?:CSSProperties&{[variable:`--${string}`]:string|number};
}
const Original=render as unknown as ComponentType<AgentRoadmapProps>;
export function AgentRoadmap({lanes,empty='No work planned yet',motion=true,className,style,...props}:AgentRoadmapProps){
 if(!lanes.length)return <div role="status" className={className} style={style}>{empty}</div>;
 return <><style href="oz-roadmap-motion" precedence="default">{`.ui-armc.oz-motion-off *,.ui-armc.oz-motion-off *::before,.ui-armc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-armc.oz-motion-off .ui-armc__link{stroke-dashoffset:0}`}</style><Original {...props} lanes={lanes} empty={empty} motion={motion} style={style} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;
}
