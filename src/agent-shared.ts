"use client";
import { useRef, useState, type CSSProperties } from 'react';
import { uiKit } from './ui-kit.js';

export type AgentSurfaceProps = { motion?: boolean; className?: string; style?: CSSProperties };
export type AgentAction = () => void | Promise<void>;

/** One request per mounted decision; rejection keeps it retryable. Key the owner by decision identity. */
export function useAgentAction() {
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  async function run(action?: AgentAction) {
    if (!action || lock.current) return;
    lock.current = true;
    setPending(true);
    setError('');
    try { await action(); setSubmitted(true); }
    catch (cause) {
      lock.current = false;
      setError(cause instanceof Error ? cause.message : 'The request failed. Try again.');
    } finally { setPending(false); }
  }
  return { pending, submitted, error, run, locked: pending || submitted };
}

export const agentCss = uiKit('.ui-agent') + `
.ui-agent header{padding:16px 18px 12px}
.ui-agent__eyebrow{font-size:12px;line-height:16px;color:var(--oz-muted,var(--_oz-meta,rgba(0,0,0,.55)));margin-bottom:4px}
.ui-agent__muted{color:var(--oz-muted,var(--_oz-meta,rgba(0,0,0,.55)));font-size:12px}
.ui-agent__row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.ui-agent__badge{flex:none;display:inline-block;padding:2px 8px;border-radius:6px;background:var(--oz-subtle,var(--_oz-hover,rgba(0,0,0,.06)));font-size:12px;line-height:16px;color:var(--oz-muted,var(--_oz-muted,rgba(0,0,0,.61)));text-transform:capitalize}
.ui-agent__badge[data-tone=success]{background:rgba(47,138,91,.12)}
.ui-agent__badge[data-tone=error]{background:rgba(194,65,61,.12)}
.ui-agent__badge[data-tone=running]{background:rgba(47,111,214,.12)}
.ui-agent li{padding:12px 18px;border-top:.5px solid var(--oz-border,var(--_oz-border,rgba(0,0,0,.08)))}
.ui-agent__number{display:grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;background:var(--oz-subtle,var(--_oz-subtle,rgba(0,0,0,.05)));font-size:12px;color:var(--oz-muted,var(--_oz-muted,rgba(0,0,0,.61)))}
.ui-agent__step{display:flex;align-items:flex-start;gap:12px}
.ui-agent__grow{flex:1;min-width:0}
.ui-agent__inset{margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--oz-subtle,var(--_oz-field,rgba(0,0,0,.04)));color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)))}
.ui-agent footer{padding:12px 18px;border-top:.5px solid var(--oz-border,var(--_oz-border,rgba(0,0,0,.08)))}
.ui-agent__actions{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:10px}
.ui-agent dl{display:grid;grid-template-columns:minmax(80px,1fr) minmax(0,3fr);gap:8px 12px;margin:0;padding:12px 18px;border-top:.5px solid var(--oz-border,var(--_oz-border,rgba(0,0,0,.08)))}
.ui-agent dt{color:var(--oz-muted,var(--_oz-meta,rgba(0,0,0,.55)));font-size:12px}
.ui-agent dd{margin:0;color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)))}
.ui-agent__content{padding:0 18px 16px}
.ui-agent__notice{border-inline-start:3px solid #c9a24a;border-radius:0 10px 10px 0;padding-inline-start:12px}
`;
