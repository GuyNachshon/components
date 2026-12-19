// Original reference demo, including sample data. Not a library export.
import './BlockedOnYou.css';
import * as original_e from 'react'; const e = () => original_e;import * as original_t from 'react/jsx-runtime'; const t = () => original_t;/* empty css             */var n=e(),r=t(),i=6e4,a=e=>e===void 0?NaN:typeof e==`number`?e:e.getTime(),o=e=>{let t=Math.max(0,Math.round(e/i));if(t<60)return`${t}m`;let n=Math.floor(t/60);return t%60?`${n}h ${t%60}m`:`${n}h`},s=e=>{let t=new Date(e);return`${t.getHours()}:${String(t.getMinutes()).padStart(2,`0`)}`},c=[5,10,15,30,60,120,180,360,720],l=[`rgba(0, 96, 226, 0.78)`,`#8b5cf6`,`#14a39a`,`#f08c2e`,`#64748b`,`#4d9a3a`],u=e=>e&&(typeof window>`u`||window.CSS?.supports(`color`,e))?e:void 0,d=[0,120,240,120,240,360,240,360,480],f=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let n=t>>e%26&63,r=[0,1,2].flatMap(e=>{let t=n>>e*2&1;return[t,n>>e*2+1&1,t]});if(r.filter(Boolean).length>=5)return r;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function p({id:e,busy:t}){return(0,r.jsx)(`span`,{className:`ui-blyc__mark`,"data-busy":t||void 0,"aria-hidden":`true`,children:f(e).map((e,t)=>(0,r.jsx)(`i`,{"data-on":e?``:void 0,style:{animationDelay:`${d[t]}ms`}},t))})}function m({agents:e,spans:t,from:d,to:f,now:m,onResolve:g,formatTime:_=s,title:v=`Blocked on you`,className:y}){let b=(0,n.useId)(),x=e.filter((t,n)=>e.findIndex(e=>e.id===t.id)===n),[S,C]=(0,n.useState)(()=>Date.now());(0,n.useEffect)(()=>{if(m!==void 0)return;let e=window.setInterval(()=>C(Date.now()),1e3);return()=>window.clearInterval(e)},[m]);let w=m===void 0?S:a(m),T=new Set,E=t.flatMap(e=>{let t=a(e.start),n=a(e.end);if(T.has(e.id)||!x.some(t=>t.id===e.agent)||!Number.isFinite(t)||t>w)return[];T.add(e.id);let r=!Number.isFinite(n);return[{s:e,start:t,end:r?w:Math.max(t,Math.min(n,w)),open:r}]}),D=E.length?Math.min(...E.map(e=>e.start)):w-180*i,O=Number.isFinite(a(d))?a(d):D,k=Number.isFinite(a(f))?a(f):w+Math.max(5*i,(w-O)*.08);k>O||(k=O+60*i),w>k&&(O+=w-k,k=w);let A=e=>Math.max(0,Math.min(100,(e-O)/(k-O)*100)),j=(0,n.useRef)(null),[M,N]=(0,n.useState)(480);(0,n.useEffect)(()=>{let e=j.current;if(!e)return;let t=()=>N(e.getBoundingClientRect().width||480);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let P=(c.find(e=>(k-O)/(e*i)<=Math.max(2,Math.min(7,Math.floor(M/56))))??1440)*i,F=[];for(let e=Math.ceil(O/P)*P;e<=k;e+=P)F.push(e);let I=E.filter(e=>e.s.kind===`wait`),L=I.filter(e=>e.open),R=I.reduce((e,t)=>e+(t.end-t.start),0),z=e=>u(x[e]?.color)??l[e%l.length],[B,V]=(0,n.useState)(null),H=E.find(e=>e.s.id===B),U=(0,n.useRef)(null);(0,n.useEffect)(()=>{if(!B)return;let e=e=>{U.current?.contains(e.target)&&e.target.closest(`.ui-blyc__wait, .ui-blyc__card`)||V(null)};return document.addEventListener(`pointerdown`,e),()=>document.removeEventListener(`pointerdown`,e)},[B]);let W=e=>{if(e.key===`Escape`&&B){e.stopPropagation();let t=B;V(null),U.current?.querySelector(`[data-span="${window.CSS.escape(t)}"]`)?.focus()}},G=(0,n.useRef)(null),K=e=>G.current!==null&&!G.current.has(e);return(0,n.useEffect)(()=>{G.current=new Set(E.map(e=>e.s.id))}),(0,r.jsxs)(`section`,{ref:U,className:[`ui-blyc`,y].filter(Boolean).join(` `),"aria-label":v,onKeyDown:W,children:[(0,r.jsx)(`style`,{href:`ui-blocked-on-you-clean`,precedence:`default`,children:h}),(0,r.jsxs)(`header`,{className:`ui-blyc__head`,children:[(0,r.jsx)(`span`,{className:`ui-blyc__title`,dir:`auto`,title:v,children:v}),(0,r.jsxs)(`span`,{className:`ui-blyc__summary`,role:`status`,children:[L.length?(0,r.jsxs)(`span`,{className:`ui-blyc__badge`,children:[(0,r.jsx)(`i`,{"aria-hidden":`true`}),L.length,` waiting`]}):(0,r.jsx)(`span`,{children:`Nothing waiting`}),R>0?(0,r.jsxs)(`span`,{className:`ui-blyc__lost`,children:[o(R),` lost`]}):null]})]}),x.length?(0,r.jsxs)(`div`,{className:`ui-blyc__board`,children:[(0,r.jsx)(`div`,{className:`ui-blyc__axis`,"aria-hidden":`true`,children:F.map(e=>Math.abs(A(e)-A(w))*M<3400||M<480&&(100-A(e))*M<1600?null:(0,r.jsx)(`span`,{style:{left:`${A(e)}%`},children:_(e)},e))}),(0,r.jsx)(`span`,{className:`ui-blyc__waited-head`,"aria-hidden":`true`,children:`Waited`}),(0,r.jsxs)(`div`,{className:`ui-blyc__grid`,ref:j,"aria-hidden":`true`,children:[F.map(e=>(0,r.jsx)(`i`,{style:{left:`${A(e)}%`}},e)),(0,r.jsx)(`span`,{className:`ui-blyc__now`,style:{left:`${A(w)}%`},children:(0,r.jsx)(`b`,{children:`Now`})})]}),(0,r.jsx)(`ul`,{className:`ui-blyc__lanes`,"aria-label":`Agents`,children:x.map((e,t)=>{let n=E.filter(t=>t.s.agent===e.id).sort((e,t)=>e.start-t.start),i=n.filter(e=>e.s.kind===`wait`).reduce((e,t)=>e+(t.end-t.start),0),a=n.some(e=>e.s.kind===`wait`&&e.open),s=n.some(e=>e.s.kind===`work`&&e.open);return(0,r.jsxs)(`li`,{className:`ui-blyc__lane`,"data-blocked":a||void 0,style:{"--ui-blyc-agent":z(t)},children:[(0,r.jsxs)(`span`,{className:`ui-blyc__who`,children:[(0,r.jsx)(p,{id:e.id,busy:s}),(0,r.jsx)(`span`,{className:`ui-blyc__name`,dir:`auto`,title:e.name,children:e.name||`Agent`})]}),(0,r.jsxs)(`span`,{className:`ui-blyc__track`,children:[n.map(t=>{if(t.end<O||t.start>k)return null;let n=A(t.start),i=Math.max(.4,A(t.end)-n),a={left:`calc(${n}% + 1px)`,width:`max(3px, calc(${i}% - 2px))`},s=i/100*M,c=s<(t.s.kind===`wait`?38:34)?`none`:t.s.kind===`wait`&&s<64+t.s.title.length*6?`time`:`all`,l=K(t.s.id)||void 0;if(t.s.kind===`work`)return(0,r.jsx)(`span`,{className:`ui-blyc__work`,"data-open":t.open||void 0,"data-bare":c===`none`||void 0,"data-new":l,style:a,title:`${t.s.title} · ${o(t.end-t.start)}`,children:c===`none`?null:(0,r.jsx)(`span`,{dir:`auto`,children:t.s.title})},t.s.id);let u=B===t.s.id;return(0,r.jsxs)(`button`,{type:`button`,className:`ui-blyc__wait`,"data-span":t.s.id,"data-open":t.open||void 0,"data-bare":c===`none`||void 0,"data-new":l,"data-picked":u||void 0,style:a,"aria-expanded":u,"aria-controls":u?`${b}-card`:void 0,"aria-label":`${e.name||`Agent`} ${t.open?`waits`:`waited`} on you ${o(t.end-t.start)}: ${t.s.title}`,onClick:()=>V(u?null:t.s.id),children:[c===`all`?(0,r.jsx)(`span`,{dir:`auto`,children:t.s.title}):null,c===`none`?null:(0,r.jsx)(`b`,{children:o(t.end-t.start)})]},t.s.id)}),H&&H.s.agent===e.id?(0,r.jsxs)(`span`,{id:`${b}-card`,className:`ui-blyc__card`,role:`dialog`,"aria-label":`${e.name||`Agent`} asks`,"data-flip":A(H.start)>55||void 0,style:{"--ui-blyc-at":`${A(H.start)}%`,"--ui-blyc-end":`${100-A(H.end)}%`},children:[(0,r.jsxs)(`span`,{className:`ui-blyc__card-who`,children:[(0,r.jsx)(p,{id:e.id}),(0,r.jsx)(`span`,{dir:`auto`,children:e.name||`Agent`}),(0,r.jsxs)(`span`,{className:`ui-blyc__tag`,"data-tone":H.open?`wait`:`done`,children:[H.open?(0,r.jsx)(`i`,{"aria-hidden":`true`}):(0,r.jsx)(`svg`,{viewBox:`0 0 12 12`,width:`12`,height:`12`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M2.5 6.3 4.9 8.6 9.5 3.6`})}),H.open?`Waiting`:`Resolved`]})]}),(0,r.jsx)(`span`,{className:`ui-blyc__ask`,dir:`auto`,children:H.s.ask||H.s.title}),(0,r.jsxs)(`span`,{className:`ui-blyc__facts`,children:[(0,r.jsxs)(`span`,{children:[(0,r.jsx)(`small`,{children:`Asked`}),_(H.start)]}),(0,r.jsxs)(`span`,{children:[(0,r.jsx)(`small`,{children:H.open?`Waiting`:`Waited`}),o(H.end-H.start)]}),H.open?null:(0,r.jsxs)(`span`,{children:[(0,r.jsx)(`small`,{children:`Answered`}),_(H.end)]})]}),H.open&&g?(0,r.jsxs)(`span`,{className:`ui-blyc__actions`,children:[(0,r.jsx)(`button`,{type:`button`,className:`ui-blyc__btn`,onClick:()=>V(null),children:`Later`}),(0,r.jsx)(`button`,{type:`button`,className:`ui-blyc__btn`,"data-primary":``,autoFocus:!0,onClick:()=>{V(null),g(H.s),U.current?.querySelector(`[data-span="${window.CSS.escape(H.s.id)}"]`)?.focus()},children:`Approve`})]}):null]}):null]}),(0,r.jsx)(`span`,{className:`ui-blyc__waited`,"data-live":a||void 0,children:i?o(i):`–`})]},e.id)})})]}):(0,r.jsx)(`p`,{className:`ui-blyc__empty`,children:`No agents yet`})]})}var h=`
.ui-blyc {
  --ui-blyc-card: #ffffff;
  --ui-blyc-strong: var(--oz-ink, #000000);
  --ui-blyc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-blyc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-blyc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-blyc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-blyc-line: rgba(0, 0, 0, 0.06);
  --ui-blyc-now: #2b2552;
  --ui-blyc-wait: #dd0674;
  --ui-blyc-wait-ink: #b8055f;
  --ui-blyc-wait-bg: rgba(221, 6, 116, 0.05);
  --ui-blyc-wait-hatch: rgba(221, 6, 116, 0.16);
  --ui-blyc-wait-edge: rgba(221, 6, 116, 0.32);
  --ui-blyc-work-ink: rgba(0, 0, 0, 0.88);
  --ui-blyc-green: #1f8a3b;
  --ui-blyc-green-bg: color-mix(in srgb, #2fb24c 12%, transparent);
  --ui-blyc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-blyc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-blyc-pop: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 4px 16px -4px rgba(0, 0, 0, 0.14), 0 2px 4px -2px rgba(0, 0, 0, 0.06);
  --ui-blyc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  --ui-blyc-names: 150px;
  --ui-blyc-totals: 58px;
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  border-radius: calc(var(--oz-radius-lg, 10px) + 2px);
  background: var(--oz-surface, var(--ui-blyc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-blyc-shadow));
  container: ui-blyc / inline-size;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-blyc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-blyc *, .ui-blyc *::before, .ui-blyc *::after { box-sizing: border-box; }

/* ----- On top: the title, how many wait now and the time lost ----- */
.ui-blyc__head { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 12px 16px 0; line-height: 24px; }
.ui-blyc__title { min-width: 0; overflow: hidden; color: var(--ui-blyc-strong); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-blyc__summary { display: flex; flex: none; align-items: center; gap: 10px; margin-inline-start: auto; color: var(--ui-blyc-muted); font-size: 12px; line-height: 20px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-blyc__badge { display: inline-flex; align-items: center; gap: 6px; height: 20px; padding: 0 7px; border-radius: 6px; background: color-mix(in srgb, var(--ui-blyc-wait) 9%, transparent); color: var(--ui-blyc-wait-ink); font-weight: 500; }
.ui-blyc__badge > i { width: 6px; height: 6px; border-radius: 50%; background: var(--ui-blyc-wait); animation: ui-blyc-pulse 1600ms ease-in-out infinite; }
.ui-blyc__empty { margin: 14px 16px 16px; padding: 18px; border-radius: 10px; background: rgba(0, 0, 0, 0.03); color: var(--ui-blyc-muted); text-align: center; }

/* ----- The board: names left, the lanes in the middle, the time waited right ----- */
.ui-blyc__board { position: relative; display: grid; grid-template-columns: var(--ui-blyc-names) minmax(0, 1fr) var(--ui-blyc-totals); grid-template-rows: 24px auto; margin: 12px 16px 14px; direction: ltr; }
.ui-blyc__axis { position: relative; grid-column: 2; grid-row: 1; height: 24px; color: var(--ui-blyc-faint); font-size: 11px; line-height: 16px; font-variant-numeric: tabular-nums; }
.ui-blyc__axis > span { position: absolute; top: 2px; transform: translateX(-50%); white-space: nowrap; }
.ui-blyc__waited-head { grid-column: 3; grid-row: 1; padding-top: 2px; color: var(--ui-blyc-faint); font-size: 11px; line-height: 16px; text-align: right; }
.ui-blyc__grid { position: relative; grid-column: 2; grid-row: 2; pointer-events: none; }
.ui-blyc__grid > i { position: absolute; top: -4px; bottom: 0; width: 0; border-left: 0.5px dashed var(--ui-blyc-line); }
.ui-blyc__now { position: absolute; top: -24px; bottom: 0; z-index: 2; width: 0; border-left: 1px solid color-mix(in srgb, var(--ui-blyc-now) 40%, transparent); transition: left 400ms linear; }
.ui-blyc__now > b { position: absolute; top: 2px; left: 0; transform: translateX(-50%); height: 16px; padding: 0 6px; border-radius: 5px; background: var(--ui-blyc-now); color: #fff; font-size: 10.5px; font-weight: 500; line-height: 16px; }
.ui-blyc__lanes { grid-column: 1 / -1; grid-row: 2; display: grid; grid-template-columns: subgrid; margin: 0; padding: 0; list-style: none; }
.ui-blyc__lane { display: grid; grid-template-columns: subgrid; grid-column: 1 / -1; align-items: center; height: 44px; border-top: 0.5px solid var(--ui-blyc-line); }
.ui-blyc__lane:last-child { border-bottom: 0.5px solid var(--ui-blyc-line); }
.ui-blyc__who { display: flex; align-items: center; gap: 8px; min-width: 0; padding-right: 12px; }
.ui-blyc__name { min-width: 0; overflow: hidden; color: var(--ui-blyc-ink); font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-blyc__track { position: relative; height: 26px; }
.ui-blyc__waited { color: var(--ui-blyc-muted); font-size: 12px; font-variant-numeric: tabular-nums; text-align: right; white-space: nowrap; transition: color 300ms ease; }
.ui-blyc__waited[data-live] { color: var(--ui-blyc-wait-ink); font-weight: 500; }

/* Work: a soft tint of the agent's color with a hairline edge – running work shimmers and glows at its edge */
.ui-blyc__work, .ui-blyc__wait { position: absolute; top: 0; display: flex; align-items: center; gap: 6px; height: 26px; min-width: 3px; padding: 0 8px; overflow: hidden; border-radius: 6px; font-size: 12px; line-height: 16px; white-space: nowrap; transition: width 400ms linear, left 400ms linear; }
.ui-blyc__work > span, .ui-blyc__wait > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-blyc__work { background: color-mix(in srgb, var(--ui-blyc-agent) 9%, transparent); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ui-blyc-agent) 32%, transparent); color: var(--ui-blyc-work-ink); }
.ui-blyc__work[data-open]::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 60px; background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--oz-surface, var(--ui-blyc-card)) 70%, transparent), transparent); animation: ui-blyc-sheen 1500ms linear infinite; }
.ui-blyc__work[data-open]::after { content: ""; position: absolute; inset: 0 0 0 auto; width: 28px; background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--ui-blyc-agent) 30%, transparent)); animation: ui-blyc-breathe 1100ms ease-in-out infinite alternate; }

/* A wait: pink hatching – while it is still open, it grows into now with a pulsing edge and counts up */
.ui-blyc__wait { margin: 0; border: 0; font: inherit; font-size: 12px; text-align: left; cursor: pointer; background: repeating-linear-gradient(-45deg, var(--ui-blyc-wait-hatch) 0 1.5px, transparent 1.5px 5px), var(--ui-blyc-wait-bg); box-shadow: inset 0 0 0 0.5px var(--ui-blyc-wait-edge); color: var(--ui-blyc-wait-ink); }
.ui-blyc__wait > b { flex: none; margin-left: auto; margin-right: auto; font-weight: 500; font-variant-numeric: tabular-nums; }
.ui-blyc__wait > span + b { margin-right: 0; }
.ui-blyc__wait:hover, .ui-blyc__wait[data-picked] { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-blyc-wait) 42%, transparent); }
.ui-blyc__wait:focus-visible { outline: 2px solid var(--ui-blyc-focus); outline-offset: -2px; }
.ui-blyc__wait[data-open] { background: repeating-linear-gradient(-45deg, var(--ui-blyc-wait-hatch) 0 1.5px, transparent 1.5px 5px) 0 0 / 7.07px 7.07px, color-mix(in srgb, var(--ui-blyc-wait) 8%, transparent); animation: ui-blyc-march 900ms linear infinite; }
.ui-blyc__wait[data-open]::after { content: ""; position: absolute; top: 0; right: 0; bottom: 0; width: 2px; border-radius: 1px; background: var(--ui-blyc-wait); box-shadow: 0 0 8px 1px color-mix(in srgb, var(--ui-blyc-wait) 55%, transparent); animation: ui-blyc-breathe 1100ms ease-in-out infinite alternate; }
/* A bar too short for any text keeps no padding, so it is never wider than its time */
.ui-blyc__work[data-bare], .ui-blyc__wait[data-bare] { padding: 0; }
.ui-blyc__work[data-new], .ui-blyc__wait[data-new] { animation: ui-blyc-grow 560ms var(--ui-blyc-ease) both; }
.ui-blyc__wait[data-open][data-new] { animation: ui-blyc-grow 560ms var(--ui-blyc-ease) both, ui-blyc-march 900ms linear infinite; }

/* The opened wait: what the agent asks, how long, Approve */
.ui-blyc__card { position: absolute; top: calc(100% + 8px); left: var(--ui-blyc-at); z-index: 5; display: grid; gap: 8px; width: 280px; max-width: calc(100cqw - 32px); padding: 12px; border-radius: 10px; background: var(--oz-surface, var(--ui-blyc-card)); box-shadow: var(--ui-blyc-pop); animation: ui-blyc-in 220ms var(--ui-blyc-ease) both; }
.ui-blyc__card[data-flip] { left: auto; right: var(--ui-blyc-end); }
.ui-blyc__card-who { display: flex; align-items: center; gap: 7px; min-width: 0; color: var(--ui-blyc-ink); font-weight: 500; }
.ui-blyc__card-who > span:nth-child(2) { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-blyc__tag { display: inline-flex; flex: none; align-items: center; gap: 5px; height: 20px; margin-left: auto; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 500; }
.ui-blyc__tag[data-tone="wait"] { background: color-mix(in srgb, var(--ui-blyc-wait) 9%, transparent); color: var(--ui-blyc-wait-ink); }
.ui-blyc__tag[data-tone="wait"] > i { width: 6px; height: 6px; border-radius: 50%; background: var(--ui-blyc-wait); animation: ui-blyc-pulse 1600ms ease-in-out infinite; }
.ui-blyc__tag[data-tone="done"] { background: var(--ui-blyc-green-bg); color: var(--ui-blyc-green); }
.ui-blyc__tag svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
/* Asked, waited, answered – three small facts under a hairline, so the card reads at a glance */
.ui-blyc__facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding-top: 10px; border-top: 0.5px solid var(--ui-blyc-line); color: var(--ui-blyc-ink); font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; }
.ui-blyc__facts > span { display: grid; gap: 2px; min-width: 0; }
.ui-blyc__facts small { color: var(--ui-blyc-muted); font-size: 11px; }
.ui-blyc__ask { color: var(--ui-blyc-ink); overflow-wrap: anywhere; }
.ui-blyc__actions { display: flex; justify-content: flex-end; gap: 6px; }
.ui-blyc__btn { height: 28px; padding: 0 10px; border: 0; border-radius: 6px; background: var(--oz-surface, var(--ui-blyc-card)); box-shadow: var(--ui-blyc-shadow); color: var(--ui-blyc-ink); font: inherit; font-weight: 500; cursor: pointer; }
.ui-blyc__btn[data-primary] { background: rgba(0, 0, 0, 0.88); box-shadow: none; color: #fcfcfc; }
.ui-blyc__btn:focus-visible { outline: 2px solid var(--ui-blyc-focus); outline-offset: 2px; }

.ui-blyc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-blyc__mark > i { border-radius: 0.5px; background: var(--ui-blyc-agent); opacity: 0; }
.ui-blyc__mark > i[data-on] { opacity: 1; }
.ui-blyc__mark[data-busy] > i[data-on] { animation: ui-blyc-twinkle 1200ms ease-in-out infinite; }

/* Narrow: only the marks on the left, smaller labels */
@container ui-blyc (max-width: 560px) {
  .ui-blyc__board { --ui-blyc-names: 28px; --ui-blyc-totals: 46px; }
  .ui-blyc__card, .ui-blyc__card[data-flip] { left: 0; right: 0; width: auto; max-width: none; }
  .ui-blyc__name { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .ui-blyc__who { padding-right: 8px; }
  .ui-blyc__work > span { display: none; }
  .ui-blyc__wait > span { display: none; }
  .ui-blyc__wait > b { margin: 0; }
  .ui-blyc__lost { display: none; }
}

@keyframes ui-blyc-grow { from { clip-path: inset(0 100% 0 0 round 6px); } to { clip-path: inset(0 0 0 0 round 6px); } }
@keyframes ui-blyc-sheen { from { left: -60px; } to { left: 100%; } }
@keyframes ui-blyc-breathe { from { opacity: 0.45; } to { opacity: 1; } }
@keyframes ui-blyc-march { to { background-position: 7.07px 0, 0 0; } }
@keyframes ui-blyc-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
@keyframes ui-blyc-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-blyc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

@media (prefers-reduced-motion: reduce) {
  .ui-blyc *, .ui-blyc *::before, .ui-blyc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-blyc {
  --ui-blyc-card: #1c1c1f;
  --ui-blyc-strong: var(--oz-ink, #ffffff);
  --ui-blyc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-blyc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-blyc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-blyc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-blyc-line: rgba(255, 255, 255, 0.08);
  --ui-blyc-now: #c4c1f0;
  --ui-blyc-wait: #f472b6;
  --ui-blyc-wait-ink: #f9a8d4;
  --ui-blyc-wait-bg: rgba(244, 114, 182, 0.06);
  --ui-blyc-wait-hatch: rgba(244, 114, 182, 0.2);
  --ui-blyc-wait-edge: rgba(244, 114, 182, 0.36);
  --ui-blyc-work-ink: rgba(255, 255, 255, 0.88);
  --ui-blyc-green: #4ade80;
  --ui-blyc-green-bg: color-mix(in srgb, #4ade80 14%, transparent);
  --ui-blyc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-blyc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-blyc-pop: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 8px 24px -6px rgba(0, 0, 0, 0.6);
}
:where(.dark, [data-theme="dark"]) .ui-blyc__now > b { color: #1c1c1f; }
:where(.dark, [data-theme="dark"]) .ui-blyc__btn[data-primary] { background: rgba(255, 255, 255, 0.92); color: #1c1c1f; }
`,g=[{id:`research`,name:`Research agent`},{id:`code`,name:`Code agent`},{id:`deploy`,name:`Deploy agent`},{id:`support`,name:`Support agent`}],_=Date.UTC(2026,11,11,9,0),v=e=>_+e*6e4,y=e=>{let t=new Date(e);return`${t.getUTCHours()}:${String(t.getUTCMinutes()).padStart(2,`0`)}`},b=[{id:`r1`,agent:`research`,kind:`work`,title:`Market scan`,start:0,end:38},{id:`r2`,agent:`research`,kind:`wait`,title:`Pick sources`,ask:`Which three of the eight sources should the brief rely on?`,start:38,end:61},{id:`r3`,agent:`research`,kind:`work`,title:`Draft brief`,start:61,end:118},{id:`r4`,agent:`research`,kind:`wait`,title:`Review brief`,ask:`The brief is ready – read it and approve, or tell me what to change.`,start:118,auto:141},{id:`r5`,agent:`research`,kind:`work`,title:`Final brief`,start:0,after:`r4`},{id:`c1`,agent:`code`,kind:`work`,title:`Fix checkout bug`,start:4,end:70},{id:`c2`,agent:`code`,kind:`wait`,title:`Merge PR #482`,ask:`Merge PR #482 – the checkout fix, all checks green?`,start:70,end:79},{id:`c3`,agent:`code`,kind:`work`,title:`Refactor billing`,start:79,end:148},{id:`c4`,agent:`code`,kind:`wait`,title:`Run DB migration`,ask:`Run the billing migration on production? It locks the invoices table for about 40 seconds.`,start:148,auto:166},{id:`c5`,agent:`code`,kind:`work`,title:`Migrate billing`,start:0,after:`c4`},{id:`d1`,agent:`deploy`,kind:`work`,title:`Build v2.4`,start:18,end:45},{id:`d2`,agent:`deploy`,kind:`wait`,title:`Approve prod deploy`,ask:`Deploy v2.4 to production?`,start:45,end:112},{id:`d3`,agent:`deploy`,kind:`work`,title:`Deploy v2.4`,start:112,end:127},{id:`d4`,agent:`deploy`,kind:`wait`,title:`Confirm rollback plan`,ask:`Error rate is up 0.4% since the deploy – keep v2.4, or roll back to v2.3?`,start:132,auto:158},{id:`d5`,agent:`deploy`,kind:`work`,title:`Watch error rate`,start:0,after:`d4`},{id:`s1`,agent:`support`,kind:`work`,title:`Triage inbox`,start:0,end:24},{id:`s2`,agent:`support`,kind:`work`,title:`Answer 14 tickets`,start:28,end:90},{id:`s3`,agent:`support`,kind:`wait`,title:`Refund $240`,ask:`Refund $240 to Northwind for the double charge in November?`,start:90,end:104},{id:`s4`,agent:`support`,kind:`work`,title:`Inbox sweep`,start:104}],x=125,S=175,C=2.5;function w(e,t){let n=n=>t[n.id]??(n.auto!==void 0&&n.auto<=e?n.auto:n.end),r=[];for(let t of b){let i=t.after?n(b.find(e=>e.id===t.after)):t.start;if(i===void 0||i>e)continue;let a=t.kind===`wait`?n(t):t.end;r.push({id:t.id,agent:t.agent,kind:t.kind,title:t.title,ask:t.ask,start:v(i),end:a!==void 0&&a<=e?v(a):void 0})}return r}function T(){let[e,t]=(0,n.useState)(x),[i,a]=(0,n.useState)({}),[o,s]=(0,n.useState)(0);(0,n.useEffect)(()=>{let e=setInterval(()=>{t(e=>e+C/10>=S?(a({}),s(e=>e+1),x):e+C/10)},100);return()=>clearInterval(e)},[]);let c=(0,n.useMemo)(()=>w(e,i),[e,i]);return(0,r.jsx)(`div`,{className:`bly-demo`,children:(0,r.jsx)(m,{agents:g,spans:c,now:v(e),from:v(0),to:v(180),formatTime:y,onResolve:t=>a(n=>({...n,[t.id]:e}))},o)})}export{T as default};
