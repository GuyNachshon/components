"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork, type ComponentAppearance } from './appearance.js';
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export type CommandItem = { id: string; label: string; keywords?: string; group?: string; icon?: ReactNode; shortcut?: string; disabled?: boolean; onSelect: () => void | Promise<void> };
export type CommandMenuProps = ComponentAppearance & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  label?: string;
  placeholder?: string;
  emptyMessage?: string;
  className?: string;
  style?: CSSProperties;
};

export function CommandMenu({ open, onOpenChange, items, label = 'Commands', placeholder = 'Search commands…', emptyMessage = 'No matching commands.', className, style, appearance, motion, accentColor, illustration }: CommandMenuProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const busy = useRef(false);
  const session = useRef(0);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const visible = items.filter(item => `${item.label} ${item.keywords ?? ''} ${item.group ?? ''}`.toLowerCase().includes(query.toLowerCase().trim()));
  const enabled = visible.filter(item => !item.disabled);
  const active = enabled.find(item => item.id === activeId) ?? enabled[0];
  useEffect(() => {
    const node = dialog.current;
    if (!open || !node) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery(''); setActiveId(undefined); setError('');
    node.showModal(); input.current?.focus();
    return () => { session.current++; node.close(); previous?.focus(); };
  }, [open]);
  useEffect(() => {
    if (open && active) document.getElementById(`${id}-${active.id}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active?.id, id]);
  async function select(item: CommandItem) {
    if (busy.current || item.disabled) return;
    const currentSession = session.current;
    busy.current = true; setPending(true); setError('');
    try { await item.onSelect(); if (session.current === currentSession) onOpenChange(false); }
    catch (cause) { if (session.current === currentSession) setError(cause instanceof Error ? cause.message : 'Command failed. Try again.'); }
    finally { busy.current = false; setPending(false); }
  }
  return <dialog ref={dialog} aria-label={label} className={['oz-command', className].filter(Boolean).join(' ')} {...appearanceAttributes({ appearance, motion, accentColor, style })} onCancel={event => { event.preventDefault(); if (!busy.current) onOpenChange(false); }}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-command-menu" precedence="default">{css}</style>
    {illustration != null && <SurfaceArtwork kind="plan" illustration={illustration} />}
    <div className="oz-command__search"><input ref={input} role="combobox" aria-label={label} aria-expanded={open} aria-autocomplete="list" aria-controls={`${id}-list`} aria-activedescendant={active ? `${id}-${active.id}` : undefined} placeholder={placeholder} value={query} readOnly={pending} aria-disabled={pending || undefined} onChange={event => { setQuery(event.target.value); setActiveId(undefined); }} onKeyDown={event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault(); const index = enabled.findIndex(item => item.id === active?.id);
        setActiveId(enabled[(index + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length]?.id);
      } else if (event.key === 'Enter') { event.preventDefault(); if (active && !event.nativeEvent.isComposing) void select(active); }
    }} /><button type="button" aria-label="Close commands" disabled={pending} onClick={() => onOpenChange(false)}>Esc</button></div>
    <div id={`${id}-list`} role="listbox" aria-label={label} aria-busy={pending} className="oz-command__list">
      {visible.map((item, index) => <div key={item.id}>
        {item.group && (index === 0 || visible[index - 1].group !== item.group) && <div className="oz-command__group" role="presentation">{item.group}</div>}
        <div id={`${id}-${item.id}`} role="option" aria-selected={active?.id === item.id} aria-disabled={item.disabled || pending || undefined} onMouseDown={event => event.preventDefault()} onMouseMove={() => { if (!item.disabled) setActiveId(item.id); }} onClick={() => void select(item)}>
          {item.icon && <span aria-hidden="true">{item.icon}</span>}<span className="oz-command__label">{item.label}</span>{item.shortcut && <kbd>{item.shortcut}</kbd>}
        </div>
      </div>)}
    </div>
    {!visible.length && <p role="status">{emptyMessage}</p>}
    {error && <p role="alert">{error}</p>}
    <footer>{pending ? 'Working…' : '↑ ↓ Navigate · Enter Select · Esc Close'}</footer>
  </dialog>;
}
const css = `
.oz-command{width:min(520px,calc(100vw - 32px));max-height:calc(100dvh - 48px);padding:0;overflow:auto;border:0;border-radius:var(--oz-radius-lg,12px);background:var(--oz-surface,#fff);color:var(--oz-ink,#202020);box-shadow:0 0 0 .5px #00000020,0 20px 80px #00000025;font:13px/1.55 var(--oz-font,Inter,system-ui,sans-serif)}.oz-command *{box-sizing:border-box}.oz-command::backdrop{background:#00000030}.oz-command__search{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:.5px solid var(--oz-border,#e8e8e8)}.oz-command input{width:100%;min-width:0;border:0;background:transparent;color:inherit;font:inherit;outline:none}.oz-command__search:focus-within{box-shadow:inset 0 -2px var(--oz-focus,#3676c9)}.oz-command button,.oz-command kbd{font:11px/1.5 var(--oz-font,system-ui);border:1px solid var(--oz-border,#e8e8e8);border-radius:4px;padding:1px 5px;color:var(--oz-muted,#737373);background:transparent}.oz-command button{cursor:pointer;flex:none;white-space:nowrap}.oz-command button:focus-visible{outline:2px solid var(--oz-focus,#3676c9)}.oz-command__list{max-height:320px;overflow:auto;padding:6px}.oz-command [role=option]{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:6px;cursor:pointer}.oz-command [role=option][aria-selected=true]{background:var(--oz-subtle,#f3f3f3)}.oz-command [aria-disabled=true]{opacity:.45;cursor:default}.oz-command__label{flex:1;min-width:0;overflow-wrap:anywhere}.oz-command__group{padding:10px 10px 4px;font-size:11px;color:var(--oz-muted,#737373)}.oz-command footer{border-top:.5px solid var(--oz-border,#e8e8e8);padding:9px 16px;font-size:11px;color:var(--oz-muted,#737373)}.oz-command p{padding:8px 16px}.oz-command [role=alert]{color:#b83f3f}
`;
