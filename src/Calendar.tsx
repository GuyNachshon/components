"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';import {render} from './calendar-original.js';
export type CalendarView='day'|'week'|'month'|'year';
export interface CalendarPerson {name:string;avatar?:string}
export interface CalendarEvent {id:string;title:string;/** Local ISO datetime, e.g. 2026-02-04T09:00. */start:string;end:string;tone?:'blue'|'violet'|'teal'|'gray'|'orange'|'red';people?:CalendarPerson[];link?:{href:string;label?:string;icon?:ReactNode}}
export interface CalendarProps {events:CalendarEvent[];/** ISO date YYYY-MM-DD. */date:string;today:string;onDateChange:(date:string)=>void;view?:CalendarView;onViewChange?:(view:CalendarView)=>void;days?:5|7;startHour?:number;endHour?:number;/** Minutes since local midnight; omit to hide the now marker. */nowMinutes?:number;onEventClick?:(event:CalendarEvent)=>void;bar?:boolean;motion?:boolean;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<CalendarProps>;
export function Calendar({motion=true,className,...props}:CalendarProps){return <><style href="oz-calendar-motion" precedence="default">{`.ui-calc.oz-motion-off *,.ui-calc.oz-motion-off *::before,.ui-calc.oz-motion-off *::after{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>;}
