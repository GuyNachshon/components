"use client";
import type{ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./project-card-original.js';
export type ProjectCardTone='red'|'amber'|'green'|'blue'|'violet'|'gray';
export interface ProjectCardTask{id:string;label:string;done?:boolean;assignee?:string}
export interface ProjectCardStatus{id:string;label:string;tone?:ProjectCardTone;icon?:ReactNode}
export interface ProjectCardMember{name:string;avatar?:string}
export interface ProjectCardAction{label:string;onClick:()=>void}
export interface ProjectCardProps{title:string;tasks:readonly ProjectCardTask[];onTasksChange?:(tasks:ProjectCardTask[])=>void;statuses?:readonly ProjectCardStatus[];status?:string;onStatusChange?:(id:string)=>void;due?:string;members?:readonly ProjectCardMember[];action?:ProjectCardAction;hint?:ReactNode;trigger?:'hover'|'click';open?:boolean;defaultOpen?:boolean;onOpenChange?:(open:boolean)=>void;className?:string;style?:CSSProperties}
const Original=render as unknown as ComponentType<ProjectCardProps>;
/** Original project card with task progress, status, assignees, and expandable task list. */
export function ProjectCard(props:ProjectCardProps){return <Original {...props}/>}
