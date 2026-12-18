"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork } from './appearance.js';
import { useState, type ReactNode } from 'react';
import { agentCss, useAgentAction, type AgentSurfaceProps } from './agent-shared.js';

export type ApprovalRequestProps = AgentSurfaceProps & {
  /** A new ID is required for every change to the action or its scope. */
  requestId: string;
  title: string;
  description?: ReactNode;
  scope: { label: string; value: ReactNode }[];
  consequence: ReactNode;
  status: 'pending' | 'approved' | 'denied' | 'expired';
  onDecide?: (requestId: string, decision: 'approve' | 'deny') => void | Promise<void>;
  /** Optional explicit acknowledgement for consequential actions. */
  acknowledgement?: string;
};
export function ApprovalRequest(props: ApprovalRequestProps) { return <Request key={props.requestId} {...props} />; }
function Request({ requestId, title, description, scope, consequence, status, onDecide, acknowledgement, className, style, appearance, motion, accentColor, illustration }: ApprovalRequestProps) {
  const [checked, setChecked] = useState(false);
  const action = useAgentAction();
  const disabled = status !== 'pending' || !onDecide || action.locked;
  return <section className={['oz-agent', className].filter(Boolean).join(' ')}  {...appearanceAttributes({ appearance, motion, accentColor, style })} aria-label={title}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-agent-surfaces" precedence="default">{agentCss}</style>
    <header><SurfaceArtwork kind="approval" illustration={illustration} /><div className="oz-agent__eyebrow">Permission request</div><div className="oz-agent__row"><h3>{title}</h3><span className="oz-agent__badge">{status}</span></div>{description && <p className="oz-agent__muted">{description}</p>}</header>
    <dl>{scope.map((item, index) => <div key={index} style={{display:'contents'}}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
    <div className="oz-agent__content"><div className="oz-agent__inset oz-agent__notice">{consequence}</div></div>
    {status === 'pending' && <footer>{acknowledgement && <label><input type="checkbox" checked={checked} disabled={disabled} onChange={event => setChecked(event.target.checked)} /> {acknowledgement}</label>}
      <div className="oz-agent__actions"><button type="button" disabled={disabled} onClick={() => void action.run(() => onDecide?.(requestId, 'deny'))}>Deny</button><button type="button" data-primary disabled={disabled || (!!acknowledgement && !checked)} onClick={() => void action.run(() => onDecide?.(requestId, 'approve'))}>{action.pending ? 'Submitting…' : 'Approve once'}</button></div>
      {action.submitted && <p role="status">Decision submitted. Waiting for confirmation.</p>}{action.error && <p role="alert">{action.error}</p>}
    </footer>}
  </section>;
}
