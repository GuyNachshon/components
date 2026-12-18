"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork } from './appearance.js';
import type { ReactNode } from 'react';
import { agentCss, useAgentAction, type AgentSurfaceProps } from './agent-shared.js';

export type AgentHandoffProps = AgentSurfaceProps & {
  handoffId: string;
  from: string;
  to: string;
  reason: ReactNode;
  context: { id: string; label: string; detail?: ReactNode }[];
  status: 'pending' | 'accepted' | 'declined';
  onDecide?: (handoffId: string, decision: 'accept' | 'decline') => void | Promise<void>;
  title?: string;
};
export function AgentHandoff(props: AgentHandoffProps) { return <Handoff key={props.handoffId} {...props} />; }
function Handoff({ handoffId, from, to, reason, context, status, onDecide, title = 'Transfer this task', className, style, appearance, motion, accentColor, illustration }: AgentHandoffProps) {
  const action = useAgentAction();
  return <section className={['oz-agent', className].filter(Boolean).join(' ')}  {...appearanceAttributes({ appearance, motion, accentColor, style })} aria-label={title}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-agent-surfaces" precedence="default">{agentCss}</style>
    <header><SurfaceArtwork kind="handoff" illustration={illustration} /><div className="oz-agent__eyebrow">Context handoff</div><div className="oz-agent__row"><h3>{title}</h3><span className="oz-agent__badge">{status}</span></div><p className="oz-agent__muted">{reason}</p></header>
    <dl><dt>From</dt><dd>{from}</dd><dt>To</dt><dd>{to}</dd></dl>
    <div className="oz-agent__content"><details><summary>Context to share · {context.length} items</summary><ul>{context.map(item => <li key={item.id}><strong>{item.label}</strong>{item.detail != null && <div className="oz-agent__muted">{item.detail}</div>}</li>)}</ul>{!context.length && <p className="oz-agent__muted">No context included.</p>}</details></div>
    {status === 'pending' && <footer><div className="oz-agent__actions" style={{marginTop:0}}><button type="button" disabled={!onDecide || action.locked} onClick={() => void action.run(() => onDecide?.(handoffId, 'decline'))}>Keep here</button><button type="button" data-primary disabled={!onDecide || action.locked} onClick={() => void action.run(() => onDecide?.(handoffId, 'accept'))}>{action.pending ? 'Requesting…' : 'Transfer task'}</button></div>{action.submitted && <p role="status">Decision sent. Waiting for confirmation.</p>}{action.error && <p role="alert">{action.error}</p>}</footer>}
  </section>;
}
