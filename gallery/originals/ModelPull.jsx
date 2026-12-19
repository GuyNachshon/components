// Original reference demo, including sample data. Not a library export.
import './ModelPull.css';
import * as original_e from 'react'; const e = () => original_e;import * as original_t from 'react/jsx-runtime'; const t = () => original_t;/* empty css             */var n=e(),r=t(),i=`cubic-bezier(0.32, 0.72, 0.24, 1)`,a=[{id:`pulling`,label:`Pull`},{id:`verifying`,label:`Verify`},{id:`loading`,label:`Load`},{id:`ready`,label:`Ready`}],o=(e,t=0)=>typeof e==`number`&&Number.isFinite(e)?e:t,s=e=>{let t=Math.max(0,o(e)),n=e=>e>=100?Math.round(e).toLocaleString(`en-US`):e.toFixed(1);return t>=0xe8d4a51000?`${n(t/0xe8d4a51000)} TB`:t>=1e9?`${n(t/1e9)} GB`:t>=1e6?`${Math.round(t/1e6)} MB`:t>=1e3?`${(t/1e3).toFixed(1)} KB`:`${Math.round(t)} B`},c=(e,t)=>{let n=s(e),r=s(t);return n.split(` `)[1]===r.split(` `)[1]?`${n.split(` `)[0]} / ${r}`:`${n} / ${r}`},l=e=>{let t=Math.max(0,Math.round(o(e)));return t>=3600?`${Math.floor(t/3600)}h ${Math.floor(t%3600/60)}m`:`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},u=e=>{if(!e)return``;let[t,n]=e.includes(`:`)?e.split(`:`):[``,e];return`${t?t+`:`:``}${n.slice(0,8)}`};function d({model:e,layers:t,phase:n,speed:i,eta:d,loaded:y,error:b,onRun:x,onRetry:S,title:C=`Model pull`,className:w}){let T=t.filter((e,n)=>t.findIndex(t=>t.id===e.id)===n),E=e=>{if(e.status)return e.status;let t=Math.max(0,o(e.size)),r=Math.min(t,Math.max(0,o(e.done)));return n===`failed`&&r<t?`failed`:n===`pulling`?r<=0?`queued`:r>=t?`done`:`pulling`:`done`},D=T.reduce((e,t)=>e+Math.max(0,o(t.size)),0),O=T.reduce((e,t)=>e+Math.min(Math.max(0,o(t.size)),Math.max(0,o(t.done))),0),k=D?O/D:0,A=Math.min(1,Math.max(0,o(y))),j=n===`failed`?-1:a.findIndex(e=>e.id===n),M=T.filter(e=>E(e)===`verifying`).length,N=T.filter(e=>E(e)===`done`).length,P=n===`pulling`?`Pulling ${Math.floor(k*100)}%`:n===`verifying`?`Verifying`:n===`loading`?`Loading ${Math.floor(A*100)}%`:n===`ready`?`Ready`:`Failed`;return(0,r.jsxs)(`section`,{className:[`ui-mplc`,w].filter(Boolean).join(` `),"aria-label":C,"data-phase":n,children:[(0,r.jsx)(`style`,{href:`ui-model-pull-clean`,precedence:`default`,children:v}),(0,r.jsxs)(`div`,{className:`ui-mplc__head`,children:[(0,r.jsx)(`span`,{className:`ui-mplc__logo`,"aria-hidden":`true`,children:e.icon??(0,r.jsx)(p,{})}),(0,r.jsxs)(`span`,{className:`ui-mplc__who`,children:[(0,r.jsx)(`span`,{className:`ui-mplc__name`,dir:`auto`,children:e.name||`Model`}),(0,r.jsx)(`span`,{className:`ui-mplc__role`,dir:`auto`,children:[e.detail,D?s(D):null].filter(Boolean).join(` · `)})]}),(0,r.jsxs)(`span`,{className:`ui-mplc__state`,"data-phase":n,role:`status`,"aria-live":`polite`,children:[n===`ready`?(0,r.jsx)(m,{}):n===`failed`?(0,r.jsx)(h,{}):(0,r.jsx)(g,{}),(0,r.jsx)(`span`,{children:P})]})]}),T.length?(0,r.jsx)(`ul`,{className:`ui-mplc__layers`,children:T.map((e,t)=>{let n=E(e),i=Math.max(0,o(e.size)),a=n===`done`||n===`verifying`?i:Math.min(i,Math.max(0,o(e.done))),l=i?a/i*100:n===`done`?100:0;return(0,r.jsxs)(`li`,{className:`ui-mplc__layer`,"data-kind":e.kind??`config`,"data-status":n,style:{"--i":t},children:[(0,r.jsx)(`span`,{className:`ui-mplc__kind`,"aria-hidden":`true`,children:(0,r.jsx)(f,{kind:e.kind})}),(0,r.jsxs)(`span`,{className:`ui-mplc__label`,children:[(0,r.jsx)(`span`,{className:`ui-mplc__lname`,dir:`auto`,title:e.label,children:e.label||`Layer`}),e.part?(0,r.jsx)(`span`,{className:`ui-mplc__part`,dir:`auto`,children:e.part}):null,e.digest?(0,r.jsx)(`span`,{className:`ui-mplc__digest`,title:e.digest,children:u(e.digest)}):null]}),(0,r.jsx)(`span`,{className:`ui-mplc__track`,"aria-hidden":`true`,children:(0,r.jsx)(`span`,{className:`ui-mplc__bar`,style:{"--w":`${l}%`}})}),(0,r.jsx)(`span`,{className:`ui-mplc__size`,dir:`ltr`,children:n===`pulling`||n===`failed`?c(a,i):s(i)}),(0,r.jsx)(`span`,{className:`ui-mplc__mark`,"aria-hidden":`true`,children:n===`done`?(0,r.jsx)(m,{}):n===`verifying`?(0,r.jsx)(g,{}):n===`failed`?(0,r.jsx)(h,{}):null}),(0,r.jsx)(`span`,{className:`ui-mplc__sr`,children:`, ${n===`queued`?`waiting`:n===`pulling`?`${Math.floor(l)}% of ${s(i)}`:n===`verifying`?`checking its digest`:n===`failed`?`failed`:`done`}`})]},e.id)})}):(0,r.jsx)(`p`,{className:`ui-mplc__empty`,children:`Nothing to pull`}),(0,r.jsxs)(`div`,{className:`ui-mplc__foot`,children:[(0,r.jsx)(`ol`,{className:`ui-mplc__steps`,"aria-label":`Steps`,children:a.map((e,t)=>{let i=n===`failed`?t===0?`failed`:`todo`:t<j?`done`:t===j?e.id===`ready`?`done`:`now`:`todo`;return(0,r.jsxs)(`li`,{className:`ui-mplc__step`,"data-state":i,"aria-current":t===j?`step`:void 0,children:[i===`done`?(0,r.jsx)(m,{}):i===`now`?(0,r.jsx)(g,{}):i===`failed`?(0,r.jsx)(h,{}):null,e.label]},e.id)})}),(0,r.jsx)(`span`,{className:`ui-mplc__info`,dir:`auto`,children:n===`pulling`?(0,r.jsxs)(r.Fragment,{children:[o(i)>0?(0,r.jsxs)(`span`,{children:[s(o(i)),`/s`]}):null,o(d,-1)>=0?(0,r.jsxs)(`span`,{className:`ui-mplc__muted`,children:[l(o(d)),` left`]}):null]}):n===`verifying`?(0,r.jsxs)(`span`,{className:`ui-mplc__muted`,children:[`Checked `,N,` of `,T.length,M?`…`:``]}):n===`loading`?(0,r.jsxs)(`span`,{className:`ui-mplc__load`,children:[(0,r.jsx)(`span`,{className:`ui-mplc__muted`,children:`Into memory`}),(0,r.jsx)(`span`,{className:`ui-mplc__mem`,"aria-hidden":`true`,children:(0,r.jsx)(`i`,{style:{width:`${A*100}%`}})})]}):n===`ready`?x?(0,r.jsxs)(`button`,{type:`button`,className:`ui-mplc__btn`,"data-primary":``,onClick:x,children:[(0,r.jsx)(_,{}),`Run`]}):(0,r.jsx)(`span`,{className:`ui-mplc__muted`,children:`Ready to run`}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`span`,{className:`ui-mplc__err`,title:b,children:b||`Download stopped`}),S?(0,r.jsx)(`button`,{type:`button`,className:`ui-mplc__btn`,onClick:S,children:`Retry`}):null]})})]})]})}function f({kind:e}){let t={viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:1.25,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0};return e===`weights`?(0,r.jsxs)(`svg`,{...t,children:[(0,r.jsx)(`path`,{d:`M8 2.2 14 5.2 8 8.2 2 5.2 8 2.2Z`}),(0,r.jsx)(`path`,{d:`m2 8 6 3 6-3M2 10.8l6 3 6-3`})]}):e===`tokenizer`?(0,r.jsx)(`svg`,{...t,children:(0,r.jsx)(`path`,{d:`M3 4h10M8 4v8.5M5.5 12.5h5`})}):e===`template`?(0,r.jsx)(`svg`,{...t,children:(0,r.jsx)(`path`,{d:`M5.5 3C4 3 4 4 4 5v1.2C4 7.2 3.4 8 2.5 8c.9 0 1.5.8 1.5 1.8V11c0 1 0 2 1.5 2M10.5 3C12 3 12 4 12 5v1.2c0 1 .6 1.8 1.5 1.8-.9 0-1.5.8-1.5 1.8V11c0 1 0 2-1.5 2`})}):e===`license`?(0,r.jsxs)(`svg`,{...t,children:[(0,r.jsx)(`path`,{d:`M4 2.5h5.5L12 5v8.5H4z`}),(0,r.jsx)(`path`,{d:`M9.5 2.5V5H12M6 8h4M6 10.5h4`})]}):(0,r.jsxs)(`svg`,{...t,children:[(0,r.jsx)(`circle`,{cx:`8`,cy:`8`,r:`2`}),(0,r.jsx)(`path`,{d:`M8 1.8v1.8M8 12.4v1.8M1.8 8h1.8M12.4 8h1.8M3.6 3.6l1.3 1.3M11.1 11.1l1.3 1.3M3.6 12.4l1.3-1.3M11.1 4.9l1.3-1.3`})]})}function p(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M8 1.8 13.5 4.9v6.2L8 14.2 2.5 11.1V4.9L8 1.8Z`}),(0,r.jsx)(`path`,{d:`M2.7 5 8 8l5.3-3M8 8v6`})]})}function m(){return(0,r.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`m3.8 8.4 2.7 2.6 5.7-6`})})}function h(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M8 4v5`}),(0,r.jsx)(`circle`,{cx:`8`,cy:`11.8`,r:`0.4`,fill:`currentColor`})]})}function g(){return(0,r.jsxs)(`svg`,{className:`ui-mplc__spin`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.5`,stroke:`currentColor`,strokeOpacity:`0.2`,strokeWidth:`1.6`}),(0,r.jsx)(`path`,{d:`M8 2.5a5.5 5.5 0 0 1 5.5 5.5`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})]})}function _(){return(0,r.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M5 3.6c0-.6.6-.9 1.1-.6l6.2 4.1c.4.3.4.9 0 1.2l-6.2 4.1c-.5.3-1.1 0-1.1-.6z`})})}var v=`
.ui-mplc {
  --ui-mplc-card: var(--oz-surface, #ffffff);
  --ui-mplc-strong: var(--oz-ink, #000000);
  --ui-mplc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-mplc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-mplc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-mplc-faint: rgba(0, 0, 0, 0.27);
  --ui-mplc-track: rgba(0, 0, 0, 0.035);
  --ui-mplc-well: rgba(0, 0, 0, 0.04);
  --ui-mplc-blue: var(--oz-blue, #0190fe);
  --ui-mplc-green: var(--oz-green, #5fc88a);
  --ui-mplc-green-ink: #1e8a4f;
  --ui-mplc-red: var(--oz-red, #f04438);
  --ui-mplc-red-ink: #c4320a;
  --ui-mplc-btn: #000000;
  --ui-mplc-btn-ink: #ffffff;
  --ui-mplc-focus: rgba(0, 96, 226, 0.7);
  --ui-mplc-shadow: 0 0 0 0.5px var(--oz-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-mplc-ease: ${i};
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  padding: 16px;
  border-radius: calc(var(--oz-radius-lg, 10px) + 4px);
  background: var(--oz-surface, var(--ui-mplc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-mplc-shadow));
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-mplc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  font-variant-numeric: tabular-nums;
  container: ui-mplc / inline-size;
}
.ui-mplc *, .ui-mplc *::before, .ui-mplc *::after { box-sizing: border-box; }
.ui-mplc svg { display: block; flex: none; }
.ui-mplc p, .ui-mplc ul, .ui-mplc ol { margin: 0; padding: 0; list-style: none; }
.ui-mplc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ui-mplc__muted { color: var(--ui-mplc-muted); }
.ui-mplc__spin { animation: ui-mplc-spin 900ms linear infinite; }

/* ----- The model and where the pull stands ----- */
.ui-mplc__head { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-mplc__logo { display: grid; flex: none; place-items: center; width: 30px; height: 30px; border-radius: 8px; background: var(--ui-mplc-card); box-shadow: var(--ui-mplc-shadow); color: var(--ui-mplc-muted); }
.ui-mplc__logo > svg { width: 16px; height: 16px; }
.ui-mplc__who { display: grid; flex: 1; min-width: 0; }
.ui-mplc__name { min-width: 0; overflow: hidden; color: var(--ui-mplc-strong); font-weight: 500; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mplc__role { min-width: 0; overflow: hidden; color: var(--ui-mplc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mplc__state { display: inline-flex; flex: none; align-items: center; gap: 6px; height: 24px; padding: 0 9px 0 8px; border-radius: 7px; background: var(--ui-mplc-well); color: var(--ui-mplc-ink); font-size: 12px; font-weight: 500; white-space: nowrap; transition: background-color 300ms ease, color 300ms ease; }
.ui-mplc__state > svg { width: 12px; height: 12px; color: var(--ui-mplc-blue); }
.ui-mplc__state:is([data-phase="ready"], [data-phase="failed"]) > svg { color: currentColor; }
.ui-mplc__state[data-phase="ready"] { background: color-mix(in srgb, var(--ui-mplc-green) 16%, transparent); color: var(--ui-mplc-green-ink); animation: ui-mplc-pop 420ms var(--ui-mplc-ease); }
.ui-mplc__state[data-phase="failed"] { background: color-mix(in srgb, var(--ui-mplc-red) 12%, transparent); color: var(--ui-mplc-red-ink); }

/* ----- The layers: what it is · bar · how much ----- */
.ui-mplc__layers { display: grid; margin: 4px 0 !important; }
.ui-mplc__layer { display: grid; grid-template-columns: 16px minmax(0, 1.15fr) minmax(80px, 1fr) minmax(92px, auto) 14px; align-items: center; column-gap: 10px; height: 32px; animation: ui-mplc-in 420ms var(--ui-mplc-ease) calc(var(--i, 0) * 50ms) both; }
.ui-mplc [data-kind] { --k: var(--ui-mplc-green); }
.ui-mplc [data-kind="weights"] { --k: var(--ui-mplc-blue); }
.ui-mplc [data-status="failed"] { --k: var(--ui-mplc-red); }
.ui-mplc__kind { display: grid; place-items: center; color: var(--ui-mplc-muted); }
.ui-mplc__kind > svg { width: 15px; height: 15px; }
.ui-mplc__label { display: flex; align-items: center; gap: 7px; min-width: 0; }
.ui-mplc__part { flex: none; height: 18px; padding: 0 6px; border-radius: 5px; background: var(--ui-mplc-well); color: var(--ui-mplc-text); font-size: 11.5px; line-height: 18px; white-space: nowrap; }
.ui-mplc__lname { flex: 0 1 auto; min-width: 0; overflow: hidden; color: var(--ui-mplc-ink); white-space: nowrap; text-overflow: ellipsis; }
.ui-mplc__digest { display: none; flex: 0 100 auto; min-width: 0; overflow: hidden; color: var(--ui-mplc-faint); font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11px; white-space: nowrap; text-overflow: clip; }
.ui-mplc__layer[data-status="queued"] .ui-mplc__lname { color: var(--ui-mplc-muted); }

/* The bar, as in Model Fit: full fill in its color; while it pulls a sheen runs along it */
.ui-mplc__track { position: relative; height: 6px; overflow: hidden; border-radius: 3px; background: var(--ui-mplc-track); }
.ui-mplc__bar { position: absolute; inset: 0 auto 0 0; width: var(--w); overflow: hidden; border-radius: 3px; background: var(--k); transition: width 260ms linear, background-color 300ms ease; }
.ui-mplc__layer[data-status="pulling"] .ui-mplc__bar::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent) -60px 0 / 60px 100% no-repeat; animation: ui-mplc-sweep 1500ms linear infinite; }
/* Verifying: a light passes over the bar while its digest is checked */
.ui-mplc__layer[data-status="verifying"] .ui-mplc__bar::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent) -80px 0 / 80px 100% no-repeat; animation: ui-mplc-sweep 700ms linear infinite; }
.ui-mplc__size { color: var(--ui-mplc-muted); font-size: 12px; text-align: right; white-space: nowrap; }
.ui-mplc__layer[data-status="pulling"] .ui-mplc__size { color: var(--ui-mplc-ink); }
.ui-mplc__mark { display: grid; place-items: center; width: 14px; height: 14px; }
.ui-mplc__mark > svg { width: 13px; height: 13px; }
.ui-mplc__layer[data-status="done"] .ui-mplc__mark { color: var(--ui-mplc-green-ink); animation: ui-mplc-pop 320ms var(--ui-mplc-ease); }
.ui-mplc__layer[data-status="verifying"] .ui-mplc__mark { color: var(--ui-mplc-muted); }
.ui-mplc__layer[data-status="failed"] .ui-mplc__mark { color: var(--ui-mplc-red-ink); }
.ui-mplc__empty { display: flex; align-items: center; justify-content: center; height: 64px; color: var(--ui-mplc-muted); }

/* ----- The four steps, and the speed – or Run ----- */
.ui-mplc__foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; min-height: 42px; padding: 6px 6px 6px 12px; border-radius: 8px; background: var(--ui-mplc-well); }
.ui-mplc__steps { display: flex; flex: none; align-items: center; gap: 14px; }
.ui-mplc__step { display: flex; align-items: center; gap: 5px; color: var(--ui-mplc-faint); font-size: 12.5px; white-space: nowrap; transition: color 300ms ease; }
.ui-mplc__step > svg { width: 12px; height: 12px; }
.ui-mplc__step[data-state="done"] { color: var(--ui-mplc-muted); }
.ui-mplc__step[data-state="done"] > svg { color: var(--ui-mplc-green-ink); animation: ui-mplc-pop 320ms var(--ui-mplc-ease); }
.ui-mplc__step[data-state="now"] { color: var(--ui-mplc-ink); font-weight: 500; }
.ui-mplc__step[data-state="now"] > svg { color: var(--ui-mplc-blue); }
.ui-mplc__step[data-state="failed"] { color: var(--ui-mplc-red-ink); }
.ui-mplc__info { display: flex; flex: 0 1 auto; align-items: center; justify-content: flex-end; gap: 10px; min-width: 0; padding-right: 6px; color: var(--ui-mplc-ink); white-space: nowrap; }
.ui-mplc__info:has(.ui-mplc__btn) { padding-right: 0; }
.ui-mplc__load { display: flex; align-items: center; gap: 8px; }
.ui-mplc__mem { position: relative; width: 72px; height: 6px; overflow: hidden; border-radius: 3px; background: color-mix(in srgb, var(--ui-mplc-strong) 8%, transparent); }
.ui-mplc__mem > i { position: absolute; inset: 0 auto 0 0; border-radius: 3px; background: var(--ui-mplc-blue); transition: width 260ms linear; }
.ui-mplc__err { min-width: 0; overflow: hidden; color: var(--ui-mplc-red-ink); text-overflow: ellipsis; }
.ui-mplc__btn { display: inline-flex; flex: none; align-items: center; gap: 5px; height: 30px; margin: 0; padding: 0 12px; border: 0; border-radius: 7px; background: var(--ui-mplc-card); box-shadow: var(--ui-mplc-shadow); color: var(--ui-mplc-ink); font: inherit; font-weight: 500; cursor: pointer; animation: ui-mplc-pop 360ms var(--ui-mplc-ease); }
.ui-mplc__btn[data-primary] { background: var(--ui-mplc-btn); color: var(--ui-mplc-btn-ink); box-shadow: none; }
.ui-mplc__btn[data-primary]:hover { background: color-mix(in srgb, var(--ui-mplc-btn) 82%, var(--ui-mplc-card)); }
.ui-mplc__btn > svg { width: 11px; height: 11px; }
.ui-mplc__btn:focus-visible { outline: 2px solid var(--ui-mplc-focus); outline-offset: 2px; }

/* Wide: the digest shows next to the name */
@container ui-mplc (min-width: 600px) { .ui-mplc__digest { display: block; } }

/* Narrow: the bar moves under the layer's name, the digest and step names go */
@container ui-mplc (max-width: 460px) {
  .ui-mplc__layer { grid-template-columns: 16px minmax(0, 1fr) auto 14px; grid-template-rows: 22px 10px; height: 44px; row-gap: 2px; align-content: center; }
  .ui-mplc__track { grid-column: 2 / -1; grid-row: 2; height: 6px; }
  .ui-mplc__digest { display: none; }
}
@container ui-mplc (max-width: 380px) {
  .ui-mplc__step:not([aria-current], [data-state="failed"]) { display: none; }
}

/* Right to left: the bars fill from the right */
.ui-mplc__bar:dir(rtl) { inset: 0 0 0 auto; }
.ui-mplc__mem > i:dir(rtl) { inset: 0 0 0 auto; }

@keyframes ui-mplc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-mplc-sweep { to { background-position: calc(100% + 80px) 0; } }
@keyframes ui-mplc-glow { from { opacity: 0.45; } to { opacity: 1; } }
@keyframes ui-mplc-spin { to { transform: rotate(360deg); } }
@keyframes ui-mplc-pop { from { opacity: 0; transform: scale(0.88); } }

@media (prefers-reduced-motion: reduce) {
  .ui-mplc__layer, .ui-mplc__state, .ui-mplc__btn, .ui-mplc__mark, .ui-mplc__bar::before, .ui-mplc__bar::after { animation: none !important; }
  .ui-mplc__spin { animation-duration: 2.4s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mplc {
  --ui-mplc-card: var(--oz-surface, #1c1c1e);
  --ui-mplc-strong: var(--oz-ink, #ffffff);
  --ui-mplc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-mplc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-mplc-muted: var(--oz-muted, rgba(255, 255, 255, 0.46));
  --ui-mplc-faint: rgba(255, 255, 255, 0.28);
  --ui-mplc-track: rgba(255, 255, 255, 0.05);
  --ui-mplc-well: rgba(255, 255, 255, 0.06);
  --ui-mplc-green: var(--oz-green, #7dcf9f);
  --ui-mplc-green-ink: #7dcf9f;
  --ui-mplc-red: var(--oz-red, #ff6b5f);
  --ui-mplc-red-ink: #ff7a6e;
  --ui-mplc-btn: #ffffff;
  --ui-mplc-btn-ink: #000000;
  --ui-mplc-focus: rgba(77, 141, 255, 0.8);
  --ui-mplc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4);
}
`,y=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`#6950EF`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M23.919 14.545 20.817 9.17l1.47-2.544a.56.56 0 0 0 0-.566l-1.633-2.83a.57.57 0 0 0-.49-.283h-6.207L12.487.402a.57.57 0 0 0-.49-.284H8.732a.56.56 0 0 0-.49.284L5.139 5.775h-2.94a.56.56 0 0 0-.49.284L.077 8.887a.56.56 0 0 0 0 .567L3.18 14.83l-1.47 2.545a.56.56 0 0 0 0 .566l1.634 2.83a.57.57 0 0 0 .49.283h6.205l1.47 2.545a.57.57 0 0 0 .49.284h3.266a.57.57 0 0 0 .49-.284l3.104-5.375h2.94a.57.57 0 0 0 .49-.283l1.634-2.828a.55.55 0 0 0-.004-.568M8.733.686l1.634 2.828-1.634 2.828H21.8L20.164 9.17H7.425L5.63 6.06Zm1.306 19.801-6.205-.002 1.634-2.83h3.265L2.201 6.344h3.267q3.182 5.517 6.367 11.032zm10.124-5.66L18.53 12l-6.532 11.315-1.634-2.83c2.129-3.673 4.25-7.351 6.373-11.028h3.592l3.102 5.374z`})}),b=[{id:`w1`,label:`Weights`,part:`1 of 3`,kind:`weights`,digest:`sha256:60e05f2100071979a4e3c1c3e1b7f4b9c0d2e8a1`,size:16e8},{id:`w2`,label:`Weights`,part:`2 of 3`,kind:`weights`,digest:`sha256:a4b8c1d93e7f20b5c6d7e8f90a1b2c3d4e5f6a7b`,size:16e8},{id:`w3`,label:`Weights`,part:`3 of 3`,kind:`weights`,digest:`sha256:d1f9e2c37a8b4c5d6e7f8091a2b3c4d5e6f7a8b9`,size:148e7},{id:`tok`,label:`Tokenizer`,kind:`tokenizer`,digest:`sha256:832dd9e00a68dd83b3c3fb9f5588dad7dcf337a0`,size:703e4},{id:`tpl`,label:`Template`,kind:`template`,digest:`sha256:66b9ea09bd5b7099cbb4fc820f31b575c0366fa4`,size:1600},{id:`lic`,label:`License`,kind:`license`,digest:`sha256:eb4402837c7829a690fa845de4d7f3fd842c2adee`,size:11300}],x=b.reduce((e,t)=>e+t.size,0),S=[0,400,900,100,150,200],C=[1,.86,.93,.05,.001,.003],w=()=>({t:0,done:b.map(()=>0),phase:`pulling`,checked:0,mem:0,speed:0}),T=120;function E(){let[e,t]=(0,n.useState)(w),i=(0,n.useRef)(0);(0,n.useEffect)(()=>{let e=setInterval(()=>{t(e=>{let t=e.t+T;if(e.phase===`pulling`){let n=47e7+Math.sin(t/700)*4e7+Math.random()*25e6,r=b.map((n,r)=>t>=S[r]&&e.done[r]<n.size),i=C.map((e,t)=>r[t]?e:0),a=i.reduce((e,t)=>e+t,0)||1,o=e.done.map((e,t)=>Math.min(b[t].size,e+(r[t]?Math.max(n*T/1e3*(i[t]/a),b[t].size<1e8?b[t].size*.25:0):0))),s=o.every((e,t)=>e>=b[t].size);return{...e,t,done:o,speed:n,phase:s?`verifying`:`pulling`,checked:0}}if(e.phase===`verifying`){let n=e.checked+T/300;return n>=b.length+.4?{...e,t,checked:n,phase:`loading`,mem:0}:{...e,t,checked:n}}if(e.phase===`loading`){let n=Math.min(1,e.mem+T/1700);return n>=1?{...e,t,mem:n,phase:`ready`}:{...e,t,mem:n}}return e.phase===`ready`&&(i.current+=T,i.current>4200)?(i.current=0,w()):e})},T);return()=>clearInterval(e)},[]);let a=e.done.reduce((e,t)=>e+t,0),o=b.map((t,n)=>({...t,done:e.done[n],status:e.phase===`verifying`?n<Math.floor(e.checked)?`done`:n===Math.floor(e.checked)?`verifying`:`queued`:void 0}));return(0,r.jsx)(`div`,{className:`mpl-demo`,children:(0,r.jsx)(d,{model:{name:`Qwen 2.5 Coder 7B`,icon:(0,r.jsx)(y,{})},layers:o,phase:e.phase,speed:e.speed,eta:e.speed?(x-a)/e.speed:void 0,loaded:e.mem,onRun:()=>{i.current=0,t(w())}})})}export{E as default};
