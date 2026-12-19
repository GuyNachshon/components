"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render} from './app-directory-original.js';

export interface AppDirectoryApp {id:string;name:string;vendor:string;description:string;categories:string[];logo?:ReactNode|false;tile?:string;essential?:boolean;connected?:boolean}
export interface AppDirectoryCategory {id:string;label:string;icon:ReactNode}
export interface AppDirectoryProps {
  /** Heading above the directory. Default: "Integrations". */
  title?:string;
  /** Supporting line under the heading. */
  subtitle?:string;
  /** Apps to list. Logos, names and vendors come from the caller. Default: none. */
  apps?:AppDirectoryApp[];
  /** Filter tabs. Default: the built-in set (Essentials, All apps, Analytics, Automation, ...). */
  categories?:AppDirectoryCategory[];
  /** Called with the app and its next connected state when the user toggles it. */
  onToggle?:(app:AppDirectoryApp,connected:boolean)=>void;
  /** App ids whose connect/disconnect request is still in flight. Shown as pending. */
  pendingIds?:string[];
  /** Set false to turn off decorative animation (transitions, keyframes, spinner motion). Default: true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties;
}

const Directory=render as unknown as ComponentType<AppDirectoryProps>;
/** Searchable grid of apps with category filters and connect toggles. All data comes from props. */
export function AppDirectory(props:AppDirectoryProps){return <Directory {...props}/>;}
