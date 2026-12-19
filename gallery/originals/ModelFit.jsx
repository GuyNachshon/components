// Original reference demo, including sample data. Not a library export.
import './ModelFit.css';
import * as original_e from 'react'; const e = () => original_e;import * as original_t from 'react/jsx-runtime'; const t = () => original_t;/* empty css             */var n=e(),r=t(),i=[{id:`q4`,label:`Q4`,bits:4.8},{id:`q5`,label:`Q5`,bits:5.7},{id:`q8`,label:`Q8`,bits:8.5},{id:`f16`,label:`F16`,bits:16}],a=`cubic-bezier(0.32, 0.72, 0.24, 1)`,o=.6,s=.5,c=.8,l=(e,t=0)=>typeof e==`number`&&Number.isFinite(e)?e:t,u=()=>typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,d=e=>e>=1e3?`${new Intl.NumberFormat(`en`,{maximumFractionDigits:1}).format(e/1e3)} TB`:e>=100||Math.abs(e-Math.round(e))<.05?`${Math.round(e)} GB`:`${e.toFixed(1)} GB`,f=e=>e>=1?`${Number.isInteger(e)?e:e.toFixed(1)}B`:`${Math.round(e*1e3)}M`,p={fast:`Runs fast`,well:`Runs well`,tight:`Tight`,no:`Won't fit`};function m(e){let[t,r]=(0,n.useState)(()=>u()?e:0),i=(0,n.useRef)(u()?e:0);return(0,n.useEffect)(()=>{if(u()){i.current=e,r(e);return}let t=performance.now(),n=i.current,a=0,o=s=>{let c=Math.min(1,(s-t)/520),l=1-(1-c)**3,u=n+(e-n)*l;i.current=u,r(u),c<1&&(a=requestAnimationFrame(o))};return a=requestAnimationFrame(o),()=>cancelAnimationFrame(a)},[e]),t}function h({value:e,of:t}){let n=m(e);return n>=1e3==t>=1e3?(0,r.jsx)(r.Fragment,{children:n>=1e3?d(n).replace(` TB`,``):n>=100?Math.round(n):n.toFixed(1)}):(0,r.jsx)(r.Fragment,{children:d(n)})}function g(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`rect`,{x:`3.5`,y:`3.5`,width:`9`,height:`9`,rx:`2`}),(0,r.jsx)(`rect`,{x:`6`,y:`6`,width:`4`,height:`4`,rx:`0.8`}),(0,r.jsx)(`path`,{d:`M6 1.5v2M10 1.5v2M6 12.5v2M10 12.5v2M1.5 6h2M1.5 10h2M12.5 6h2M12.5 10h2`,strokeLinecap:`round`})]})}function _(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M8 1.8 13.5 4.9v6.2L8 14.2 2.5 11.1V4.9L8 1.8Z`}),(0,r.jsx)(`path`,{d:`M2.7 5 8 8l5.3-3M8 8v6`})]})}function v({models:e,machine:t,quants:a=i,quant:u,onQuantChange:m,title:v=`Model fit`,className:C}){let w=a.length?a:i,[T,E]=(0,n.useState)(w[0].id),D=w.find(e=>e.id===(u??T))??w[0],O=e=>{u===void 0&&E(e),m?.(e)},k=Math.max(0,l(t.total)),A=Math.max(0,Math.min(l(t.free,k),k||1/0)),j=Math.max(.1,A),M=e.filter((t,n)=>e.findIndex(e=>e.id===t.id)===n),N=e=>{let t=e.sizes?.[D.id];return typeof t==`number`&&Number.isFinite(t)&&t>0?t:Math.max(.1,Math.max(0,l(e.params))*D.bits/8+o)},P=e=>e<=j*s?`fast`:e<=j*c?`well`:e<=j?`tight`:`no`,F=M.map(e=>({m:e,n:N(e),f:P(N(e))})),I=F.filter(e=>e.f!==`no`).length,L=e=>{let t=w.findIndex(e=>e.id===D.id),n=e.key===`ArrowRight`||e.key===`ArrowDown`?1:e.key===`ArrowLeft`||e.key===`ArrowUp`?-1:0;if(!n&&e.key!==`Home`&&e.key!==`End`)return;e.preventDefault();let r=getComputedStyle(e.currentTarget).direction===`rtl`,i=e.key===`Home`?0:e.key===`End`?w.length-1:(t+(r&&(e.key===`ArrowLeft`||e.key===`ArrowRight`)?-n:n)+w.length)%w.length;O(w[i].id),e.currentTarget.children[i]?.focus()},R=j/.62,z=e=>Math.min(100,e/R*100);return(0,r.jsxs)(`section`,{className:[`ui-mfitc`,C].filter(Boolean).join(` `),"aria-label":v,style:{"--ui-mfitc-free":`${z(j)}%`},children:[(0,r.jsx)(`style`,{href:`ui-model-fit-clean`,precedence:`default`,children:S}),(0,r.jsxs)(`div`,{className:`ui-mfitc__head`,children:[(0,r.jsx)(`span`,{className:`ui-mfitc__chip`,"aria-hidden":`true`,children:t.icon??(0,r.jsx)(g,{})}),(0,r.jsxs)(`span`,{className:`ui-mfitc__who`,children:[(0,r.jsx)(`span`,{className:`ui-mfitc__name`,dir:`auto`,children:[t.name||`This machine`,t.detail].filter(Boolean).join(` `)}),k?(0,r.jsxs)(`span`,{className:`ui-mfitc__role`,dir:`auto`,children:[d(k),` memory`]}):null]}),(0,r.jsx)(`div`,{className:`ui-mfitc__seg-ctl`,role:`radiogroup`,"aria-label":`Quantization`,onKeyDown:L,children:w.map(e=>(0,r.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":e.id===D.id,tabIndex:e.id===D.id?0:-1,className:`ui-mfitc__opt`,onClick:()=>O(e.id),children:e.label},e.id))})]}),F.length?(0,r.jsx)(`ul`,{className:`ui-mfitc__grid`,children:F.map(({m:e,n:t,f:n},i)=>(0,r.jsxs)(`li`,{className:`ui-mfitc__cell`,"data-fit":n,style:{"--i":i},children:[(0,r.jsxs)(`span`,{className:`ui-mfitc__top`,children:[(0,r.jsx)(`span`,{className:`ui-mfitc__logo`,"aria-hidden":`true`,children:e.icon??(0,r.jsx)(_,{})}),(0,r.jsx)(`span`,{className:`ui-mfitc__mname`,dir:`auto`,title:[e.name,f(Math.max(0,l(e.params))),e.context].filter(Boolean).join(` · `),children:e.name||`Unnamed model`}),(0,r.jsx)(y,{share:t/j}),(0,r.jsxs)(`span`,{className:`ui-mfitc__gb`,dir:`ltr`,children:[(0,r.jsx)(`b`,{children:(0,r.jsx)(h,{value:t,of:A})}),(0,r.jsxs)(`span`,{className:`ui-mfitc__of`,children:[` / `,d(A)]})]})]}),(0,r.jsx)(`span`,{className:`ui-mfitc__track`,"aria-hidden":`true`,children:(0,r.jsx)(`span`,{className:`ui-mfitc__bar`,style:{"--w":`${z(t)}%`,"--cut":`${Math.min(100,z(j)/z(t)*100)}%`},"data-over":t>R||void 0})}),(0,r.jsx)(`span`,{className:`ui-mfitc__sr`,children:`, ${f(Math.max(0,l(e.params)))}, needs ${d(t)} of ${d(A)} free at ${D.label} – ${p[n]}`})]},e.id))}):(0,r.jsx)(`p`,{className:`ui-mfitc__empty`,children:`No models yet`}),(0,r.jsxs)(`p`,{className:`ui-mfitc__sum`,hidden:!F.length,children:[(0,r.jsxs)(`span`,{className:`ui-mfitc__sum-k`,children:[(0,r.jsx)(b,{}),(0,r.jsxs)(`span`,{dir:`auto`,children:[I,` of `,F.length,` fit at `,D.label]})]}),(0,r.jsxs)(`span`,{className:`ui-mfitc__sum-v`,children:[(0,r.jsx)(x,{}),(0,r.jsxs)(`span`,{dir:`auto`,children:[d(A),` free`]})]})]})]})}function y({share:e}){let t=e>1?4:Math.max(1,Math.ceil(Math.max(0,e)*4-.001));return(0,r.jsx)(`span`,{className:`ui-mfitc__meter`,"aria-hidden":`true`,children:[0,1,2,3].map(e=>(0,r.jsx)(`i`,{"data-on":e<t||void 0},e))})}function b(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.25`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M8 2.2 14 5.2 8 8.2 2 5.2 8 2.2Z`}),(0,r.jsx)(`path`,{d:`m2 8 6 3 6-3M2 10.8l6 3 6-3`,strokeLinecap:`round`})]})}function x(){return(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.25`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`rect`,{x:`1.8`,y:`4.2`,width:`12.4`,height:`6.3`,rx:`1.2`}),(0,r.jsx)(`path`,{d:`M4.6 10.5v2.1M7 10.5v2.1M9.4 10.5v2.1M11.8 10.5v2.1M5 6.6v1.5M8 6.6v1.5M11 6.6v1.5`,strokeLinecap:`round`})]})}var S=`
.ui-mfitc {
  --ui-mfitc-card: var(--oz-surface, #ffffff);
  --ui-mfitc-strong: var(--oz-ink, #000000);
  --ui-mfitc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-mfitc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-mfitc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-mfitc-line: var(--oz-border, rgba(0, 0, 0, 0.06));
  --ui-mfitc-track: rgba(0, 0, 0, 0.04);
  --ui-mfitc-well: rgba(0, 0, 0, 0.04);
  --ui-mfitc-mark: rgba(0, 0, 0, 0.35);
  --ui-mfitc-green: var(--oz-green, #5fc88a);
  --ui-mfitc-amber: var(--oz-amber, #e8b000);
  --ui-mfitc-red: var(--oz-red, #f04438);
  --ui-mfitc-blue: var(--oz-blue, #0190fe);
  --ui-mfitc-focus: rgba(0, 96, 226, 0.7);
  --ui-mfitc-shadow: 0 0 0 0.5px var(--oz-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-mfitc-ease: ${a};
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  width: 100%;
  padding: 16px;
  border-radius: calc(var(--oz-radius-lg, 10px) + 4px);
  background: var(--oz-surface, var(--ui-mfitc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-mfitc-shadow));
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-mfitc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  font-variant-numeric: tabular-nums;
  container: ui-mfitc / inline-size;
}
.ui-mfitc *, .ui-mfitc *::before, .ui-mfitc *::after { box-sizing: border-box; }
.ui-mfitc svg { display: block; flex: none; }
.ui-mfitc p { margin: 0; }
.ui-mfitc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.ui-mfitc [data-fit="fast"] { --k: var(--ui-mfitc-green); }
.ui-mfitc [data-fit="well"] { --k: var(--ui-mfitc-blue); }
.ui-mfitc [data-fit="tight"] { --k: var(--ui-mfitc-amber); }
.ui-mfitc [data-fit="no"] { --k: var(--ui-mfitc-red); }

/* ----- The machine and the quantization ----- */
.ui-mfitc__head { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-mfitc__chip { display: grid; flex: none; place-items: center; width: 30px; height: 30px; border-radius: 8px; background: var(--ui-mfitc-card); box-shadow: var(--ui-mfitc-shadow); color: var(--ui-mfitc-ink); }
.ui-mfitc__chip > svg { width: 16px; height: 16px; }
.ui-mfitc__who { display: grid; flex: 1; min-width: 0; }
.ui-mfitc__name { min-width: 0; overflow: hidden; color: var(--ui-mfitc-strong); font-weight: 500; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mfitc__role { min-width: 0; overflow: hidden; color: var(--ui-mfitc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mfitc__seg-ctl { display: flex; flex: none; gap: 2px; padding: 2px; border-radius: 8px; background: var(--ui-mfitc-well); }
.ui-mfitc__opt { min-width: 34px; height: 24px; margin: 0; padding: 0 7px; border: 0; border-radius: 6px; background: none; font: inherit; font-size: 12px; font-weight: 500; color: var(--ui-mfitc-muted); cursor: pointer; transition: background-color 180ms ease, color 180ms ease, box-shadow 180ms ease; }
.ui-mfitc__opt:hover { color: var(--ui-mfitc-ink); }
.ui-mfitc__opt[aria-checked="true"] { background: var(--ui-mfitc-card); color: var(--ui-mfitc-ink); box-shadow: var(--ui-mfitc-shadow); }
.ui-mfitc__opt:focus-visible { outline: 2px solid var(--ui-mfitc-focus); outline-offset: -2px; }

/* ----- The models: two columns, a bar under each ----- */
.ui-mfitc__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 28px; margin: 12px 0; padding: 0; list-style: none; }
.ui-mfitc__cell { display: grid; gap: 8px; min-width: 0; animation: ui-mfitc-in 480ms var(--ui-mfitc-ease) calc(var(--i, 0) * 60ms) both; }
.ui-mfitc__cell .ui-mfitc__bar { animation: ui-mfitc-grow 900ms var(--ui-mfitc-ease) calc(120ms + var(--i, 0) * 60ms) both; }
.ui-mfitc__head, .ui-mfitc__sum { animation: ui-mfitc-in 480ms var(--ui-mfitc-ease) both; }
.ui-mfitc__sum { animation-delay: 360ms; }
.ui-mfitc__top { display: flex; align-items: center; gap: 7px; min-width: 0; height: 22px; }
.ui-mfitc__logo { display: grid; flex: none; place-items: center; width: 22px; height: 22px; border-radius: 6px; background: var(--ui-mfitc-card); box-shadow: var(--ui-mfitc-shadow); color: var(--ui-mfitc-muted); }
.ui-mfitc__logo > svg, .ui-mfitc__logo > img { width: 13px; height: 13px; }
.ui-mfitc__mname { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-mfitc-strong); font-weight: 500; }
.ui-mfitc__meter { display: inline-flex; flex: none; align-items: flex-end; gap: 1.5px; height: 9px; padding: 0 1px; }
.ui-mfitc__meter i { width: 2.5px; border-radius: 0.75px; background: color-mix(in srgb, var(--ui-mfitc-strong) 14%, transparent); transition: background-color 300ms ease; }
.ui-mfitc__meter i:nth-child(1) { height: 40%; }
.ui-mfitc__meter i:nth-child(2) { height: 60%; }
.ui-mfitc__meter i:nth-child(3) { height: 80%; }
.ui-mfitc__meter i:nth-child(4) { height: 100%; }
.ui-mfitc__meter i[data-on] { background: var(--k); }
.ui-mfitc__gb { flex: none; margin-left: auto; color: var(--ui-mfitc-muted); white-space: nowrap; }
.ui-mfitc__gb b { color: var(--ui-mfitc-strong); font-weight: 500; }

/* The bar: full fill in its fit's color; past the free mark a red bar turns lighter */
.ui-mfitc__track { position: relative; height: 6px; border-radius: 3px; background: var(--ui-mfitc-track); }
.ui-mfitc__bar { position: absolute; inset: 0 auto 0 0; width: var(--w); border-radius: 3px; background: var(--k); transition: width 560ms var(--ui-mfitc-ease), background-color 300ms ease; }
.ui-mfitc__cell[data-fit="no"] .ui-mfitc__bar { background: linear-gradient(90deg, var(--k) 0 var(--cut), color-mix(in srgb, var(--k) 40%, transparent) var(--cut)); }
.ui-mfitc__bar[data-over] { border-top-right-radius: 0; border-bottom-right-radius: 0; -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 24px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 24px), transparent); }
.ui-mfitc__track::after { content: ""; position: absolute; top: -3px; bottom: -3px; left: var(--ui-mfitc-free); z-index: 1; width: 0; border-left: 1px dashed var(--ui-mfitc-mark); pointer-events: none; }

/* ----- What fits, in a quiet well ----- */
.ui-mfitc__sum { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; padding: 9px 12px; border-radius: 8px; background: var(--ui-mfitc-well); }
.ui-mfitc__sum-k { display: flex; align-items: center; gap: 8px; min-width: 0; color: var(--ui-mfitc-ink); }
.ui-mfitc__sum-k > span { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-mfitc__sum-v { display: flex; flex: none; align-items: center; gap: 6px; color: var(--ui-mfitc-muted); }
.ui-mfitc__sum svg { width: 15px; height: 15px; color: var(--ui-mfitc-muted); }
.ui-mfitc__empty { display: flex; align-items: center; justify-content: center; height: 64px; color: var(--ui-mfitc-muted); }

/* Narrow: one column, the switch under the machine */
@container ui-mfitc (max-width: 420px) {
  .ui-mfitc__grid { grid-template-columns: minmax(0, 1fr); gap: 14px; }
}
@container ui-mfitc (max-width: 340px) {
  .ui-mfitc__head { flex-wrap: wrap; row-gap: 12px; }
  .ui-mfitc__seg-ctl { flex: 1 0 100%; }
  .ui-mfitc__opt { flex: 1; }
}

/* Right to left: the bars grow from the right, the meter stays a rising signal */
.ui-mfitc__bar:dir(rtl) { inset: 0 0 0 auto; }
.ui-mfitc__cell[data-fit="no"] .ui-mfitc__bar:dir(rtl) { background: linear-gradient(270deg, var(--k) 0 var(--cut), color-mix(in srgb, var(--k) 40%, transparent) var(--cut)); }
.ui-mfitc__bar[data-over]:dir(rtl) { border-radius: 0 3px 3px 0; -webkit-mask-image: linear-gradient(270deg, #000 calc(100% - 24px), transparent); mask-image: linear-gradient(270deg, #000 calc(100% - 24px), transparent); }
.ui-mfitc__track:dir(rtl)::after { left: auto; right: var(--ui-mfitc-free); }
.ui-mfitc__cell .ui-mfitc__bar:dir(rtl) { animation-name: ui-mfitc-grow-rtl; }
.ui-mfitc__meter { direction: ltr; }
.ui-mfitc__sum[hidden] { display: none; }

@keyframes ui-mfitc-grow-rtl { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0 0 0 0); } }
@keyframes ui-mfitc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-mfitc-grow { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }

@media (prefers-reduced-motion: reduce) {
  .ui-mfitc__bar, .ui-mfitc__meter i, .ui-mfitc__opt { transition: none; }
  .ui-mfitc__cell, .ui-mfitc__cell .ui-mfitc__bar, .ui-mfitc__head, .ui-mfitc__sum { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mfitc {
  --ui-mfitc-card: var(--oz-surface, #1c1c1e);
  --ui-mfitc-strong: var(--oz-ink, #ffffff);
  --ui-mfitc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-mfitc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-mfitc-muted: var(--oz-muted, rgba(255, 255, 255, 0.46));
  --ui-mfitc-line: var(--oz-border, rgba(255, 255, 255, 0.08));
  --ui-mfitc-track: rgba(255, 255, 255, 0.05);
  --ui-mfitc-well: rgba(255, 255, 255, 0.06);
  --ui-mfitc-mark: rgba(255, 255, 255, 0.38);
  --ui-mfitc-green: var(--oz-green, #7dcf9f);
  --ui-mfitc-amber: var(--oz-amber, #e6c24d);
  --ui-mfitc-red: var(--oz-red, #ff6b5f);
  --ui-mfitc-focus: rgba(77, 141, 255, 0.8);
  --ui-mfitc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4);
}
`,C=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`#4D6BFE`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M23.748 4.651c-.254-.124-.364.113-.512.233-.051.04-.094.09-.137.137-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.155-.708-.311-.955-.65-.172-.24-.219-.509-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.094.172.187.129.323-.082.28-.18.553-.266.833-.055.179-.137.218-.328.14a5.5 5.5 0 0 1-1.737-1.179c-.857-.828-1.631-1.743-2.597-2.46a12 12 0 0 0-.689-.47c-.985-.957.13-1.743.387-1.836.27-.098.094-.433-.778-.428-.872.003-1.67.295-2.687.685a3 3 0 0 1-.465.136 9.6 9.6 0 0 0-2.883-.101c-1.885.21-3.39 1.1-4.497 2.622C.082 8.776-.231 10.854.152 13.02c.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.132-.284 4.994-1.86.47.234.962.328 1.78.398.629.058 1.235-.031 1.705-.129.735-.155.684-.836.418-.961-2.155-1.004-1.682-.595-2.112-.926 1.095-1.295 2.768-3.598 3.284-6.733.05-.346.115-.834.108-1.114-.004-.171.035-.238.23-.257a4.2 4.2 0 0 0 1.545-.475c1.397-.763 1.96-2.016 2.093-3.517.02-.23-.004-.467-.247-.588M11.58 18.168c-2.088-1.642-3.101-2.183-3.52-2.16-.39.024-.32.472-.234.763.09.288.207.487.371.74.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.168-1.361-.801-2.5-1.86-3.301-3.306-.775-1.393-1.225-2.888-1.299-4.482-.02-.385.094-.522.477-.592a4.7 4.7 0 0 1 1.53-.038c2.131.311 3.946 1.264 5.467 2.774.868.86 1.525 1.887 2.202 2.89.72 1.066 1.494 2.082 2.48 2.915.348.291.626.513.892.677-.802.09-2.14.109-3.055-.615zm1.001-6.44a.306.306 0 0 1 .415-.287.3.3 0 0 1 .113.074.3.3 0 0 1 .086.214c0 .17-.136.307-.308.307a.303.303 0 0 1-.306-.307m3.11 1.596c-.2.081-.4.151-.591.16a1.25 1.25 0 0 1-.798-.254c-.274-.23-.47-.358-.551-.758a1.7 1.7 0 0 1 .015-.588c.07-.327-.007-.537-.238-.727-.188-.156-.426-.199-.689-.199a.6.6 0 0 1-.254-.078.253.253 0 0 1-.114-.358 1 1 0 0 1 .192-.21c.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.392.451.462.576.685.915.176.264.336.536.446.848.066.194-.02.353-.25.45`})}),w=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`#6950EF`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M23.919 14.545 20.817 9.17l1.47-2.544a.56.56 0 0 0 0-.566l-1.633-2.83a.57.57 0 0 0-.49-.283h-6.207L12.487.402a.57.57 0 0 0-.49-.284H8.732a.56.56 0 0 0-.49.284L5.139 5.775h-2.94a.56.56 0 0 0-.49.284L.077 8.887a.56.56 0 0 0 0 .567L3.18 14.83l-1.47 2.545a.56.56 0 0 0 0 .566l1.634 2.83a.57.57 0 0 0 .49.283h6.205l1.47 2.545a.57.57 0 0 0 .49.284h3.266a.57.57 0 0 0 .49-.284l3.104-5.375h2.94a.57.57 0 0 0 .49-.283l1.634-2.828a.55.55 0 0 0-.004-.568M8.733.686l1.634 2.828-1.634 2.828H21.8L20.164 9.17H7.425L5.63 6.06Zm1.306 19.801-6.205-.002 1.634-2.83h3.265L2.201 6.344h3.267q3.182 5.517 6.367 11.032zm10.124-5.66L18.53 12l-6.532 11.315-1.634-2.83c2.129-3.673 4.25-7.351 6.373-11.028h3.592l3.102 5.374z`})}),T=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`#0467DF`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z`})}),E=`M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z`;function D(){let e=`mfit-ms`+(0,n.useId)().replace(/[^a-zA-Z0-9_-]/g,``);return(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,r.jsx)(`defs`,{children:(0,r.jsxs)(`linearGradient`,{id:e,x1:`0`,y1:`3.4`,x2:`0`,y2:`20.6`,gradientUnits:`userSpaceOnUse`,children:[(0,r.jsx)(`stop`,{offset:`0.2`,stopColor:`#ffd800`}),(0,r.jsx)(`stop`,{offset:`0.2`,stopColor:`#ffaf00`}),(0,r.jsx)(`stop`,{offset:`0.4`,stopColor:`#ffaf00`}),(0,r.jsx)(`stop`,{offset:`0.4`,stopColor:`#ff8205`}),(0,r.jsx)(`stop`,{offset:`0.6`,stopColor:`#ff8205`}),(0,r.jsx)(`stop`,{offset:`0.6`,stopColor:`#fa500f`}),(0,r.jsx)(`stop`,{offset:`0.8`,stopColor:`#fa500f`}),(0,r.jsx)(`stop`,{offset:`0.8`,stopColor:`#e10500`})]})}),(0,r.jsx)(`path`,{d:E,fill:`url(#${e})`})]})}var O=`M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81`;function k(){let e=`mfit-gm`+(0,n.useId)().replace(/[^a-zA-Z0-9_-]/g,``);return(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,r.jsx)(`defs`,{children:(0,r.jsxs)(`linearGradient`,{id:e,x1:`0`,y1:`24`,x2:`24`,y2:`0`,gradientUnits:`userSpaceOnUse`,children:[(0,r.jsx)(`stop`,{stopColor:`#1C7DFF`}),(0,r.jsx)(`stop`,{offset:`0.52`,stopColor:`#1C69FF`}),(0,r.jsx)(`stop`,{offset:`1`,stopColor:`#B04DFF`})]})}),(0,r.jsx)(`path`,{d:O,fill:`url(#${e})`})]})}var A=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701`})}),j=[{id:`llama-8b`,name:`Llama 3.1`,params:8,context:`128K`,icon:(0,r.jsx)(T,{})},{id:`qwen-14b`,name:`Qwen 2.5`,params:14,context:`128K`,icon:(0,r.jsx)(w,{})},{id:`mistral-24b`,name:`Mistral Small 3`,params:24,context:`32K`,icon:(0,r.jsx)(D,{})},{id:`gemma-27b`,name:`Gemma 2`,params:27,context:`8K`,icon:(0,r.jsx)(k,{})},{id:`deepseek-32b`,name:`DeepSeek R1`,params:32,context:`128K`,icon:(0,r.jsx)(C,{})},{id:`llama-70b`,name:`Llama 3.3`,params:70,context:`128K`,icon:(0,r.jsx)(T,{})}],M=[`q4`,`q8`,`f16`,`q8`];function N(){let[e,t]=(0,n.useState)(`q4`),i=(0,n.useRef)(!0),a=(0,n.useRef)(!1);return(0,n.useEffect)(()=>{let e=0,n=setInterval(()=>{if(!i.current)return clearInterval(n);a.current||(e=(e+1)%M.length,t(M[e]))},2600);return()=>clearInterval(n)},[]),(0,r.jsx)(`div`,{className:`mfit-demo`,onPointerEnter:()=>a.current=!0,onPointerLeave:()=>a.current=!1,onFocus:()=>a.current=!0,onBlur:()=>a.current=!1,children:(0,r.jsx)(v,{models:j,machine:{name:`MacBook Pro`,detail:`M3 Max`,total:36,free:28,icon:(0,r.jsx)(A,{})},quant:e,onQuantChange:e=>{i.current=!1,t(e)}})})}export{N as default};
