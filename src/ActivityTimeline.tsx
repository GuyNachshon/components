"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork, type ComponentAppearance } from './appearance.js';
import type { CSSProperties, ReactNode } from 'react';

export type ActivityEvent = {
  id: string;
  title: ReactNode;
  status: 'pending' | 'running' | 'success' | 'error';
  /** Display text is supplied by the app to avoid locale and hydration differences. */
  time?: string;
  dateTime?: string;
  detail?: ReactNode;
};
export type ActivityTimelineProps = ComponentAppearance & {
  events: ActivityEvent[];
  label?: string;
  emptyMessage?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function ActivityTimeline({ events, label = 'Activity', emptyMessage = 'No activity yet.', className, style, appearance, motion, accentColor, illustration }: ActivityTimelineProps) {
  return <section className={['oz-timeline', className].filter(Boolean).join(' ')} {...appearanceAttributes({ appearance, motion, accentColor, style })} aria-label={label}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-activity-timeline" precedence="default">{css}</style>
    {illustration != null && <SurfaceArtwork kind="plan" illustration={illustration} />}
    {events.length ? <ol>{events.map(event => <li key={event.id} data-status={event.status}>
      <span className="oz-timeline__dot" aria-hidden="true" />
      <div className="oz-timeline__body"><div className="oz-timeline__heading"><strong>{event.title}</strong><span className="oz-timeline__status">{event.status}</span>{event.time && <time dateTime={event.dateTime}>{event.time}</time>}</div>
        {event.detail != null && <details><summary>Details</summary><div className="oz-timeline__detail">{event.detail}</div></details>}
      </div>
    </li>)}</ol> : <p>{emptyMessage}</p>}
  </section>;
}
const css = `
.oz-timeline{font:13px/1.55 var(--oz-font,Inter,system-ui,sans-serif);color:var(--oz-ink,#202020);width:100%;max-width:560px}
.oz-timeline *{box-sizing:border-box}.oz-timeline ol{list-style:none;padding:0;margin:0}.oz-timeline li{position:relative;display:flex;gap:14px;padding:0 0 24px}.oz-timeline li:last-child{padding-bottom:0}.oz-timeline li:not(:last-child):before{content:'';position:absolute;left:4px;top:16px;bottom:4px;width:1px;background:var(--oz-border,#e8e8e8)}
.oz-timeline__dot{flex:none;width:9px;height:9px;border-radius:50%;margin-top:6px;background:#a0a0a0;box-shadow:0 0 0 4px var(--oz-surface,#fff)}.oz-timeline [data-status=running] .oz-timeline__dot{background:#3676c9}.oz-timeline [data-status=success] .oz-timeline__dot{background:#39825c}.oz-timeline [data-status=error] .oz-timeline__dot{background:#bd4747}
.oz-timeline__body{min-width:0;flex:1}.oz-timeline__heading{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline}.oz-timeline strong{font-weight:500;overflow-wrap:anywhere}.oz-timeline time{margin-inline-start:auto}.oz-timeline time,.oz-timeline__status,.oz-timeline summary{font-size:12px;color:var(--oz-muted,#737373)}.oz-timeline__status{text-transform:capitalize}.oz-timeline summary{cursor:pointer;width:fit-content;margin-top:5px}.oz-timeline__detail{padding:10px 12px;margin-top:8px;border-radius:8px;background:var(--oz-subtle,#f5f5f5);overflow-wrap:anywhere}.oz-timeline summary:focus-visible{outline:2px solid var(--oz-focus,#3676c9);outline-offset:3px}
`;
