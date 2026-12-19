"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './project-flow-original.js';

export interface ProjectFlowProps {theme?:'light'|'dark';label?:string;className?:string;style?:CSSProperties;motion?:boolean;children?:ReactNode}

const Shell=render as unknown as ComponentType<ProjectFlowProps>;
/** Layout shell for a project flow diagram. Pass your own scene markup as children; motion={false} turns off the keyframes. */
export function ProjectFlow(props:ProjectFlowProps){return <Shell {...props}/>;}
