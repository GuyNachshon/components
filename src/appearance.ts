"use client";
import { createElement as h, type CSSProperties, type ReactNode } from 'react';

export type ComponentAppearance = {
  /** Rich preserves depth and artwork; minimal keeps the functional surface. */
  appearance?: 'rich' | 'minimal';
  /** Disable decorative animation. The system reduced-motion preference always wins. */
  motion?: boolean;
  accentColor?: string;
  /** Replace the default artwork, or use false to hide it. */
  illustration?: ReactNode | false;
};
export function appearanceAttributes({ appearance = 'rich', motion = true, accentColor, style }: ComponentAppearance & { style?: CSSProperties }) {
  return {
    'data-oz-appearance': appearance,
    'data-oz-motion': motion ? 'auto' : 'off',
    style: { ...(accentColor ? { '--oz-accent': accentColor } : {}), ...style } as CSSProperties,
  };
}

type ArtKind = 'plan' | 'approval' | 'assumptions' | 'run' | 'handoff' | 'result' | 'upload' | 'sources';
const paths: Record<ArtKind, string> = {
  plan: 'M9 8h14M9 14h10M9 20h14M5 8h.1M5 14h.1M5 20h.1',
  approval: 'M14 3 24 7v8c0 6-10 11-10 11S4 21 4 15V7L14 3ZM9 14l4 4 7-8',
  assumptions: 'M5 8h18M5 20h18M11 5v6M18 17v6',
  run: 'M10 7v14M19 7v14',
  handoff: 'M5 14h19M17 7l7 7-7 7',
  result: 'M6 4h12l5 5v15H6V4ZM18 4v6h5M10 16l3 3 6-6',
  upload: 'M14 20V5M8 11l6-6 6 6M5 20v5h18v-5',
  sources: 'M6 4h12l5 5v15H6V4ZM18 4v6h5M10 14h9M10 19h7',
};
/** Decorative artwork only: never communicates progress or an unconfirmed outcome. */
export function SurfaceArtwork({ kind, illustration }: { kind: ArtKind; illustration?: ReactNode | false }) {
  if (illustration === false) return null;
  if (illustration != null) return h('div', { className: 'oz-art oz-art--custom', 'aria-hidden': true }, illustration);
  const glyph = (name: ArtKind, key: string) => h('svg', { key, viewBox:'0 0 28 28', fill:'none', stroke:'currentColor', strokeWidth:1.35, strokeLinecap:'round', strokeLinejoin:'round' }, h('path', {d:paths[name]}));
  return h('div', { className:`oz-art oz-art--${kind}`, 'aria-hidden':true },
    h('div', {className:'oz-art__halo'}),
    h('div', {className:'oz-art__track'}),
    h('div', {className:'oz-art__paper oz-art__paper--back'}, h('i'), h('i'), h('i')),
    h('div', {className:'oz-art__paper oz-art__paper--front'}, h('i'), h('i'), h('i')),
    h('div', {className:'oz-art__satellite oz-art__satellite--left'}, glyph(kind === 'handoff' ? 'sources' : 'assumptions','left')),
    h('div', {className:'oz-art__node'}, glyph(kind,'center')),
    h('div', {className:'oz-art__satellite oz-art__satellite--right'}, glyph(kind === 'handoff' ? 'plan' : 'sources','right')),
  );
}

export const appearanceCss = `
:where([data-oz-appearance]){--oz-accent:#5268ed;--oz-art-surface:var(--oz-surface,#fff);--oz-art-ink:var(--oz-ink,#24262a)}
.oz-art{height:120px;position:relative;isolation:isolate;display:grid;place-items:center;overflow:visible;color:var(--oz-accent);margin:0 auto 16px;max-width:360px;width:100%;pointer-events:none}
.oz-art--custom>*{max-width:100%;max-height:120px}.oz-art__halo{position:absolute;inset:14px 20%;border-radius:50%;background:radial-gradient(ellipse,color-mix(in srgb,var(--oz-accent) 16%,transparent),transparent 70%);opacity:.8}.oz-art__track{position:absolute;inset:50% 10% auto;border-top:1px dashed color-mix(in srgb,var(--oz-accent) 23%,#e7e9ed);transform:rotate(-7deg)}
.oz-art__node,.oz-art__satellite,.oz-art__paper{position:absolute;display:grid;place-items:center;background:var(--oz-art-surface);border-radius:18px;box-shadow:inset 0 0 0 1px #ffffffaa,0 0 0 .5px #22242b19,0 12px 22px -10px #26314a30,0 3px 5px -2px #26314a18}
.oz-art__node{width:64px;height:64px;transform:rotate(-8deg);z-index:3;background:linear-gradient(155deg,var(--oz-art-surface) 40%,color-mix(in srgb,var(--oz-accent) 9%,var(--oz-art-surface)));animation:oz-art-arrive 650ms cubic-bezier(.22,1,.36,1) both}.oz-art__node svg{width:29px;height:29px}.oz-art__satellite{width:42px;height:42px;border-radius:13px;color:var(--oz-muted,#8e949f)}.oz-art__satellite svg{width:22px;height:22px}.oz-art__satellite--left{left:12%;top:43px;transform:rotate(-13deg)}.oz-art__satellite--right{right:12%;top:25px;transform:rotate(10deg)}.oz-art__paper{width:68px;height:84px;padding:18px 12px;gap:8px;align-content:start;border-radius:9px;left:calc(50% - 34px);top:20px}.oz-art__paper i{height:3px;width:100%;border-radius:2px;background:color-mix(in srgb,var(--oz-accent) 16%,#e8eaf0)}.oz-art__paper i:last-child{width:65%}.oz-art__paper--back{transform:translate(-17px,-10px) rotate(-17deg)}.oz-art__paper--front{transform:translate(15px,-3px) rotate(10deg)}
.oz-art--plan .oz-art__node,.oz-art--result .oz-art__node,.oz-art--sources .oz-art__node{width:44px;height:44px;border-radius:13px;left:calc(50% + 14px);top:64px}.oz-art--plan .oz-art__satellite,.oz-art--result .oz-art__satellite,.oz-art--sources .oz-art__satellite,.oz-art--upload .oz-art__satellite{display:none}.oz-art--approval .oz-art__paper,.oz-art--run .oz-art__paper,.oz-art--assumptions .oz-art__paper,.oz-art--handoff .oz-art__paper{display:none}.oz-art--run .oz-art__track{inset:12px 28%;height:92px;border:1px dashed color-mix(in srgb,var(--oz-accent) 30%,#e7e9ed);border-radius:50%;transform:rotate(-22deg)}.oz-art--handoff .oz-art__node{width:38px;height:38px;border-radius:50%;background:var(--oz-art-surface);box-shadow:0 0 0 5px var(--oz-art-surface),0 0 0 6px #22242b0a;transform:none}.oz-art--handoff .oz-art__satellite{width:60px;height:60px;border-radius:18px;top:30px;color:var(--oz-accent)}.oz-art--handoff .oz-art__satellite--left{left:15%}.oz-art--handoff .oz-art__satellite--right{right:15%}.oz-art--handoff .oz-art__track{transform:none}.oz-art--upload .oz-art__node{top:58px;width:48px;height:48px;border-radius:14px}.oz-art--upload .oz-art__paper--front{transform:translate(19px,-7px) rotate(16deg)}
[data-oz-appearance=rich]{--oz-shadow-card:0 0 0 .5px #22242b14,0 3px 5px -3px #26314a15,0 18px 38px -22px #26314a32}
[data-oz-appearance=minimal] .oz-art{display:none}
[data-oz-appearance=rich] :is(.oz-agent__actions button,.oz-upload button,.oz-composer__footer>button){transition:transform 160ms cubic-bezier(.22,1,.36,1),opacity 160ms ease;box-shadow:0 1px 2px #00000008,inset 0 1px 0 #ffffff30}
[data-oz-appearance=rich] :is(.oz-agent__actions button,.oz-upload button,.oz-composer__footer>button):active:not(:disabled){transform:scale(.97)}
[data-oz-appearance=rich] .oz-agent__number{border-radius:50%;background:var(--oz-surface,#fff);box-shadow:0 0 0 .5px #00000014,0 2px 4px #0000000a;color:var(--oz-accent)}
[data-oz-appearance=rich].oz-agent>header{padding:24px 24px 18px}[data-oz-appearance=rich].oz-agent>ol{margin:0 12px 12px;border-radius:10px;background:color-mix(in srgb,var(--oz-accent) 2%,var(--oz-surface,#fff));box-shadow:inset 0 0 0 .5px #0000000b}[data-oz-appearance=rich].oz-agent>ol>li:first-child{border:0}[data-oz-appearance=rich] .oz-agent__eyebrow{letter-spacing:0;font-size:12px}[data-oz-appearance=rich] .oz-agent__eyebrow:before{background:var(--oz-accent)}
[data-oz-appearance=rich].oz-agent button[data-primary]{background:var(--oz-primary,#24262a)}
[data-oz-appearance=rich].oz-upload .oz-upload__drop{border:0;border-radius:16px;box-shadow:var(--oz-shadow-card);padding:24px;background:linear-gradient(180deg,var(--oz-surface,#fff),color-mix(in srgb,var(--oz-accent) 3%,var(--oz-surface,#fff)))}
[data-oz-appearance=rich].oz-upload .oz-upload__icon{display:none}[data-oz-appearance=rich].oz-composer{border-radius:18px;padding:16px;background:linear-gradient(var(--oz-surface,#fff),color-mix(in srgb,var(--oz-accent) 2%,var(--oz-surface,#fff)));box-shadow:var(--oz-shadow-card)}
[data-oz-appearance=rich].oz-composer__footer>button,[data-oz-appearance=rich].oz-composer .oz-composer__footer>button{border-radius:50px;background:var(--oz-accent)}
[data-oz-appearance=rich].oz-command{box-shadow:0 0 0 .5px #00000014,0 24px 80px -15px #1f294d45;border-radius:16px}[data-oz-appearance=rich].oz-command [role=option][aria-selected=true]{background:color-mix(in srgb,var(--oz-accent) 7%,var(--oz-surface,#fff))}[data-oz-appearance=rich].oz-command[open]{animation:oz-surface-enter 180ms cubic-bezier(.22,1,.36,1) both}
[data-oz-appearance=rich].oz-sources{border-radius:14px;box-shadow:var(--oz-shadow-card)}[data-oz-appearance=rich].oz-sources .oz-art{height:104px;margin-bottom:0}[data-oz-appearance=rich].oz-sources header{align-items:center;font-weight:500;padding:16px 20px}[data-oz-appearance=rich].oz-sources__number,[data-oz-appearance=rich].oz-sources .oz-sources__number{background:color-mix(in srgb,var(--oz-accent) 7%,var(--oz-surface,#fff));color:var(--oz-accent)}
[data-oz-appearance=rich].oz-timeline{background:var(--oz-surface,#fff);padding:22px;border-radius:14px;box-shadow:var(--oz-shadow-card)}[data-oz-appearance=rich].oz-timeline__dot,[data-oz-appearance=rich].oz-timeline .oz-timeline__dot{width:12px;height:12px;box-shadow:0 0 0 4px var(--oz-surface,#fff),0 0 0 5px #0000000a}[data-oz-appearance=rich].oz-timeline li:not(:last-child):before{left:5.5px;background:repeating-linear-gradient(to bottom,#dfe3eb 0 3px,transparent 3px 7px)}
@keyframes oz-art-arrive{from{opacity:0;translate:0 8px;scale:.92}to{opacity:1;translate:0 0;scale:1}}
@keyframes oz-surface-enter{from{opacity:0;transform:translateY(6px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
@media (hover:hover) and (prefers-reduced-motion:no-preference){[data-oz-motion=auto][data-oz-appearance=rich]:hover .oz-art__node{translate:0 -3px;transition:translate 250ms cubic-bezier(.22,1,.36,1)}}
[data-oz-motion=off] .oz-art__node,[data-oz-motion=off][data-oz-appearance], [data-oz-motion=off] button{animation:none!important;transition:none!important;translate:none!important}
@media(prefers-reduced-motion:reduce){[data-oz-appearance], [data-oz-appearance] .oz-art__node,[data-oz-appearance] button{animation:none!important;transition:none!important;translate:none!important}}
`;
