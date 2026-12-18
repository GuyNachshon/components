"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork, type ComponentAppearance } from './appearance.js';
import type { CSSProperties, ReactNode } from 'react';

export type SourceItem = { id: string; title: string; href?: string; description?: ReactNode; meta?: string };
export type SourceListProps = ComponentAppearance & { sources: SourceItem[]; label?: string; emptyMessage?: ReactNode; className?: string; style?: CSSProperties };

export function SourceList({ sources, label = 'Sources', emptyMessage = 'No sources yet.', className, style, appearance, motion, accentColor, illustration }: SourceListProps) {
  return <section aria-label={label} className={['oz-sources', className].filter(Boolean).join(' ')} {...appearanceAttributes({ appearance, motion, accentColor, style })}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-source-list" precedence="default">{css}</style>
    <SurfaceArtwork kind="sources" illustration={illustration} /><header>{label}<span>{sources.length}</span></header>
    {sources.length ? <ol>{sources.map((source, index) => {
      // Only web URLs and local paths are navigable; other schemes render as plain text.
      const href = source.href && /^(https?:\/\/|\/(?!\/)|#|\.\.?\/)/i.test(source.href) && !/[\u0000-\u0020\\]/.test(source.href) ? source.href : undefined;
      return <li key={source.id}><span className="oz-sources__number" aria-hidden="true">{index + 1}</span><div>
        {href ? <a href={href}>{source.title}<span aria-hidden="true"> ↗</span></a> : <strong>{source.title}</strong>}
        {source.meta && <small>{source.meta}</small>}
        {source.description != null && <details><summary>Preview</summary><div className="oz-sources__preview">{source.description}</div></details>}
      </div></li>;
    })}</ol> : <p>{emptyMessage}</p>}
  </section>;
}
const css = `
.oz-sources{width:100%;max-width:560px;border-radius:var(--oz-radius-lg,10px);background:var(--oz-surface,#fff);box-shadow:var(--oz-shadow-card,0 0 0 .5px #00000018,0 2px 3px #00000005);font:13px/1.55 var(--oz-font,Inter,system-ui,sans-serif);color:var(--oz-ink,#202020)}.oz-sources *{box-sizing:border-box}.oz-sources header{padding:12px 16px;display:flex;gap:8px;font-weight:500}.oz-sources header span{color:var(--oz-muted,#737373);font-weight:400}.oz-sources ol{list-style:none;padding:0;margin:0}.oz-sources li{display:flex;gap:12px;padding:12px 16px;border-top:.5px solid var(--oz-border,#ececec)}.oz-sources li>div{min-width:0}.oz-sources__number{flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:6px;background:var(--oz-subtle,#f5f5f5);font-size:11px;color:var(--oz-muted,#737373)}.oz-sources a,.oz-sources strong{color:inherit;font-weight:500;text-decoration:none;overflow-wrap:anywhere}.oz-sources a:hover{text-decoration:underline}.oz-sources small{display:block;color:var(--oz-muted,#737373);overflow-wrap:anywhere}.oz-sources summary{width:fit-content;cursor:pointer;font-size:12px;color:var(--oz-muted,#737373);margin-top:5px}.oz-sources__preview{margin-top:8px;overflow-wrap:anywhere}.oz-sources p{padding:0 16px 16px}.oz-sources :is(a,summary):focus-visible{outline:2px solid var(--oz-focus,#3676c9);outline-offset:3px}
`;
