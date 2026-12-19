"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './client-context-original.js';

export interface ClientContextPerson {name:string;avatar?:string}
export interface ClientContextMark {letter:string;bg:string;fg:string}
export interface ClientContextKpi {label:string;value:string;previous:string;delta:number;points:number[];color:string}
export interface ClientContextReport {name:string;when:string;summary:string}
export interface ClientContextFile {name:string;type:'pdf'|'xlsx'|'csv'|'doc'}
export type ClientContextItem = {id:string;when:string;author?:ClientContextPerson} & (
  {kind:'note';text:string}
  |{kind:'report';report:string}
  |{kind:'files';files:ClientContextFile[];text?:string}
  |{kind:'integration';app:string;connected:boolean}
);
export interface ClientContextClient {id:string;name:string;meta?:string;mark:ClientContextMark;kpis:ClientContextKpi[];reports:ClientContextReport[];context:ClientContextItem[]}
export interface ClientContextProps {
  /** Clients to show. Empty renders nothing. */
  clients?:ClientContextClient[];
  /** Person shown as author of new notes. */
  me?:ClientContextPerson;
  /** Files the user can attach to a new note. */
  files?:ClientContextFile[];
  /** Sync state per client id, e.g. `'syncing'` or a label such as `'3m ago'`. Undefined shows "Sync now". */
  syncStatus?:Record<string,string>;
  /** Called when the user presses Sync for a client. The caller updates `syncStatus`. */
  onSync?:(clientId:string)=>void;
  /** Called when the user asks for a report. The caller generates it and updates `clients`. */
  onGenerateReport?:(clientId:string,reportName:string)=>void;
  /** Called when a note or files are added. */
  onAddContext?:(clientId:string,text:string,files:ClientContextFile[])=>void;
  /** Called when the user creates a client. The caller adds it to `clients`. */
  onCreateClient?:(name:string)=>void;
  /** Set to false to turn off decorative animation. Default true. */
  motion?:boolean;
  className?:string;
  style?:CSSProperties;
}

const Original=render as unknown as ComponentType<ClientContextProps>;
/** Client context panel with KPIs, notes, reports, files and integrations. All data comes from props. */
export function ClientContext(props:ClientContextProps){return <Original {...props}/>;}
