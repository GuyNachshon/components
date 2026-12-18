"use client";
import type { ComponentAppearance } from './appearance.js';
import { useRef, useState, type CSSProperties } from 'react';

export type AgentSurfaceProps = ComponentAppearance & { className?: string; style?: CSSProperties };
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

export const agentCss = `
.oz-agent{box-sizing:border-box;width:100%;max-width:580px;border-radius:var(--oz-radius-lg,12px);background:var(--oz-surface,#fff);color:var(--oz-ink,#222);box-shadow:var(--oz-shadow-card,0 0 0 .5px #0000001c,0 2px 5px #00000006);font:13px/1.55 var(--oz-font,Inter,system-ui,sans-serif);overflow-wrap:anywhere}
.oz-agent *{box-sizing:border-box}.oz-agent header{padding:16px}.oz-agent h3{font-size:14px;font-weight:500;line-height:1.5;margin:0}.oz-agent p{margin:6px 0 0}.oz-agent__eyebrow{display:flex;align-items:center;gap:7px;margin-bottom:7px;font-size:11px;letter-spacing:.04em;color:var(--oz-muted,#737373)}.oz-agent__eyebrow:before{content:'';width:6px;height:6px;flex:none;border-radius:50%;background:currentColor;opacity:.6}.oz-agent__muted{color:var(--oz-muted,#737373);font-size:12px}.oz-agent__badge{display:inline-block;padding:2px 7px;border-radius:5px;background:var(--oz-subtle,#f4f4f4);font-size:11px;font-weight:400;color:var(--oz-muted,#737373);text-transform:capitalize}.oz-agent__row{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.oz-agent__row>.oz-agent__badge{margin-inline-start:auto}.oz-agent ul,.oz-agent ol{list-style:none;margin:0;padding:0}.oz-agent li{padding:12px 16px;border-top:.5px solid var(--oz-border,#e9e9e9)}.oz-agent__number{display:grid;place-items:center;flex:none;width:23px;height:23px;border-radius:6px;background:var(--oz-subtle,#f4f4f4);font:11px/1 var(--oz-font,system-ui);color:var(--oz-muted,#737373)}.oz-agent__step{display:flex;align-items:flex-start;gap:11px}.oz-agent__grow{flex:1;min-width:0}.oz-agent strong{font-weight:500}.oz-agent details{margin-top:7px}.oz-agent summary{cursor:pointer;font-size:12px;color:var(--oz-muted,#737373);width:fit-content}.oz-agent__inset{margin-top:8px;padding:10px 12px;border-radius:7px;background:var(--oz-subtle,#f7f7f7)}.oz-agent footer{padding:12px 16px;border-top:.5px solid var(--oz-border,#e9e9e9)}.oz-agent__actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px}.oz-agent button{border:1px solid var(--oz-border,#dedede);border-radius:6px;background:var(--oz-surface,#fff);color:inherit;padding:5px 10px;font:inherit;cursor:pointer}.oz-agent button[data-primary]{background:var(--oz-ink,#222);border-color:transparent;color:var(--oz-surface,#fff)}.oz-agent button:disabled{opacity:.45;cursor:default}.oz-agent :is(button,input,textarea,summary,a):focus-visible{outline:2px solid var(--oz-focus,#3676c9);outline-offset:3px}.oz-agent input[type=checkbox]{accent-color:var(--oz-ink,#222)}.oz-agent label{display:block}.oz-agent textarea{display:block;width:100%;resize:vertical;min-height:70px;margin-top:6px;padding:9px 10px;border:1px solid var(--oz-border,#ddd);border-radius:7px;background:var(--oz-surface,#fff);color:inherit;font:inherit}.oz-agent [role=alert]{font-size:12px;color:#b24141;margin-top:8px}.oz-agent [role=status]{font-size:12px;color:var(--oz-muted,#737373)}.oz-agent dl{display:grid;grid-template-columns:minmax(80px,1fr) minmax(0,3fr);gap:8px 12px;margin:0;padding:12px 16px;border-top:.5px solid var(--oz-border,#e9e9e9)}.oz-agent dt{color:var(--oz-muted,#737373);font-size:12px}.oz-agent dd{margin:0}.oz-agent__content{padding:0 16px 16px}.oz-agent__notice{border-inline-start:2px solid #b18a43;padding-inline-start:10px}.oz-agent a{color:inherit;text-underline-offset:3px}.oz-agent [data-tone=success]{color:#37785b}.oz-agent [data-tone=error]{color:#ad4343}.oz-agent [data-tone=running]{color:#386ba8}
`;
