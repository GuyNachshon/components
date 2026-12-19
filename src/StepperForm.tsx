"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './stepper-form-original.js';
export type StepperFormValues = Record<string,unknown>;
export type StepperFormErrors = Record<string,string|undefined>;
export interface StepperFormContext {values:StepperFormValues;setValues:(values:Partial<StepperFormValues>)=>void;errors:StepperFormErrors;goTo:(id:string)=>void;next:()=>void}
export interface StepperFormStep {id:string;title:string;heading?:ReactNode;description?:ReactNode;/** Return a message per invalid field; an empty result lets the step advance. */validate?:(values:StepperFormValues)=>StepperFormErrors;render:(context:StepperFormContext)=>ReactNode}
export interface StepperFormProps {steps:readonly StepperFormStep[];initialValues:StepperFormValues;/** Rejected promises show their message in the form; the form stays on the last step. */onComplete?:(values:StepperFormValues)=>void|Promise<void>;initialStep?:number;step?:number;onStepChange?:(index:number)=>void;submitLabel?:string;submittingLabel?:string;success?:(values:StepperFormValues,reset:()=>void)=>ReactNode;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<StepperFormProps>;
/** Original multi-step form with per-step validation, keyboard-safe navigation and a success state. */
export function StepperForm({motion=true,className,...props}:StepperFormProps){return <><style href="oz-stepper-form-motion" precedence="default">{`.ui-stpc.oz-motion-off *{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
