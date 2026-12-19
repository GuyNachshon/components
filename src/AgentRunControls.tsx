"use client";
import { agentCss, useAgentAction, type AgentSurfaceProps } from './agent-shared.js';

export type AgentRunStatus = 'running' | 'paused' | 'stopped' | 'complete' | 'error';
export type AgentRunControlsProps = AgentSurfaceProps & {
  runId: string;
  title: string;
  status: AgentRunStatus;
  detail?: string;
  /** Requests a transition; the app must update status when the backend confirms it. */
  onAction?: (runId: string, action: 'pause' | 'resume' | 'stop' | 'retry') => void | Promise<void>;
  canPause?: boolean;
};
export function AgentRunControls(props: AgentRunControlsProps) { return <Controls key={JSON.stringify([props.runId, props.status])} {...props} />; }
function Controls({ runId, title, status, detail, onAction, canPause = false, className, style, motion }: AgentRunControlsProps) {
  const action = useAgentAction();
  const commands: { action: 'pause' | 'resume' | 'stop' | 'retry'; label: string }[] = status === 'running'
    ? [...(canPause ? [{ action: 'pause' as const, label: 'Pause' }] : []), { action: 'stop', label: 'Stop' }]
    : status === 'paused' ? [{ action: 'resume', label: 'Resume' }, { action: 'stop', label: 'Stop' }]
    : status === 'error' ? [{ action: 'retry', label: 'Retry' }] : [];
  return <section className={['ui-agent', className].filter(Boolean).join(' ')}  data-motion={motion ? 'auto' : 'off'} style={style} aria-label={title}>
    <style href="ui-agent-surfaces" precedence="default">{agentCss}</style>
    <header><div className="ui-agent__eyebrow">Agent session</div><div className="ui-agent__row"><h3>{title}</h3><span role="status" className="ui-agent__badge" data-tone={status === 'complete' ? 'success' : status}>{status}</span></div>{detail && <p className="ui-agent__muted">{detail}</p>}</header>
    {!!commands.length && <footer><div className="ui-agent__actions" style={{marginTop:0}}>{commands.map(command => <button key={command.action} type="button" disabled={!onAction || action.locked} onClick={() => void action.run(() => onAction?.(runId, command.action))}>{command.label}</button>)}</div>
      {action.pending && <p role="status">Sending request…</p>}{action.submitted && <p role="status">Request sent. Waiting for the agent to confirm.</p>}{action.error && <p role="alert">{action.error}</p>}
    </footer>}
  </section>;
}
