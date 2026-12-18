"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork } from './appearance.js';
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
function Controls({ runId, title, status, detail, onAction, canPause = false, className, style, appearance, motion, accentColor, illustration }: AgentRunControlsProps) {
  const action = useAgentAction();
  const commands: { action: 'pause' | 'resume' | 'stop' | 'retry'; label: string }[] = status === 'running'
    ? [...(canPause ? [{ action: 'pause' as const, label: 'Pause' }] : []), { action: 'stop', label: 'Stop' }]
    : status === 'paused' ? [{ action: 'resume', label: 'Resume' }, { action: 'stop', label: 'Stop' }]
    : status === 'error' ? [{ action: 'retry', label: 'Retry' }] : [];
  return <section className={['oz-agent', className].filter(Boolean).join(' ')}  {...appearanceAttributes({ appearance, motion, accentColor, style })} aria-label={title}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-agent-surfaces" precedence="default">{agentCss}</style>
    <header><SurfaceArtwork kind="run" illustration={illustration} /><div className="oz-agent__eyebrow">Agent session</div><div className="oz-agent__row"><h3>{title}</h3><span role="status" className="oz-agent__badge" data-tone={status === 'complete' ? 'success' : status}>{status}</span></div>{detail && <p className="oz-agent__muted">{detail}</p>}</header>
    {!!commands.length && <footer><div className="oz-agent__actions" style={{marginTop:0}}>{commands.map(command => <button key={command.action} type="button" disabled={!onAction || action.locked} onClick={() => void action.run(() => onAction?.(runId, command.action))}>{command.label}</button>)}</div>
      {action.pending && <p role="status">Sending request…</p>}{action.submitted && <p role="status">Request sent. Waiting for the agent to confirm.</p>}{action.error && <p role="alert">{action.error}</p>}
    </footer>}
  </section>;
}
