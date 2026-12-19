"use client";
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
function Request({ requestId, title, description, scope, consequence, status, onDecide, acknowledgement, className, style, motion }: ApprovalRequestProps) {
  const [checked, setChecked] = useState(false);
  const action = useAgentAction();
  const disabled = status !== 'pending' || !onDecide || action.locked;
  return <section className={['ui-agent', className].filter(Boolean).join(' ')}  data-motion={motion ? 'auto' : 'off'} style={style} aria-label={title}>
    <style href="ui-agent-surfaces" precedence="default">{agentCss}</style>
    <header><div className="ui-agent__eyebrow">Permission request</div><div className="ui-agent__row"><h3>{title}</h3><span className="ui-agent__badge">{status}</span></div>{description && <p className="ui-agent__muted">{description}</p>}</header>
    <dl>{scope.map((item, index) => <div key={index} style={{display:'contents'}}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
    <div className="ui-agent__content"><div className="ui-agent__inset ui-agent__notice">{consequence}</div></div>
    {status === 'pending' && <footer>{acknowledgement && <label><input type="checkbox" checked={checked} disabled={disabled} onChange={event => setChecked(event.target.checked)} /> {acknowledgement}</label>}
      <div className="ui-agent__actions"><button type="button" disabled={disabled} onClick={() => void action.run(() => onDecide?.(requestId, 'deny'))}>Deny</button><button type="button" data-primary disabled={disabled || (!!acknowledgement && !checked)} onClick={() => void action.run(() => onDecide?.(requestId, 'approve'))}>{action.pending ? 'Submitting…' : 'Approve once'}</button></div>
      {action.submitted && <p role="status">Decision submitted. Waiting for confirmation.</p>}{action.error && <p role="alert">{action.error}</p>}
    </footer>}
  </section>;
}
