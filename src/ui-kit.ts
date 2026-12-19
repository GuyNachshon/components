// The library's shared visual identity. Every component scopes these rules to its own root class, so a
// component can be copied on its own and still look like the rest of the library.
// Tokens come from the host app (`--oz-*`) and fall back to private `--_oz-*` defaults, which switch in dark mode.
export function uiKit(root: string) {
  return `
${root}{--_oz-ink:rgba(0,0,0,.88);--_oz-muted:rgba(0,0,0,.61);--_oz-meta:rgba(0,0,0,.55);--_oz-faint:rgba(0,0,0,.45);--_oz-placeholder:rgba(0,0,0,.36);--_oz-subtle:rgba(0,0,0,.05);--_oz-field:rgba(0,0,0,.04);--_oz-hover:rgba(0,0,0,.06);--_oz-wash:rgba(0,0,0,.08);--_oz-wash7:rgba(0,0,0,.07);--_oz-border:rgba(0,0,0,.08);--_oz-primary:#000;--_oz-on-primary:#fcfcfc;box-sizing:border-box;width:100%;max-width:580px;border-radius:var(--oz-radius-lg,14px);background:var(--oz-surface,#fff);color:var(--oz-muted,var(--_oz-muted,rgba(0,0,0,.61)));box-shadow:var(--oz-shadow-card,0 0 0 .5px rgba(0,0,0,.06),0 1px 1px -1px rgba(0,0,0,.1),0 1px 2px 0 rgba(0,0,0,.05));font:13px/20px var(--oz-font,Inter,"InterVariable",ui-sans-serif,system-ui,-apple-system,sans-serif);overflow-wrap:anywhere;-webkit-font-smoothing:antialiased}
${root} *{box-sizing:border-box}
${root} h3{margin:0;font-size:14px;font-weight:500;line-height:20px;color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)))}
${root} p{margin:6px 0 0}
${root} strong{font-weight:500;color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)))}
${root} ul,${root} ol{list-style:none;margin:0;padding:0}
${root} button{height:28px;padding:0 12px;border:0;border-radius:8px;background:var(--oz-subtle,var(--_oz-subtle,rgba(0,0,0,.05)));color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)));font:inherit;font-weight:500;cursor:pointer;transition:background-color 160ms ease}
${root} button:hover:not(:disabled){background:var(--oz-wash,var(--_oz-wash,rgba(0,0,0,.08)))}
${root} button[data-primary]{background:var(--oz-primary,var(--_oz-primary,#000));color:var(--oz-on-primary,var(--_oz-on-primary,#fcfcfc))}
${root} button[data-primary]:hover:not(:disabled){opacity:.88}
${root} button:disabled{opacity:.4;cursor:default}
${root} :is(button,summary,a,input[type=checkbox]):focus-visible{outline:2px solid var(--oz-focus,rgba(0,96,226,.7));outline-offset:2px}
${root} :is(input:not([type=checkbox]),textarea){outline:none}
${root} kbd{font:12px/16px var(--oz-font,Inter,system-ui,sans-serif);padding:1px 6px;border-radius:6px;background:var(--oz-subtle,var(--_oz-subtle,rgba(0,0,0,.05)));color:var(--oz-muted,var(--_oz-meta,rgba(0,0,0,.55)))}
${root} summary{cursor:pointer;width:fit-content;margin-top:6px;font-size:12px;color:var(--oz-muted,var(--_oz-meta,rgba(0,0,0,.55)))}
${root} [role=alert]{font-size:12px;color:#b13d39;margin-top:8px}
${root} [role=status]{font-size:12px;color:var(--oz-muted,var(--_oz-meta,rgba(0,0,0,.55)))}
${root} input[type=checkbox]{accent-color:var(--oz-primary,var(--_oz-primary,#000))}
${root} label{display:block}
${root} textarea{display:block;width:100%;resize:vertical;min-height:72px;margin-top:6px;padding:10px 12px;border:0;border-radius:10px;background:var(--oz-subtle,var(--_oz-field,rgba(0,0,0,.04)));color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)));font:inherit;box-shadow:0 0 0 .5px var(--oz-border,var(--_oz-border,rgba(0,0,0,.08)))}
${root} a{color:inherit;text-underline-offset:3px}
${root} [data-tone=success]{color:#2f7a52}
${root} [data-tone=error]{color:#b13d39}
${root} [data-tone=running]{color:#2f6fd6}
${root}[data-motion=off] *{transition:none!important;animation:none!important}
@media (prefers-reduced-motion:reduce){${root} *{transition:none!important;animation:none!important}}
:where(.dark,[data-theme="dark"]) ${root}{--_oz-ink:rgba(255,255,255,.9);--_oz-muted:rgba(255,255,255,.62);--_oz-meta:rgba(255,255,255,.55);--_oz-faint:rgba(255,255,255,.45);--_oz-placeholder:rgba(255,255,255,.3);--_oz-subtle:rgba(255,255,255,.06);--_oz-field:rgba(255,255,255,.04);--_oz-hover:rgba(255,255,255,.08);--_oz-wash:rgba(255,255,255,.1);--_oz-wash7:rgba(255,255,255,.1);--_oz-border:rgba(255,255,255,.08);--_oz-primary:rgba(255,255,255,.9);--_oz-on-primary:#161618;background:var(--oz-surface,#1c1c1e);box-shadow:0 0 0 .5px rgba(255,255,255,.1)}
`;
}
