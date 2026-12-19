"use client";
import type{ComponentType,CSSProperties}from'react';import{render}from'./comments-panel-original.js';
export interface CommentAuthor{name:string;avatar?:string}
export interface PanelComment{id:string;author:CommentAuthor;createdAt:number;text:string;resolved?:boolean}
export interface CommentsPanelProps{comments:PanelComment[];currentUser:CommentAuthor;title?:string;onRunEdit?:(comment:PanelComment)=>void|Promise<void>;onUndoEdit?:(comment:PanelComment)=>void|Promise<void>;onAdd?:(comment:PanelComment)=>void;onResolve?:(comment:PanelComment,resolved:boolean)=>void;onClose?:()=>void;now?:number;motion?:boolean;className?:string;style?:CSSProperties&{[variable:`--${string}`]:string|number}}
const Original=render as unknown as ComponentType<CommentsPanelProps>;
export function CommentsPanel({motion=true,className,...props}:CommentsPanelProps){return <><style href="oz-comments-motion" precedence="default">{`.ui-cpc.oz-motion-off *{animation:none!important;transition:none!important}`}</style><Original {...props} className={[className,!motion&&'oz-motion-off'].filter(Boolean).join(' ')}/></>}
