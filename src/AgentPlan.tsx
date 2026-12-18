"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork } from './appearance.js';
import type { ReactNode } from 'react';
import { agentCss, useAgentAction, type AgentSurfaceProps } from './agent-shared.js';

export type AgentPlanStep = {
  id: string;
  title: string;
  detail?: ReactNode;
  status: 'planned' | 'running' | 'complete' | 'blocked' | 'skipped';
  /** Optional steps can be excluded before execution. The app owns this selection. */
  optional?: boolean;
  included?: boolean;
};
export type AgentPlanProps = AgentSurfaceProps & {
  /** Change this ID when the plan's scope or revision changes. */
  planId: string;
  title: string;
  summary?: ReactNode;
  steps: AgentPlanStep[];
  status: 'draft' | 'running' | 'complete';
  onStepToggle?: (id: string, included: boolean) => void;
  onStart?: (planId: string, includedStepIds: string[]) => void | Promise<void>;
};
export function AgentPlan(props: AgentPlanProps) { return <Plan key={props.planId} {...props} />; }
function Plan({ planId, title, summary, steps, status, onStepToggle, onStart, className, style, appearance, motion, accentColor, illustration }: AgentPlanProps) {
  const action = useAgentAction();
  const included = steps.filter(step => !step.optional || step.included !== false);
  return <section className={['oz-agent', className].filter(Boolean).join(' ')}  {...appearanceAttributes({ appearance, motion, accentColor, style })} aria-label={title}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-agent-surfaces" precedence="default">{agentCss}</style>
    <header><SurfaceArtwork kind="plan" illustration={illustration} /><div className="oz-agent__eyebrow">Agent plan</div><div className="oz-agent__row"><h3>{title}</h3><span className="oz-agent__badge">{status}</span></div>{summary && <p className="oz-agent__muted">{summary}</p>}</header>
    <ol>{steps.map((step, index) => <li key={step.id}><div className="oz-agent__step"><span className="oz-agent__number" aria-hidden="true">{index + 1}</span><div className="oz-agent__grow">
      <div className="oz-agent__row"><strong>{step.title}</strong><span className="oz-agent__badge">{step.status}</span></div>
      {step.detail != null && <details><summary>Step details</summary><div className="oz-agent__inset">{step.detail}</div></details>}
      {step.optional && <label className="oz-agent__muted"><input type="checkbox" checked={step.included !== false} disabled={status !== 'draft' || action.locked || !onStepToggle} onChange={event => onStepToggle?.(step.id, event.target.checked)} /> Include {step.title}</label>}
    </div></div></li>)}</ol>
    {!steps.length && <div className="oz-agent__content">No steps yet.</div>}
    {status === 'draft' && <footer><span className="oz-agent__muted">{included.length} steps selected</span><div className="oz-agent__actions"><button type="button" data-primary disabled={!onStart || !included.length || action.locked} onClick={() => void action.run(() => onStart?.(planId, included.map(step => step.id)))}>{action.pending ? 'Requesting…' : 'Start plan'}</button></div>{action.submitted && <p role="status">Start requested. Waiting for the agent.</p>}{action.error && <p role="alert">{action.error}</p>}</footer>}
  </section>;
}
