"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork, type ComponentAppearance } from './appearance.js';
import { useRef, useState, type CSSProperties, type ReactNode } from 'react';

export type PromptComposerProps = ComponentAppearance & {
  value: string;
  onValueChange: (value: string) => void;
  onSend: (value: string) => void | Promise<void>;
  /** True while the app is generating a response. */
  running?: boolean;
  onStop?: () => void | Promise<void>;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
  /** App-owned attachment chips and controls; no hidden upload or model dependency. */
  attachments?: ReactNode;
  toolbar?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function PromptComposer({ value, onValueChange, onSend, running = false, onStop, disabled = false, label = 'Message', placeholder = 'Write a message…', attachments, toolbar, className, style, appearance, motion, accentColor, illustration }: PromptComposerProps) {
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function act() {
    if (disabled || busy.current || (running ? !onStop : !value.trim())) return;
    busy.current = true; setPending(true); setError('');
    try { if (running) await onStop?.(); else await onSend(value); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not complete the request. Try again.'); }
    finally { busy.current = false; setPending(false); }
  }
  return <form aria-label="Prompt composer" className={['oz-composer', className].filter(Boolean).join(' ')} {...appearanceAttributes({ appearance, motion, accentColor, style })} onSubmit={event => { event.preventDefault(); void act(); }} aria-busy={pending}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-prompt-composer" precedence="default">{css}</style>
    {illustration != null && <SurfaceArtwork kind="plan" illustration={illustration} />}
    {attachments != null && <div className="oz-composer__attachments">{attachments}</div>}
    <textarea aria-label={label} placeholder={placeholder} value={value} disabled={disabled} rows={3} onChange={event => onValueChange(event.target.value)} onKeyDown={event => {
      if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
        event.preventDefault(); if (!running) void act();
      }
    }} />
    <div className="oz-composer__footer"><div className="oz-composer__toolbar">{toolbar}</div><button type="submit" disabled={disabled || pending || (running ? !onStop : !value.trim())}>{pending ? 'Working…' : running ? 'Stop' : 'Send'}<span aria-hidden="true">{running ? ' ■' : ' ↑'}</span></button></div>
    {error && <p role="alert">{error}</p>}
  </form>;
}
const css = `
.oz-composer{width:100%;max-width:640px;padding:12px;border-radius:var(--oz-radius-lg,12px);background:var(--oz-surface,#fff);box-shadow:var(--oz-shadow-card,0 0 0 .5px #00000020,0 3px 8px #00000006);color:var(--oz-ink,#202020);font:13px/1.55 var(--oz-font,Inter,system-ui,sans-serif)}.oz-composer *{box-sizing:border-box}.oz-composer:focus-within{outline:2px solid var(--oz-focus,#3676c9);outline-offset:2px}.oz-composer textarea{display:block;resize:vertical;min-height:74px;max-height:320px;width:100%;padding:4px;border:0;background:transparent;color:inherit;font:inherit;outline:none}.oz-composer textarea::placeholder{color:var(--oz-muted,#777)}.oz-composer__footer{display:flex;align-items:center;gap:12px;margin-top:8px}.oz-composer__toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;flex:1;min-width:0;color:var(--oz-muted,#737373)}.oz-composer__attachments{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.oz-composer__footer>button{flex:none;background:var(--oz-ink,#202020);color:var(--oz-surface,#fff);font:inherit;border:0;border-radius:7px;padding:6px 12px;cursor:pointer}.oz-composer button:disabled{opacity:.5;cursor:default}.oz-composer button:focus-visible{outline:2px solid var(--oz-focus,#3676c9);outline-offset:3px}.oz-composer>p{margin:10px 4px 0;font-size:12px;color:#b83f3f}
`;
