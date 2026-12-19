"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './agent-org-chart-original.js';
export interface AgentOrgChartNode {id:string;kind:'person'|'agent';name:string;parent?:string;role?:string;avatar?:string;model?:string;logo?:ReactNode;color?:string;status?:'working'|'waiting'|'idle';task?:string;tools?:{name:string;logo?:ReactNode}[]}
export interface AgentOrgChartEscalation {id:string;from:string;to?:string;label?:string}
export interface AgentOrgChartAction {id:string;from:string;to:string;label?:string}
export interface AgentOrgChartProps {nodes:AgentOrgChartNode[];escalations?:AgentOrgChartEscalation[];onApprove?:(request:AgentOrgChartAction)=>void;onReply?:(request:AgentOrgChartAction)=>void;title?:string;emptyLabel?:string;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Chart=render as unknown as ComponentType<AgentOrgChartProps>;
/** Original ownership tree with requests routed to an ancestor; caller resolves approvals. */
export function AgentOrgChart({motion=true,className,...props}:AgentOrgChartProps){return <><style href="oz-org-chart-motion" precedence="default">{`.ui-aocc.oz-motion-off *, .ui-aocc.oz-motion-off *::before, .ui-aocc.oz-motion-off *::after{animation:none!important;transition:none!important}.ui-aocc.oz-motion-off .ui-aocc__light{display:none}`}</style><Chart {...props} motion={motion} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
