"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork } from './appearance.js';
import { useLayoutEffect, useRef, useState } from 'react';
import { agentCss, useAgentAction, type AgentSurfaceProps } from './agent-shared.js';

export type AgentAssumption = { id: string; label: string; value: string; reason?: string; status: 'unreviewed' | 'confirmed' | 'corrected' };
export type AssumptionReviewProps = AgentSurfaceProps & {
  title?: string;
  assumptions: AgentAssumption[];
  onResolve?: (id: string, resolution: { status: 'confirmed' | 'corrected'; value: string }) => void | Promise<void>;
};
export function AssumptionReview({ title = 'Check my assumptions', assumptions, onResolve, className, style, appearance, motion, accentColor, illustration }: AssumptionReviewProps) {
  const list = useRef<HTMLUListElement>(null);
  const focused = useRef<{ element: HTMLElement; id: string } | null>(null);
  useLayoutEffect(() => {
    const previous = focused.current;
    if (!previous || previous.element.isConnected || document.activeElement !== document.body) return;
    const row = Array.from(list.current?.children ?? []).find(node => node instanceof HTMLElement && node.dataset.assumptionId === previous.id);
    row?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
  }, [assumptions]);
  return <section className={['oz-agent', className].filter(Boolean).join(' ')}  {...appearanceAttributes({ appearance, motion, accentColor, style })} aria-label={title}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-agent-surfaces" precedence="default">{agentCss}</style>
    <header><SurfaceArtwork kind="assumptions" illustration={illustration} /><div className="oz-agent__eyebrow">Shared understanding</div><h3>{title}</h3><p className="oz-agent__muted">{assumptions.filter(item => item.status === 'unreviewed').length} awaiting review</p></header>
    <ul ref={list} onFocusCapture={event => { const element = event.target; const id = element.closest<HTMLElement>('[data-assumption-id]')?.dataset.assumptionId; if (id) focused.current = { element, id }; }}>{assumptions.map(item => <Assumption key={JSON.stringify([item.id, item.value, item.status])} item={item} onResolve={onResolve} />)}</ul>
    {!assumptions.length && <div className="oz-agent__content">No assumptions to review.</div>}
  </section>;
}
function Assumption({ item, onResolve }: { item: AgentAssumption; onResolve: AssumptionReviewProps['onResolve'] }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(item.value);
  const action = useAgentAction();
  const disabled = !onResolve || action.locked;
  return <li data-assumption-id={item.id}><div className="oz-agent__row"><strong>{item.label}</strong><span className="oz-agent__badge">{item.status}</span></div><p>{item.value}</p>{item.reason && <details><summary>Why this assumption?</summary><p className="oz-agent__muted">{item.reason}</p></details>}
    {editing ? <form onSubmit={event => { event.preventDefault(); if (value.trim()) void action.run(() => onResolve?.(item.id, { status: 'corrected', value: value.trim() })); }}>
      <label className="oz-agent__muted">Correct {item.label}<textarea autoFocus value={value} disabled={action.locked} onChange={event => setValue(event.target.value)} /></label>
      <div className="oz-agent__actions"><button type="button" disabled={action.locked} onClick={() => { setValue(item.value); setEditing(false); }}>Cancel</button><button type="submit" data-primary disabled={disabled || !value.trim()}>{action.pending ? 'Saving…' : 'Save correction'}</button></div>
    </form> : <div className="oz-agent__actions">{item.status === 'unreviewed' && <button type="button" disabled={disabled} onClick={() => void action.run(() => onResolve?.(item.id, { status: 'confirmed', value: item.value }))}>Confirm</button>}<button type="button" disabled={disabled} onClick={() => setEditing(true)}>Correct</button></div>}
    {action.submitted && <p role="status">Review submitted. Waiting for confirmation.</p>}{action.error && <p role="alert">{action.error}</p>}
  </li>;
}
