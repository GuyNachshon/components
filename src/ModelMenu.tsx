"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './model-menu-original.js';

export interface ModelMenuModel {name:string;logo?:ReactNode}
export interface ModelMenuProps {models:ModelMenuModel[];title?:ReactNode;selected?:number;motion?:boolean;hold?:number;walk?:number;className?:string;style?:CSSProperties & {[variable:`--${string}`]:string|number}}

const Menu=render as unknown as ComponentType<ModelMenuProps & {playing:boolean}>;
/** Model picker card with a highlight that cycles through the first rows. Models and logos come from the app; motion=false holds the selection still. */
export function ModelMenu({motion=true,...props}:ModelMenuProps){return <Menu {...props} playing={motion}/>;}
