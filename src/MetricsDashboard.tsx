"use client";
import type { ComponentType, CSSProperties } from 'react';
import { render } from './metrics-dashboard-original.js';

export type MetricsDashboardRange = '7d' | '30d' | '90d';
export type MetricsDashboardMetric = 'revenue' | 'orders' | 'aov' | 'refunds';
/** One day of caller data. `refunded` is the refunded order count for that day. */
export interface MetricsDashboardDay { date: Date; revenue: number; orders: number; refunded: number }
/** A ranked row for the products and channels lists; `share` is the fraction of revenue (0 to 1). */
export interface MetricsDashboardShare { name: string; share: number }
export interface MetricsDashboardProps {
  /** Heading shown at the top-left. Omit for no title. */
  title?: string;
  /** Subtitle beside the period label, for example a store name. Omit to hide. */
  site?: string;
  /** Initially selected period; the last 7, 30 or 90 entries of `data`. Default `'30d'`. */
  defaultRange?: MetricsDashboardRange;
  /** Initially selected KPI. Default `'revenue'`. */
  defaultMetric?: MetricsDashboardMetric;
  /** Daily series, oldest first. Required; the component renders no sample data. */
  data: readonly MetricsDashboardDay[];
  /** Product breakdown rows. Default empty, which shows "No products yet". */
  products?: readonly MetricsDashboardShare[];
  /** Channel breakdown rows. Default empty, which shows "No channels yet". */
  channels?: readonly MetricsDashboardShare[];
  /** ISO 4217 currency code for money values. Default `'USD'`. */
  currency?: string;
  /** Called with the selected period and metric when Export is pressed. */
  onExport?: (range: MetricsDashboardRange, metric: MetricsDashboardMetric) => void;
  /** Set to `false` to turn off decorative transitions. Default `true`. Reduced-motion is always respected. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Original KPI, trend and breakdown dashboard with caller-supplied data only. */
export const MetricsDashboard = render as unknown as ComponentType<MetricsDashboardProps>;
