"use client";
import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { uiKit } from './ui-kit.js';

export type PromptComposerProps = {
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
  /** App-owned controls on the left of the footer, such as a model or mode picker. */
  toolbar?: ReactNode;
  /** Set false to stop the status-dot animation. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
};

const arrowUp = 'M12 5.5V19M18 11C18 11 13.58 5 12 5S6 11 6 11';
const stopSquare = 'M7 7h10v10H7z';

export function PromptComposer({ value, onValueChange, onSend, running = false, onStop, disabled = false, label = 'Message', placeholder = 'Write a message…', attachments, toolbar, motion = true, className, style }: PromptComposerProps) {
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const canStop = running && !!onStop;
  const canSend = !running && value.trim().length > 0;
  async function act() {
    if (disabled || busy.current || (running ? !onStop : !value.trim())) return;
    busy.current = true; setPending(true); setError('');
    try { if (running) await onStop?.(); else await onSend(value); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not complete the request. Try again.'); }
    finally { busy.current = false; setPending(false); }
  }
  const actionLabel = pending ? 'Working' : running ? 'Stop' : 'Send message';
  return <form aria-label="Prompt composer" className={['ui-composer', className].filter(Boolean).join(' ')} data-motion={motion ? 'auto' : 'off'} style={style} onSubmit={event => { event.preventDefault(); void act(); }} aria-busy={pending}>
    <style href="ui-prompt-composer" precedence="default">{css}</style>
    {attachments != null && <div className="ui-composer__attachments">{attachments}</div>}
    <div className="ui-composer__write">
      <textarea aria-label={label} placeholder={placeholder} value={value} disabled={disabled} rows={2} onChange={event => onValueChange(event.target.value)} onKeyDown={event => {
        if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
          event.preventDefault(); if (!running) void act();
        }
      }} />
    </div>
    <div className="ui-composer__footer">
      <div className="ui-composer__toolbar">{toolbar}</div>
      <button type="submit" className="ui-composer__send" data-primary aria-label={actionLabel} disabled={disabled || pending || (running ? !canStop : !canSend)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{running ? <path d={stopSquare} fill="currentColor" /> : <path d={arrowUp} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}</svg>
      </button>
    </div>
    {error && <p role="alert">{error}</p>}
  </form>;
}

const css = uiKit('.ui-composer') + `
.ui-composer{max-width:640px;padding:10px;background:var(--oz-tray,#f5f5f5);border-radius:calc(var(--oz-radius-lg,10px) + 6px)}
.ui-composer__write{padding:12px 14px 10px;border-radius:14px;background:var(--oz-surface,#fff);box-shadow:0 0 0 .5px var(--oz-border,var(--_oz-border,rgba(0,0,0,.08))),0 1px 2px 0 rgba(0,0,0,.04)}
.ui-composer__write:focus-within{box-shadow:0 0 0 .5px var(--oz-border,var(--_oz-border,rgba(0,0,0,.08))),0 0 0 2px var(--oz-focus,rgba(0,96,226,.7))}
.ui-composer textarea{min-height:40px;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;outline:none;color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)))}
.ui-composer textarea::placeholder{color:var(--oz-placeholder,var(--_oz-placeholder,rgba(0,0,0,.36)))}
.ui-composer__attachments{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
.ui-composer__footer{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;padding:0 2px}
.ui-composer__toolbar{display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap}
.ui-composer__send{flex:none;display:grid;place-items:center;width:28px;height:28px;padding:0;border-radius:8px}
.ui-composer__send svg{width:16px;height:16px}
.ui-composer__send:disabled{background:var(--oz-subtle,var(--_oz-hover,rgba(0,0,0,.06)));color:var(--oz-placeholder,var(--_oz-placeholder,rgba(0,0,0,.36)));opacity:1}
.ui-composer p{margin:8px 2px 0}
:where(.dark,[data-theme="dark"]) .ui-composer{background:#161618}
`;
