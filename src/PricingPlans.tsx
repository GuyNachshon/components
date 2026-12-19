"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './pricing-plans-original.js';

export type PricingBilling = 'monthly'|'yearly';
export interface PricingPlanLimit {icon?:ReactNode;label:ReactNode;value:ReactNode}
export interface PricingPlanFeature {label:ReactNode;included:boolean}
/** One plan card. `pick` is how many of `integrations` this plan includes. */
export interface PricingPlan {id:string;name:string;badge?:ReactNode;price?:{monthly?:number;yearly?:number};limits?:PricingPlanLimit[];sync?:ReactNode;pick?:number;features?:PricingPlanFeature[];cta?:ReactNode;onSelect?:(billing:PricingBilling)=>void}
/** An integration shown in each plan's details. `background` fills the tile when set. */
export interface PricingIntegration {name:string;icon:ReactNode;background?:string}
export interface PricingPlansProps {
  /** Heading. Omit to hide. */
  title?:ReactNode;
  /** Supporting line under the heading. Omit to hide. */
  subtitle?:ReactNode;
  plans?:PricingPlan[];
  integrations?:PricingIntegration[];
  defaultBilling?:PricingBilling;
  /** Currency code (e.g. "EUR") or symbol prefix used when a price has no code. */
  currency?:string;
  /** Decorative transitions and the price roll. Default true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties & {[variable:`--${string}`]:string|number};
}
type OriginalPlan = PricingPlan & {limits:PricingPlanLimit[];features:PricingPlanFeature[];pick:number};
type OriginalProps = Omit<PricingPlansProps,'plans'> & {plans:OriginalPlan[]};

const MOTION_OFF='.ui-ppc.oz-motion-off *,.ui-ppc.oz-motion-off *::before,.ui-ppc.oz-motion-off *::after{transition:none!important;animation:none!important}';
const Original=render as unknown as ComponentType<OriginalProps>;
/** Billing switch with monthly/yearly prices, plan limits, feature lists and integrations. Data comes from the app. */
export function PricingPlans({plans=[],...props}:PricingPlansProps){
  return <><style href="oz-pricing-plans-motion" precedence="default">{MOTION_OFF}</style><Original {...props} plans={plans.map(plan=>({limits:[],features:[],pick:0,...plan}))}/></>;
}
