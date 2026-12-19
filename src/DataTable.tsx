"use client";
import type {ComponentType,CSSProperties,ReactNode}from'react';import{render}from'./data-table-original.js';
export interface DataTableRow {id:string;logo?:ReactNode;[key:string]:unknown}
export interface DataTableColumn {key:string;label:string;type?:'text'|'title'|'number'|'tag'|'link';icon?:ReactNode;width?:string|number;editable?:boolean;options?:readonly string[];format?:(value:number)=>string}
export type DataTableTone='blue'|'violet'|'pink'|'green'|'amber'|'gray';
export interface DataTableProps {title:string;icon?:ReactNode;columns:readonly DataTableColumn[];/** Caller-owned rows; apply onRowsChange to commit edits, undo, add or delete. IDs must be unique. */rows:readonly DataTableRow[];tagTones?:Readonly<Record<string,DataTableTone>>;editable?:boolean;onRowsChange?:(rows:DataTableRow[])=>void;onSelectionChange?:(ids:string[])=>void;/** Optional caller-generated new row, with a unique ID. */createRow?:()=>DataTableRow;motion?:boolean;className?:string;style?:CSSProperties & Record<`--${string}`,string|number>}
const Original=render as unknown as ComponentType<DataTableProps>;
/** Original spreadsheet table: sorting, cell editing, range selection, clipboard and undo history. */
export function DataTable(props:DataTableProps){return <><style href="oz-data-table-motion" precedence="default">{`.ui-dtc[data-motion="off"] *, .ui-dtc[data-motion="off"] *::before, .ui-dtc[data-motion="off"] *::after{animation:none!important;transition:none!important}`}</style><Original {...props}/></>}
