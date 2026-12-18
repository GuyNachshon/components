"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork } from './appearance.js';
import type { ReactNode } from 'react';
import { agentCss, type AgentSurfaceProps } from './agent-shared.js';

export type AgentResultCheck = { id: string; label: string; status: 'passed' | 'failed' | 'unverified'; evidence?: ReactNode };
export type AgentResultProps = AgentSurfaceProps & {
  title: string;
  summary: ReactNode;
  outcome: 'complete' | 'partial' | 'failed';
  checks: AgentResultCheck[];
  /** Unresolved questions, incomplete work, and limitations supplied by the app. */
  limitations?: string[];
  artifacts?: ReactNode;
  actions?: ReactNode;
};
export function AgentResult({ title, summary, outcome, checks, limitations = [], artifacts, actions, className, style, appearance, motion, accentColor, illustration }: AgentResultProps) {
  return <section className={['oz-agent', className].filter(Boolean).join(' ')}  {...appearanceAttributes({ appearance, motion, accentColor, style })} aria-label={title}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-agent-surfaces" precedence="default">{agentCss}</style>
    <header><SurfaceArtwork kind="result" illustration={illustration} /><div className="oz-agent__eyebrow">Agent result</div><div className="oz-agent__row"><h3>{title}</h3><span className="oz-agent__badge">{outcome}</span></div><div style={{marginTop:8}}>{summary}</div></header>
    <ul>{checks.map(check => <li key={check.id}><div className="oz-agent__row"><strong>{check.label}</strong><span className="oz-agent__badge" data-tone={check.status === 'passed' ? 'success' : check.status === 'failed' ? 'error' : undefined}>{check.status}</span></div>{check.evidence != null && <details><summary>View evidence</summary><div className="oz-agent__inset">{check.evidence}</div></details>}</li>)}</ul>
    {!checks.length && <div className="oz-agent__content"><span className="oz-agent__muted">No verification checks supplied.</span></div>}
    {!!limitations.length && <div className="oz-agent__content"><div className="oz-agent__inset oz-agent__notice"><strong>Limitations</strong><ul>{limitations.map((limitation, index) => <li key={index} style={{padding:'6px 0',border:0}}>{limitation}</li>)}</ul></div></div>}
    {artifacts != null && <div className="oz-agent__content">{artifacts}</div>}
    {actions != null && <footer><div className="oz-agent__actions" style={{marginTop:0}}>{actions}</div></footer>}
  </section>;
}
