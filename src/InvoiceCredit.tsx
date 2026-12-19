"use client";
import type {ComponentType,CSSProperties} from 'react';
import {render} from './invoice-credit-original.js';

export interface InvoiceCreditParty {
  /** Display name. Omit to hide the name line. */
  name?: string;
  /** Address lines, rendered in order. */
  lines: string[];
}

export interface InvoiceCreditLine {
  id: string;
  name: string;
  /** Quantity. Non-finite values render as an em dash. */
  qty: number;
  /** Unit price in major currency units. */
  rate: number;
  /** Tax rate as a fraction, e.g. 0.2 for 20%. */
  tax: number;
  /** Optional group heading; lines with the same group are listed together. */
  group?: string;
}

export interface InvoiceCreditProps {
  /** Issuing party, shown as "From". */
  seller?: InvoiceCreditParty;
  /** Receiving party, shown as "To". */
  buyer?: InvoiceCreditParty;
  /** Invoice number shown in the invoice and as the related invoice on the credit note. */
  invoiceNo?: string;
  /** Credit note number. */
  creditNo?: string;
  invoiceDate?: string;
  dueDate?: string;
  /** Billing period label. */
  period?: string;
  /** Invoice line items. The credit note lets the user pick lines and partial amounts. */
  lines: InvoiceCreditLine[];
  /** Currency code (ISO 4217, e.g. "EUR") or a symbol such as "$". */
  currency?: string;
  /** Called when the user issues the credit note, with the credited amount per line id and the total. */
  onIssue?: (credited: Record<string, number>, total: number) => void;
  className?: string;
  style?: CSSProperties & {[variable: `--${string}`]: string | number};
  /** Decorative animation and transitions. Set to false to turn them off. Defaults to true. */
  motion?: boolean;
}

const Tree = render as unknown as ComponentType<InvoiceCreditProps>;
const NO_PARTY: InvoiceCreditParty = {lines: []};

/** Invoice and credit-note view with line selection, partial credit amounts and issue action. Data comes from the app. */
export function InvoiceCredit({seller = NO_PARTY, buyer = NO_PARTY, ...props}: InvoiceCreditProps) {
  return <Tree seller={seller} buyer={buyer} {...props}/>;
}
