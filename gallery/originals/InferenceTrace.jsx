// Original reference demo, including sample data. Not a library export.
import './InferenceTrace.css';
import * as original_e from 'react'; const e = () => original_e;import * as original_t from 'react/jsx-runtime'; const t = () => original_t;/* empty css             */var n=e(),r=t(),i=(e,t=0)=>typeof e==`number`&&Number.isFinite(e)?e:t,a=e=>{let t=Math.max(0,i(e));return t<1e3?`${Math.round(t)} ms`:t<6e4?`${(t/1e3).toFixed(t<1e4?2:1)} s`:`${Math.floor(t/6e4)}m ${Math.round(t%6e4/1e3)}s`},o=e=>e===0?`0`:e<1e3?`${+e.toFixed(1)} ms`:e<12e4?`${+(e/1e3).toFixed(1)} s`:e<72e5?`${Math.round(e/6e4)} min`:`${+(e/36e5).toFixed(1)} h`,s=[1,2,2.5,5],c=[1,2,5,10,15,30,60,120,240],l=(e,t)=>{let n=e/t;if(n>3e4)return(c.find(e=>e*6e4>=n)??Math.ceil(n/36e5)*60)*6e4;let r=10**Math.floor(Math.log10(n||1));for(let e of s)if(e*r>=n)return e*r;return 10*r},u=e=>e>=1e4?new Intl.NumberFormat(`en-US`,{notation:`compact`,maximumFractionDigits:1}).format(e):e<1?e.toFixed(2):e.toFixed(1);function d({model:e,steps:t,now:n,span:s,firstToken:c,tokens:d,speed:v,title:y=`Inference trace`,className:b}){let x=t.filter((e,n)=>t.findIndex(t=>t.id===e.id)===n),S=Math.max(0,i(n,0)),C=x.map(e=>e.end!==void 0&&Number.isFinite(e.end)?Math.max(i(e.start),e.end):Math.max(i(e.start),S)),w=x.map(e=>e.end===void 0&&i(e.start)>S),T=Math.max(0,...C.filter((e,t)=>!w[t])),E=i(s,0)>0?Math.max(i(s),T):Math.max(1e3,T),D=l(E,5),O=[];for(let e=0;e<=E+.001&&O.length<12;e+=D)O.push(e);let k=x.some((e,t)=>e.end===void 0&&i(e.start)<=S&&C[t]>=i(e.start)),A=w.some(Boolean),j=x.length>0&&!k&&!A,M=c!==void 0&&Number.isFinite(c)&&c>=0&&c<=E?c:void 0,N=e=>`${Math.min(E,Math.max(0,e))/E*100}%`,P=Math.max(0,...C.filter((e,t)=>!w[t]));return(0,r.jsxs)(`section`,{className:[`ui-itrc`,b].filter(Boolean).join(` `),"aria-label":y,children:[(0,r.jsx)(`style`,{href:`ui-inference-trace-clean`,precedence:`default`,children:_}),(0,r.jsxs)(`div`,{className:`ui-itrc__head`,children:[(0,r.jsx)(`span`,{className:`ui-itrc__logo`,"aria-hidden":`true`,children:e.icon??(0,r.jsx)(p,{})}),(0,r.jsxs)(`span`,{className:`ui-itrc__who`,children:[(0,r.jsx)(`span`,{className:`ui-itrc__name`,dir:`auto`,children:e.name||`Model`}),e.detail?(0,r.jsx)(`span`,{className:`ui-itrc__role`,dir:`auto`,children:e.detail}):null]}),(0,r.jsxs)(`span`,{className:`ui-itrc__state`,"data-done":j?``:void 0,children:[j?(0,r.jsx)(m,{}):(0,r.jsx)(h,{}),(0,r.jsx)(`span`,{dir:`ltr`,"aria-hidden":`true`,children:j?`Done in ${a(P)}`:x.length?`Generating ${a(S)}`:`Waiting`}),(0,r.jsx)(`span`,{className:`ui-itrc__sr`,role:`status`,children:j?`Done in ${a(P)}`:x.length?`Generating`:`Waiting`})]})]}),x.length?(0,r.jsxs)(`div`,{className:`ui-itrc__chart`,style:{"--ft":M===void 0?void 0:N(M)},children:[(0,r.jsxs)(`div`,{className:`ui-itrc__axis`,"aria-hidden":`true`,children:[(0,r.jsx)(`span`,{}),(0,r.jsx)(`span`,{className:`ui-itrc__ticks`,children:O.map((e,t)=>(0,r.jsx)(`span`,{className:`ui-itrc__tick`,dir:`ltr`,"data-edge":t===0?`start`:e/E>.92?`end`:void 0,style:{insetInlineStart:N(e)},children:o(e)},e))}),(0,r.jsx)(`span`,{})]}),(0,r.jsx)(`ul`,{className:`ui-itrc__rows`,children:x.map((e,t)=>{let n=Math.max(0,i(e.start)),o=C[t],s=e.end===void 0,c=n>S&&s?`waiting`:s?`running`:`done`,l=c===`waiting`?0:(Math.min(E,o)-Math.min(E,n))/E*100;return(0,r.jsxs)(`li`,{className:`ui-itrc__row`,"data-kind":e.kind??`other`,"data-state":c,style:{"--i":t},children:[(0,r.jsxs)(`span`,{className:`ui-itrc__label`,children:[(0,r.jsx)(`span`,{className:`ui-itrc__kind`,"aria-hidden":`true`,children:(0,r.jsx)(f,{kind:e.kind})}),(0,r.jsx)(`span`,{className:`ui-itrc__lname`,dir:`auto`,title:e.label,children:e.label||`Step`}),e.detail?(0,r.jsx)(`span`,{className:`ui-itrc__detail`,dir:`auto`,title:e.detail,children:e.detail}):null]}),(0,r.jsxs)(`span`,{className:`ui-itrc__track`,"aria-hidden":`true`,children:[O.slice(1).map(e=>(0,r.jsx)(`i`,{className:`ui-itrc__grid`,style:{insetInlineStart:N(e)}},e)),M===void 0?null:(0,r.jsx)(`i`,{className:`ui-itrc__ft`}),(0,r.jsx)(`span`,{className:`ui-itrc__bar`,style:{insetInlineStart:N(n),width:`${l}%`}})]}),(0,r.jsx)(`span`,{className:`ui-itrc__dur`,dir:`ltr`,children:c===`waiting`?`–`:a(o-n)}),(0,r.jsx)(`span`,{className:`ui-itrc__sr`,children:`, ${c===`waiting`?`waiting`:`started at ${a(n)}, ${c===`running`?`running for`:`took`} ${a(o-n)}`}`})]},e.id)})})]}):(0,r.jsx)(`p`,{className:`ui-itrc__empty`,children:`No steps yet`}),(0,r.jsxs)(`div`,{className:`ui-itrc__sum`,children:[(0,r.jsxs)(`span`,{className:`ui-itrc__stat`,children:[(0,r.jsx)(`i`,{className:`ui-itrc__ftkey`,"aria-hidden":`true`}),(0,r.jsx)(`span`,{className:`ui-itrc__muted`,children:`First token`}),(0,r.jsx)(`b`,{dir:`ltr`,children:M===void 0?`–`:a(M)})]}),(0,r.jsxs)(`span`,{className:`ui-itrc__stats`,children:[(0,r.jsxs)(`span`,{className:`ui-itrc__stat`,children:[(0,r.jsx)(g,{}),(0,r.jsx)(`b`,{dir:`ltr`,children:i(v)>0?`${u(i(v))} tok/s`:`–`})]}),(0,r.jsxs)(`span`,{className:`ui-itrc__stat`,children:[(0,r.jsx)(`span`,{className:`ui-itrc__muted`,children:`Tokens`}),(0,r.jsx)(`b`,{dir:`ltr`,children:i(d)>0?Math.round(i(d)).toLocaleString(`en-US`):`0`})]})]})]})]})}function f({kind:e}){let t={viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:1.25,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0};return e===`load`?(0,r.jsxs)(`svg`,{...t,children:[(0,r.jsx)(`rect`,{x:`4`,y:`4`,width:`8`,height:`8`,rx:`1.5`}),(0,r.jsx)(`path`,{d:`M6.5 2v2M9.5 2v2M6.5 12v2M9.5 12v2M2 6.5h2M2 9.5h2M12 6.5h2M12 9.5h2`})]}):e===`tokenize`?(0,r.jsx)(`svg`,{...t,children:(0,r.jsx)(`path`,{d:`M3 4h10M8 4v8.5M5.5 12.5h5`})}):e===`prefill`?(0,r.jsx)(`svg`,{...t,children:(0,r.jsx)(`path`,{d:`M2.5 8h7M7 5.5 9.5 8 7 10.5M12.5 3v10`})}):e===`decode`?(0,r.jsx)(`svg`,{...t,children:(0,r.jsx)(`path`,{d:`M2.5 4.5h8M2.5 8h11M2.5 11.5h5`})}):e===`stream`?(0,r.jsx)(`svg`,{...t,children:(0,r.jsx)(`path`,{d:`M2 8c1.5-2.5 3-2.5 4.5 0s3 2.5 4.5 0 2.5-2 3-1.5`})}):e===`cache`?(0,r.jsxs)(`svg`,{...t,children:[(0,r.jsx)(`ellipse`,{cx:`8`,cy:`4`,rx:`5`,ry:`1.8`}),(0,r.jsx)(`path`,{d:`M3 4v8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V4M3 8c0 1 2.2 1.8 5 1.8S13 9 13 8`})]}):(0,r.jsxs)(`svg`,{...t,children:[(0,r.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.5`}),(0,r.jsx)(`path`,{d:`M8 5v3l2 1.5`})]})}function p(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M8 1.8 13.5 4.9v6.2L8 14.2 2.5 11.1V4.9L8 1.8Z`}),(0,r.jsx)(`path`,{d:`M2.7 5 8 8l5.3-3M8 8v6`})]})}function m(){return(0,r.jsx)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`m3.8 8.4 2.7 2.6 5.7-6`})})}function h(){return(0,r.jsxs)(`svg`,{className:`ui-itrc__spin`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.5`,stroke:`currentColor`,strokeOpacity:`0.2`,strokeWidth:`1.6`}),(0,r.jsx)(`path`,{d:`M8 2.5a5.5 5.5 0 0 1 5.5 5.5`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})]})}function g(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.25`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M2.6 11.5a6 6 0 1 1 10.8 0`}),(0,r.jsx)(`path`,{d:`m8 9 2.6-3`}),(0,r.jsx)(`circle`,{cx:`8`,cy:`9.2`,r:`0.9`,fill:`currentColor`,stroke:`none`})]})}var _=`
.ui-itrc {
  --ui-itrc-card: var(--oz-surface, #ffffff);
  --ui-itrc-strong: var(--oz-ink, #000000);
  --ui-itrc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-itrc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-itrc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-itrc-faint: rgba(0, 0, 0, 0.3);
  --ui-itrc-grid: rgba(0, 0, 0, 0.06);
  --ui-itrc-track: rgba(0, 0, 0, 0.025);
  --ui-itrc-well: rgba(0, 0, 0, 0.04);
  --ui-itrc-blue: var(--oz-blue, #0190fe);
  --ui-itrc-green: var(--oz-green, #5fc88a);
  --ui-itrc-amber: var(--oz-amber, #e8b000);
  --ui-itrc-gray: rgba(0, 0, 0, 0.28);
  --ui-itrc-green-ink: #1e8a4f;
  --ui-itrc-shadow: 0 0 0 0.5px var(--oz-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-itrc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  padding: 16px;
  border-radius: calc(var(--oz-radius-lg, 10px) + 4px);
  background: var(--oz-surface, var(--ui-itrc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-itrc-shadow));
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-itrc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  font-variant-numeric: tabular-nums;
  container: ui-itrc / inline-size;
}
.ui-itrc *, .ui-itrc *::before, .ui-itrc *::after { box-sizing: border-box; }
.ui-itrc svg { display: block; flex: none; }
.ui-itrc p, .ui-itrc ul { margin: 0; padding: 0; list-style: none; }
.ui-itrc b { font-weight: 500; color: var(--ui-itrc-ink); }
.ui-itrc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ui-itrc__muted { color: var(--ui-itrc-muted); }
.ui-itrc__spin { animation: ui-itrc-spin 900ms linear infinite; }

/* ----- The model and where the request stands ----- */
.ui-itrc__head { display: flex; align-items: center; gap: 10px; min-width: 0; animation: ui-itrc-in 420ms var(--ui-itrc-ease) both; }
.ui-itrc__logo { display: grid; flex: none; place-items: center; width: 30px; height: 30px; border-radius: 8px; background: var(--ui-itrc-card); box-shadow: var(--ui-itrc-shadow); color: var(--ui-itrc-muted); }
.ui-itrc__logo > svg { width: 16px; height: 16px; }
.ui-itrc__who { display: grid; flex: 1; min-width: 0; }
.ui-itrc__name { min-width: 0; overflow: hidden; color: var(--ui-itrc-strong); font-weight: 500; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-itrc__role { min-width: 0; overflow: hidden; color: var(--ui-itrc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-itrc__state { display: inline-flex; flex: none; align-items: center; gap: 6px; height: 24px; padding: 0 9px 0 8px; border-radius: 7px; background: var(--ui-itrc-well); color: var(--ui-itrc-ink); font-size: 12px; font-weight: 500; white-space: nowrap; }
.ui-itrc__state > svg { width: 12px; height: 12px; color: var(--ui-itrc-blue); }
.ui-itrc__state[data-done] { background: color-mix(in srgb, var(--ui-itrc-green) 16%, transparent); color: var(--ui-itrc-green-ink); }
.ui-itrc__state[data-done] > svg { color: currentColor; animation: ui-itrc-pop 360ms var(--ui-itrc-ease); }

/* ----- The timeline: what it is · bar on the time axis · how long ----- */
.ui-itrc__chart { --cols: minmax(0, 168px) minmax(0, 1fr) 58px; display: grid; gap: 2px; margin: 4px 0; }
.ui-itrc__axis, .ui-itrc__row { display: grid; grid-template-columns: var(--cols); align-items: center; column-gap: 12px; }
.ui-itrc__axis { height: 18px; }
.ui-itrc__ticks { position: relative; height: 18px; }
.ui-itrc__tick { position: absolute; top: 0; translate: -50% 0; color: var(--ui-itrc-faint); font-size: 11px; line-height: 18px; white-space: nowrap; }
.ui-itrc__tick:dir(rtl) { translate: 50% 0; }
.ui-itrc__tick[data-edge="start"] { translate: 0 0; }
.ui-itrc__tick[data-edge="end"] { translate: -100% 0; }
.ui-itrc__tick[data-edge="end"]:dir(rtl) { translate: 100% 0; }
.ui-itrc__rows { display: grid; }
.ui-itrc__row { height: 34px; animation: ui-itrc-in 420ms var(--ui-itrc-ease) calc(80ms + var(--i, 0) * 60ms) both; }
.ui-itrc [data-kind] { --k: var(--ui-itrc-gray); }
.ui-itrc [data-kind="load"] { --k: var(--ui-itrc-amber); }
.ui-itrc [data-kind="prefill"] { --k: var(--ui-itrc-blue); }
.ui-itrc [data-kind="cache"] { --k: color-mix(in srgb, var(--ui-itrc-blue) 38%, var(--ui-itrc-card)); }
.ui-itrc [data-kind="decode"] { --k: var(--ui-itrc-green); }
.ui-itrc [data-kind="stream"] { --k: color-mix(in srgb, var(--ui-itrc-green) 45%, var(--ui-itrc-card)); }
.ui-itrc__label { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-itrc__kind { display: grid; flex: none; place-items: center; color: var(--ui-itrc-muted); }
.ui-itrc__kind > svg { width: 15px; height: 15px; }
.ui-itrc__lname { flex: 0 1 auto; min-width: 0; overflow: hidden; color: var(--ui-itrc-ink); white-space: nowrap; text-overflow: ellipsis; }
.ui-itrc__detail { flex: 0 100 auto; min-width: 0; overflow: hidden; color: var(--ui-itrc-muted); font-size: 12px; white-space: nowrap; text-overflow: ellipsis; }
.ui-itrc__row[data-state="waiting"] :is(.ui-itrc__lname, .ui-itrc__kind, .ui-itrc__detail) { color: var(--ui-itrc-faint); }

.ui-itrc__track { position: relative; height: 100%; }
.ui-itrc__grid { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--ui-itrc-grid); }
.ui-itrc__ft { position: absolute; top: -1px; bottom: -1px; inset-inline-start: var(--ft); width: 0; border-inline-start: 1px dashed color-mix(in srgb, var(--ui-itrc-blue) 70%, transparent); z-index: 1; }
.ui-itrc__bar { position: absolute; top: 50%; height: 10px; min-width: 2px; translate: 0 -50%; overflow: hidden; border-radius: 3px; background: var(--k); transition: width 160ms linear; animation: ui-itrc-grow 600ms var(--ui-itrc-ease) calc(160ms + var(--i, 0) * 60ms) both; }
.ui-itrc__bar:dir(rtl) { animation-name: ui-itrc-grow-rtl; }
.ui-itrc__row[data-state="waiting"] .ui-itrc__bar { visibility: hidden; }
/* Decode: thin slices, one per few tokens */
.ui-itrc__row[data-kind="decode"] .ui-itrc__bar { background: repeating-linear-gradient(90deg, var(--k) 0 3px, color-mix(in srgb, var(--k) 55%, var(--ui-itrc-card)) 3px 4px); }
.ui-itrc__row[data-state="running"] .ui-itrc__bar::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent) -60px 0 / 60px 100% no-repeat; animation: ui-itrc-sweep 1500ms linear infinite; }
.ui-itrc__row[data-state="running"] .ui-itrc__bar::after { content: ""; position: absolute; top: 0; bottom: 0; inset-inline-end: 0; width: 2px; background: var(--ui-itrc-card); opacity: 0.9; animation: ui-itrc-blink 900ms ease-in-out infinite alternate; }
.ui-itrc__dur { color: var(--ui-itrc-muted); font-size: 12px; text-align: right; white-space: nowrap; }
.ui-itrc__dur:dir(rtl) { text-align: left; }
.ui-itrc__row[data-state="running"] .ui-itrc__dur { color: var(--ui-itrc-ink); }
.ui-itrc__empty { display: flex; align-items: center; justify-content: center; height: 64px; color: var(--ui-itrc-muted); }

/* ----- First token, speed and tokens ----- */
.ui-itrc__sum { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; padding: 11px 14px; border-radius: 8px; background: var(--ui-itrc-well); white-space: nowrap; animation: ui-itrc-in 420ms var(--ui-itrc-ease) 300ms both; }
.ui-itrc__stats { display: flex; align-items: center; gap: 16px; min-width: 0; }
.ui-itrc__stat { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.ui-itrc__stat > svg { width: 14px; height: 14px; color: var(--ui-itrc-muted); }
.ui-itrc__ftkey { width: 0; height: 12px; margin: 0 4px; border-inline-start: 1.5px dashed var(--ui-itrc-blue); }

/* Narrower: shorter labels, details go */
@container ui-itrc (max-width: 520px) {
  .ui-itrc__chart { --cols: minmax(0, 120px) minmax(0, 1fr) 52px; }
  .ui-itrc__detail { display: none; }
  .ui-itrc__axis, .ui-itrc__row { column-gap: 10px; }
}
/* Phones: the bar moves below the step's name and spans the full width */
@container ui-itrc (max-width: 420px) {
  .ui-itrc__axis { grid-template-columns: minmax(0, 1fr); }
  .ui-itrc__axis > span:not(.ui-itrc__ticks) { display: none; }
  .ui-itrc__row { grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: 20px 14px; height: 44px; row-gap: 2px; align-content: center; }
  .ui-itrc__track { grid-column: 1 / -1; grid-row: 2; }
  .ui-itrc__bar { height: 8px; }
  .ui-itrc__detail { display: block; }
  .ui-itrc__sum { flex-wrap: wrap; row-gap: 6px; }
  /* A long name keeps its room – the badge moves to a line of its own instead */
  .ui-itrc__head { flex-wrap: wrap; row-gap: 10px; }
  .ui-itrc__who { flex: 1 1 100px; }
}

@keyframes ui-itrc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-itrc-grow { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes ui-itrc-grow-rtl { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0 0 0 0); } }
@keyframes ui-itrc-sweep { to { background-position: calc(100% + 60px) 0; } }
@keyframes ui-itrc-blink { from { opacity: 0.2; } to { opacity: 0.95; } }
@keyframes ui-itrc-spin { to { transform: rotate(360deg); } }
@keyframes ui-itrc-pop { from { opacity: 0; transform: scale(0.85); } }

@media (prefers-reduced-motion: reduce) {
  .ui-itrc__head, .ui-itrc__row, .ui-itrc__sum, .ui-itrc__bar, .ui-itrc__bar::before, .ui-itrc__bar::after, .ui-itrc__state > svg { animation: none !important; }
  .ui-itrc__bar { transition: none; }
  .ui-itrc__spin { animation-duration: 2.4s !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-itrc {
  --ui-itrc-card: var(--oz-surface, #1c1c1e);
  --ui-itrc-strong: var(--oz-ink, #ffffff);
  --ui-itrc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-itrc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-itrc-muted: var(--oz-muted, rgba(255, 255, 255, 0.46));
  --ui-itrc-faint: rgba(255, 255, 255, 0.3);
  --ui-itrc-grid: rgba(255, 255, 255, 0.07);
  --ui-itrc-track: rgba(255, 255, 255, 0.03);
  --ui-itrc-well: rgba(255, 255, 255, 0.06);
  --ui-itrc-green: var(--oz-green, #7dcf9f);
  --ui-itrc-amber: var(--oz-amber, #e6c24d);
  --ui-itrc-gray: rgba(255, 255, 255, 0.3);
  --ui-itrc-green-ink: #7dcf9f;
  --ui-itrc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4);
}
`,v=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`#0467DF`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z`})}),y=820,b=842,x=1190,S=5600,C=6e3,w=42.3,T=50,E=3600;function D(){let[e,t]=(0,n.useState)(0),i=(0,n.useRef)(0);(0,n.useEffect)(()=>{let e=setInterval(()=>{t(e=>e<5660?e+T:(i.current+=T,i.current<E?e:(i.current=0,0)))},T);return()=>clearInterval(e)},[]);let a=t=>e>=t?t:void 0,o=e>x?Math.min(S,e)-x:0,s=Math.floor(o/1e3*w)+ +(e>x),c=[{id:`load`,label:`Load weights`,detail:`4.9 GB`,kind:`load`,start:0,end:a(y)},{id:`tok`,label:`Tokenize`,detail:`1,240 tokens`,kind:`tokenize`,start:y,end:a(b)},{id:`pre`,label:`Prefill`,detail:`1,240 tokens`,kind:`prefill`,start:b,end:a(x)},{id:`kv`,label:`KV cache`,detail:`1.4 GB`,kind:`cache`,start:b,end:a(S)},{id:`dec`,label:`Decode`,detail:`${s} tokens`,kind:`decode`,start:x,end:a(S)},{id:`str`,label:`Stream`,detail:`to client`,kind:`stream`,start:1215,end:a(5630)}];return(0,r.jsx)(`div`,{className:`itr-demo`,children:(0,r.jsx)(d,{model:{name:`Llama 3.1 8B`,detail:`Q4_K_M · MacBook Pro M3 Max`,icon:(0,r.jsx)(v,{})},steps:c,now:Math.min(e,5630),span:C,firstToken:e>=x?x:void 0,tokens:s,speed:e>1490?w+Math.sin(e/400)*.8:void 0})})}export{D as default};
