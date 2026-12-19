// Original reference demo, including sample data. Not a library export.
import './FeedbackMemory.css';
import * as original_e from 'react'; const e = () => original_e;import * as original_t from 'react/jsx-runtime'; const t = () => original_t;/* empty css             */var n=e(),r=t(),i=[0,120,240,120,240,360,240,360,480],a=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let n=t>>e%26&63,r=[0,1,2].flatMap(e=>{let t=n>>e*2&1;return[t,n>>e*2+1&1,t]});if(r.filter(Boolean).length>=5)return r;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function o({id:e,busy:t,person:n}){let o=n?[1,1,1,1,1,1,1,1,1]:a(e);return(0,r.jsx)(`span`,{className:`ui-fbmc__mark`,"data-person":n||void 0,"data-busy":t||void 0,"aria-hidden":`true`,children:o.map((e,t)=>(0,r.jsx)(`i`,{"data-on":e?``:void 0,style:{animationDelay:`${i[t]}ms`}},t))})}var s=[`#2f7ff0`,`#8b5cf6`,`#e5488e`,`#f08c2e`,`#14a39a`],c=5,l=60,u={format:e=>new Intl.NumberFormat(`en`,e>=1e4?{notation:`compact`,maximumFractionDigits:1}:{}).format(e)},d=8,ee=6,f=.4,p=10,m=560,h=380,te=typeof window>`u`?n.useEffect:n.useLayoutEffect,g=e=>e&&(typeof window>`u`||window.CSS?.supports(`color`,e))?e:void 0;function ne(e,t=380){let[r,i]=(0,n.useState)(e),a=(0,n.useRef)(e);return(0,n.useEffect)(()=>{let n=a.current;if(n===e)return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){a.current=e,i(e);return}let r=performance.now(),o=0,s=c=>{let l=Math.min(1,(c-r)/t);a.current=n+(e-n)*(1-(1-l)**4),i(a.current),l<1&&(o=requestAnimationFrame(s))};return o=requestAnimationFrame(s),()=>cancelAnimationFrame(o)},[e,t]),r}function _(e,t=380){let[,r]=(0,n.useState)(0),i=(0,n.useRef)({...e}),a=Object.entries(e).map(([e,t])=>`${e}:${t}`).join(`|`);return(0,n.useEffect)(()=>{let n={};for(let t of Object.keys(e))n[t]=i.current[t]??e[t];if(i.current={...n},!Object.keys(e).some(t=>n[t]!==e[t]))return;if(typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){i.current={...e},r(e=>e+1);return}let a=performance.now(),o=0,s=c=>{let l=Math.min(1,(c-a)/t),u=1-(1-l)**4,d={};for(let t of Object.keys(e))d[t]=n[t]+(e[t]-n[t])*u;i.current=d,r(e=>e+1),l<1&&(o=requestAnimationFrame(s))};return o=requestAnimationFrame(s),()=>cancelAnimationFrame(o)},[a,t]),t=>i.current[t]??e[t]??0}function re({d:e}){let t=f/p;return(0,r.jsx)(`g`,{className:`ui-fbmc__spark`,children:Array.from({length:p},(n,i)=>(0,r.jsx)(`path`,{d:e,pathLength:1,style:{strokeDasharray:`${t} 3`,strokeOpacity:1-i/p,"--a":`${t*(i+1)}`,"--b":`${t*(i+1)-1-f}`}},i))})}function v({feedback:e,rules:t,onKeep:i,onForget:a,agent:f={id:`writer`,name:`Writer`},title:p=`Feedback memory`,limit:m=8,className:h}){let[v,y]=(0,n.useState)({}),b=e.filter((t,n)=>e.findIndex(e=>e.id===t.id)===n),x=Number.isFinite(m)?Math.max(1,Math.floor(m)):8,S=b.slice(-x),C=b.length-S.length,w=t.filter((e,n)=>t.findIndex(t=>t.id===e.id)===n).filter(e=>v[e.id]!==`gone`).map(e=>v[e.id]===`kept`?{...e,state:`kept`}:e),T=e=>{let t=w.findIndex(t=>t.id===e);return g(w[t]?.color)??s[Math.max(0,t)%s.length]},E=e=>e.rule&&w.some(t=>t.id===e.rule)?e.rule:void 0,D=S.filter(e=>e.rule===void 0),O=w.filter(e=>e.state===`new`),k=g(f.color),A=f.id||`agent`,j=e=>Math.max(0,e*68-d),M=Math.max(l,j(S.length),j(w.length)),N=ne(M),P=(M-j(S.length))/2,F=(M-j(w.length))/2,I={};S.forEach((e,t)=>I[e.id]=P+t*68+l/2);let L={};w.forEach((e,t)=>L[e.id]=F+t*68+l/2);let R=_(I),z=_(L),B=(e,t)=>Math.abs(e-t)<.05?void 0:`translateY(${(e-t).toFixed(2)}px)`,V=(0,n.useRef)(null),[H,ae]=(0,n.useState)(120);te(()=>{let e=V.current;if(!e)return;let t=()=>ae(Math.max(24,Math.round(e.clientWidth||e.getBoundingClientRect().width)));t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let U=(0,n.useRef)(new Map),W=(0,n.useRef)(new Map),G=(0,n.useRef)(new Map),K=(0,n.useRef)(!1);(0,n.useEffect)(()=>{K.current=!0},[]);let[,oe]=(0,n.useState)(0),q=typeof performance>`u`?0:performance.now(),J=(e,t)=>{let n=(H/2).toFixed(1);return`M0 ${e.toFixed(1)}C${n} ${e.toFixed(1)} ${n} ${t.toFixed(1)} ${H} ${t.toFixed(1)}`},Y=S.flatMap(e=>{let t=E(e);if(!t)return[];let n=S.filter(e=>E(e)===t),r=n.indexOf(e),i=`${e.id}>${t}`;U.current.has(i)||U.current.set(i,K.current?q:-1e9),W.current.delete(i);let a=R(e.id),o=z(t)+(r-(n.length-1)/2)*ee;return G.current.set(i,{y0:a,y1:o,tone:T(t)}),[{f:e,r:t,key:i,d:J(a,o),fresh:q-U.current.get(i)<910}]});for(let e of U.current.keys())if(!Y.some(t=>t.key===e)){U.current.delete(e);let t=G.current.get(e);t&&K.current&&W.current.set(e,{...t,at:q}),G.current.delete(e)}let X=[...W.current.entries()].filter(([,e])=>q-e.at<460),Z=(0,n.useRef)(new Map),Q=(0,n.useRef)(new Map);for(let[e,t]of Z.current)w.some(t=>t.id===e)||(K.current&&Q.current.set(e,{...t,at:q}),Z.current.delete(e));for(let e of w)Q.current.delete(e.id),Z.current.set(e.id,{rule:e,y:z(e.id),tone:T(e.id)});for(let[e,t]of Q.current)q-t.at>=460&&Q.current.delete(e);let $=[...Q.current.entries()];for(let[e,t]of W.current)q-t.at>=460&&W.current.delete(e);(0,n.useEffect)(()=>{if(!Y.some(e=>e.fresh)&&!X.length&&!$.length)return;let e=setTimeout(()=>oe(e=>e+1),960);return()=>clearTimeout(e)});let se=e=>i?i(e):y(t=>({...t,[e]:`kept`})),ce=e=>a?a(e):y(t=>({...t,[e]:`gone`})),le=w.length-O.length,ue=D.length?`Learning from ${D.length} ${D.length===1?`correction`:`corrections`}`:`${le} ${le===1?`rule`:`rules`} kept`;return(0,r.jsxs)(`section`,{className:[`ui-fbmc`,h].filter(Boolean).join(` `),"aria-label":p,style:k?{"--ui-fbmc-a":k}:void 0,children:[(0,r.jsx)(`style`,{href:`ui-feedback-memory-clean`,precedence:`default`,children:ie}),(0,r.jsxs)(`span`,{className:`ui-fbmc__sr`,role:`status`,children:[ue,O.length?`, ${O.length} new to review`:``]}),!S.length&&!w.length?(0,r.jsx)(`p`,{className:`ui-fbmc__empty`,children:`No feedback yet – corrections you give the agent show up here`}):(0,r.jsxs)(`div`,{className:`ui-fbmc__board`,style:{"--ui-fbmc-h":`${N}px`},children:[(0,r.jsxs)(`span`,{className:`ui-fbmc__label`,"aria-hidden":`true`,children:[`Your feedback`,C?(0,r.jsxs)(`span`,{className:`ui-fbmc__earlier`,children:[`+`,C,` earlier`]}):null]}),(0,r.jsxs)(`span`,{className:`ui-fbmc__label`,"data-side":`rules`,"aria-hidden":`true`,children:[(0,r.jsx)(o,{id:A,busy:D.length>0}),(0,r.jsx)(`span`,{className:`ui-fbmc__say`,"data-busy":D.length>0||void 0,children:D.length?`${f.name||`Agent`} is learning`:`What ${f.name||`it`} learned`},D.length?`busy`:`rest`),(0,r.jsxs)(`span`,{className:`ui-fbmc__badge`,"aria-hidden":`true`,"data-show":O.length>0||void 0,children:[O.length||1,` new`]})]}),(0,r.jsx)(`ul`,{className:`ui-fbmc__feedback`,"aria-label":`Your feedback`,style:{paddingTop:P},children:S.map(e=>{let t=E(e),n=w.find(e=>e.id===t)?.text;return(0,r.jsxs)(`li`,{className:`ui-fbmc__note`,"data-learning":e.rule===void 0||void 0,"data-dropped":e.rule!==void 0&&!t||void 0,style:{...t?{"--ui-fbmc-tone":T(t)}:{},transform:B(R(e.id),I[e.id])},children:[(0,r.jsxs)(`span`,{className:`ui-fbmc__who`,children:[(0,r.jsx)(o,{id:`person`,person:!0}),(0,r.jsx)(`span`,{className:`ui-fbmc__author`,dir:`auto`,children:e.author||`You`}),e.source?(0,r.jsxs)(`span`,{className:`ui-fbmc__where`,children:[e.source.icon?(0,r.jsx)(`span`,{className:`ui-fbmc__icon`,"aria-hidden":`true`,children:e.source.icon}):null,(0,r.jsx)(`span`,{dir:`auto`,children:e.source.label})]}):null,e.at?(0,r.jsx)(`span`,{className:`ui-fbmc__at`,title:e.at,children:e.at}):null]}),(0,r.jsx)(`span`,{className:`ui-fbmc__quote`,dir:`auto`,title:e.text,children:e.text||`—`}),(0,r.jsx)(`span`,{className:`ui-fbmc__sr`,children:e.rule===void 0?`, still learning from it`:n?`, became the rule: ${n}`:`, not kept`}),(0,r.jsx)(`span`,{className:`ui-fbmc__port`,"aria-hidden":`true`})]},e.id)})}),(0,r.jsxs)(`svg`,{ref:V,className:`ui-fbmc__lines`,viewBox:`0 0 ${H} ${N}`,"aria-hidden":`true`,children:[X.map(([e,t])=>(0,r.jsx)(`path`,{className:`ui-fbmc__line`,"data-gone":``,d:J(t.y0,t.y1),pathLength:1,style:{"--ui-fbmc-tone":t.tone}},`gone:${e}`)),Y.map(e=>(0,r.jsx)(`path`,{className:`ui-fbmc__line`,"data-new":e.fresh||void 0,d:e.d,pathLength:1,style:{"--ui-fbmc-tone":T(e.r)}},e.key)),Y.map(e=>e.fresh?(0,r.jsx)(`g`,{style:{"--ui-fbmc-tone":T(e.r)},children:(0,r.jsx)(re,{d:e.d})},`spark:${e.key}`):null)]}),(0,r.jsxs)(`ol`,{className:`ui-fbmc__rules`,"aria-label":`What it learned`,style:{paddingTop:F},children:[w.map(e=>{let t=b.filter(t=>E(t)===e.id),n=S.some(t=>E(t)===e.id),i=e.state===`new`,a=Number.isFinite(e.used)?Math.max(0,Math.floor(e.used)):0,o=Y.some(t=>t.r===e.id&&t.fresh);return(0,r.jsxs)(`li`,{className:`ui-fbmc__rule`,"data-new":i||void 0,"data-hit":o||void 0,style:{"--ui-fbmc-tone":T(e.id),transform:B(z(e.id),L[e.id])},children:[n?(0,r.jsx)(`span`,{className:`ui-fbmc__inlet`,"aria-hidden":`true`}):null,(0,r.jsxs)(`span`,{className:`ui-fbmc__text`,dir:`auto`,title:e.text,children:[(0,r.jsx)(`span`,{children:e.text||`Untitled rule`}),(0,r.jsx)(`span`,{className:`ui-fbmc__strength`,"aria-hidden":`true`,children:Array.from({length:c},(e,n)=>(0,r.jsx)(`i`,{style:{"--s":`${60+n*10}%`},"data-on":n<t.length||void 0,"data-new":o&&n===t.length-1||void 0},n))})]}),i?(0,r.jsxs)(`span`,{className:`ui-fbmc__ask`,children:[e.topic?(0,r.jsx)(`span`,{className:`ui-fbmc__topic`,dir:`auto`,title:e.topic,children:e.topic}):null,(0,r.jsx)(`span`,{className:`ui-fbmc__new`,children:`New`}),(0,r.jsx)(`button`,{type:`button`,className:`ui-fbmc__btn`,"data-tone":`keep`,onClick:()=>se(e.id),children:`Keep`}),(0,r.jsx)(`button`,{type:`button`,className:`ui-fbmc__btn`,onClick:()=>ce(e.id),children:`Forget`})]},`ask`):(0,r.jsxs)(`span`,{className:`ui-fbmc__meta`,children:[e.topic?(0,r.jsx)(`span`,{className:`ui-fbmc__topic`,dir:`auto`,title:e.topic,children:e.topic}):null,(0,r.jsxs)(`span`,{className:`ui-fbmc__count`,children:[t.length,` `,t.length===1?`correction`:`corrections`]},t.length),(0,r.jsxs)(`span`,{className:`ui-fbmc__used`,children:[(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M16.388 3l1.003.976c.448.436.672.654.593.839C17.906 5 17.59 5 16.955 5H9.976C5.57 5 2 8.358 2 12.5c0 1.6.533 3.083 1.441 4.3`}),(0,r.jsx)(`path`,{d:`M7.612 21l-1.003-.976c-.448-.436-.672-.654-.593-.839C6.094 19 6.41 19 7.045 19h6.979C18.43 19 22 15.642 22 11.5c0-1.6-.533-3.083-1.441-4.3`})]}),(0,r.jsx)(`span`,{children:a?`Used ${u.format(a)}×`:`Not used yet`})]})]},`meta`)]},e.id)}),$.map(([e,t])=>(0,r.jsxs)(`li`,{className:`ui-fbmc__rule`,"data-leaving":``,"aria-hidden":`true`,style:{"--ui-fbmc-tone":t.tone,top:t.y-l/2},children:[(0,r.jsx)(`span`,{className:`ui-fbmc__text`,children:(0,r.jsx)(`span`,{children:t.rule.text||`Untitled rule`})}),t.rule.topic?(0,r.jsx)(`span`,{className:`ui-fbmc__meta`,children:(0,r.jsx)(`span`,{className:`ui-fbmc__topic`,children:t.rule.topic})}):null]},`ghost:${e}`))]})]})]})}var ie=`
.ui-fbmc {
  --ui-fbmc-card: #ffffff;
  --ui-fbmc-agent: var(--ui-fbmc-a, rgba(0, 96, 226, 0.78));
  --ui-fbmc-strong: var(--oz-ink, #000000);
  --ui-fbmc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-fbmc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-fbmc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-fbmc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-fbmc-layer: #f7f7f8;
  --ui-fbmc-link: var(--ui-fbmc-a, #83c7fe);
  --ui-fbmc-head: var(--ui-fbmc-a, #0070d6);
  --ui-fbmc-wire: 60%;
  --ui-fbmc-off: rgba(0, 0, 0, 0.08);
  --ui-fbmc-blue-bg: color-mix(in srgb, var(--ui-fbmc-head) 11%, transparent);
  --ui-fbmc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-fbmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-fbmc-lift: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06), 0 4px 12px -4px rgba(0, 0, 0, 0.08);
  --ui-fbmc-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  --ui-fbmc-notes: 1fr;
  --ui-fbmc-rules: 1fr;
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  border-radius: calc(var(--oz-radius-lg, 10px) + 2px);
  background: var(--oz-surface, var(--ui-fbmc-card));
  box-shadow: var(--oz-shadow-card, var(--ui-fbmc-shadow));
  container: ui-fbmc / inline-size;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-fbmc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-fbmc *, .ui-fbmc *::before, .ui-fbmc *::after { box-sizing: border-box; }
.ui-fbmc__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.ui-fbmc__badge { height: 18px; flex: none; margin-left: auto; padding: 0 6px; border-radius: 5px; background: var(--ui-fbmc-blue-bg); color: var(--ui-fbmc-head); font-size: 11.5px; line-height: 18px; opacity: 0; transform: scale(0.85); filter: blur(2px); transition: opacity 260ms ease, transform 300ms var(--ui-fbmc-ease), filter 260ms ease; }
.ui-fbmc__badge[data-show] { opacity: 1; transform: none; filter: none; }

/* ----- The board: feedback left, rules right, the lines between ----- */
.ui-fbmc__empty { margin: 14px 16px 16px; padding: 18px; border-radius: 10px; background: var(--ui-fbmc-layer); color: var(--ui-fbmc-muted); text-align: center; }
.ui-fbmc__board { direction: ltr; display: grid; grid-template-columns: minmax(0, var(--ui-fbmc-notes)) minmax(40px, 92px) minmax(0, var(--ui-fbmc-rules)); grid-template-rows: auto var(--ui-fbmc-h); row-gap: 10px; margin: 16px; }
.ui-fbmc__label { display: flex; align-items: center; gap: 6px; min-width: 0; height: 18px; color: var(--ui-fbmc-muted); font-size: 12px; font-weight: 500; line-height: 16px; white-space: nowrap; }
.ui-fbmc__earlier { color: var(--ui-fbmc-faint); font-weight: 400; }
.ui-fbmc__say { min-width: 0; overflow: hidden; text-overflow: ellipsis; animation: ui-fbmc-fade 300ms ease both; }
.ui-fbmc__say[data-busy] {
  background: linear-gradient(90deg, var(--ui-fbmc-muted) 0 40%, var(--ui-fbmc-faint) 50%, var(--ui-fbmc-muted) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-fbmc-fade 300ms ease both, ui-fbmc-shine 1100ms linear infinite;
}
.ui-fbmc__label[data-side] { grid-column: 3; }
.ui-fbmc__feedback, .ui-fbmc__rules { display: grid; grid-auto-rows: ${l}px; align-content: start; gap: ${d}px; min-width: 0; margin: 0; padding: 0; list-style: none; }
.ui-fbmc__feedback { grid-column: 1; grid-row: 2; }
.ui-fbmc__rules { position: relative; grid-column: 3; grid-row: 2; }
.ui-fbmc__rule[data-leaving] { position: absolute; left: 0; right: 0; height: ${l}px; pointer-events: none; animation: ui-fbmc-out ${h}ms var(--ui-fbmc-ease) both; }
.ui-fbmc__lines { grid-column: 2; grid-row: 2; width: 100%; height: var(--ui-fbmc-h); overflow: visible; }

/* A piece of feedback: who said it and where, then what they said */
.ui-fbmc__note { position: relative; display: grid; align-content: center; gap: 2px; min-width: 0; padding: 0 12px; border-radius: 10px; background: var(--ui-fbmc-layer); outline: none; transition: opacity 240ms ease; animation: ui-fbmc-in 320ms var(--ui-fbmc-ease) both; }
.ui-fbmc__who { display: flex; align-items: center; gap: 6px; min-width: 0; font-size: 12px; line-height: 16px; white-space: nowrap; }
.ui-fbmc__author { flex: none; max-width: 45%; overflow: hidden; color: var(--ui-fbmc-ink); font-weight: 500; text-overflow: ellipsis; }
.ui-fbmc__where { display: inline-flex; align-items: center; gap: 4px; min-width: 0; overflow: hidden; color: var(--ui-fbmc-muted); }
.ui-fbmc__where > span:last-child { overflow: hidden; text-overflow: ellipsis; }
.ui-fbmc__icon { display: grid; flex: none; place-items: center; width: 12px; height: 12px; }
.ui-fbmc__icon > :is(svg, img) { display: block; width: 12px; height: 12px; object-fit: contain; }
.ui-fbmc__at { flex: 0 1 auto; min-width: 0; max-width: 40%; overflow: hidden; text-overflow: ellipsis; margin-left: auto; padding-left: 6px; color: var(--ui-fbmc-faint); font-variant-numeric: tabular-nums; }
.ui-fbmc__quote { min-width: 0; overflow: hidden; color: var(--ui-fbmc-ink); white-space: nowrap; text-overflow: ellipsis; }
.ui-fbmc__quote::before { content: "“"; }
.ui-fbmc__quote::after { content: "”"; }
/* Still learning from it: one light band sweeps over the words */
.ui-fbmc__note[data-learning] .ui-fbmc__quote {
  background: linear-gradient(90deg, var(--ui-fbmc-ink) 0 40%, var(--ui-fbmc-faint) 50%, var(--ui-fbmc-ink) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-fbmc-shine 1100ms linear infinite;
}
.ui-fbmc__note[data-dropped] .ui-fbmc__quote { color: var(--ui-fbmc-muted); text-decoration: line-through; text-decoration-color: var(--ui-fbmc-faint); }
.ui-fbmc__port { position: absolute; top: 50%; right: -3px; width: 6px; height: 6px; margin-top: -3px; border-radius: 50%; background: var(--ui-fbmc-tone, var(--ui-fbmc-link)); box-shadow: 0 0 0 1.5px var(--oz-surface, var(--ui-fbmc-card)); transition: background-color 240ms ease; }
/* Still learning: its dot sends out soft rings, looking for the rule it belongs to */
.ui-fbmc__note[data-learning] .ui-fbmc__port { background: var(--ui-fbmc-head); }
.ui-fbmc__note[data-learning] .ui-fbmc__port::before, .ui-fbmc__note[data-learning] .ui-fbmc__port::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--ui-fbmc-head); animation: ui-fbmc-ring 1800ms cubic-bezier(0.2, 0.6, 0.35, 1) infinite; }
.ui-fbmc__note[data-learning] .ui-fbmc__port::after { animation-delay: 900ms; }
.ui-fbmc__note[data-dropped] .ui-fbmc__port { background: var(--oz-surface, var(--ui-fbmc-card)); box-shadow: inset 0 0 0 1.25px var(--ui-fbmc-faint); }

/* The lines: light blue, one per piece of feedback – a new one draws in with a spark, a dropped one pulls back */
.ui-fbmc__line { fill: none; stroke: color-mix(in srgb, var(--ui-fbmc-tone) var(--ui-fbmc-wire), var(--oz-surface, var(--ui-fbmc-card))); stroke-width: 1.5; stroke-linecap: round; }
.ui-fbmc__line[data-new] { stroke-dasharray: 1 2; animation: ui-fbmc-draw ${m}ms cubic-bezier(0.65, 0, 0.35, 1) both; }
.ui-fbmc__line[data-gone] { stroke-dasharray: 1 2; animation: ui-fbmc-back ${h}ms cubic-bezier(0.55, 0, 0.75, 0.2) both; }
.ui-fbmc__spark { filter: blur(0.4px) drop-shadow(0 0 2.5px var(--ui-fbmc-tone)); }
.ui-fbmc__spark > path { fill: none; stroke: var(--ui-fbmc-tone); stroke-width: 2; stroke-linecap: round; stroke-dashoffset: var(--b); animation: ui-fbmc-spark 740ms cubic-bezier(0.65, 0, 0.35, 1) both; }

/* A rule: the agent's mark and the rule, then where it came from and how often it was used */
.ui-fbmc__rule { position: relative; display: grid; align-content: center; gap: 4px; min-width: 0; padding: 0 12px 0 14px; border-radius: 10px; background: var(--ui-fbmc-raise, var(--oz-surface, var(--ui-fbmc-card))); box-shadow: var(--ui-fbmc-shadow); transition: box-shadow 300ms ease; animation: ui-fbmc-in 320ms var(--ui-fbmc-ease) both; }
/* Just learned: lifted onto white, it asks to be kept */
.ui-fbmc__rule[data-new] { box-shadow: var(--ui-fbmc-lift); }
.ui-fbmc__rule[data-new] { animation: ui-fbmc-in 320ms var(--ui-fbmc-ease) ${Math.round(m*.7)}ms both; }
.ui-fbmc__inlet { position: absolute; top: 50%; left: -3px; width: 6px; height: 6px; margin-top: -3px; border-radius: 50%; background: var(--ui-fbmc-tone); box-shadow: 0 0 0 1.5px var(--oz-surface, var(--ui-fbmc-card)); }
.ui-fbmc__rule[data-hit] .ui-fbmc__inlet { animation: ui-fbmc-pop 260ms var(--ui-fbmc-ease) ${Math.round(m*.85)}ms both; }
/* A correction lands: the card glows once in the rule's color */
.ui-fbmc__rule[data-hit]::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--ui-fbmc-tone); opacity: 0; pointer-events: none; animation: ui-fbmc-glow 700ms ease-out ${Math.round(m*.85)}ms both; }
.ui-fbmc__text { display: flex; align-items: center; gap: 10px; min-width: 0; color: var(--ui-fbmc-ink); font-weight: 500; }
.ui-fbmc__text > span:first-child { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
/* How strong the rule is: five short bars, one more for every correction behind it */
.ui-fbmc__strength { display: flex; flex: none; align-items: flex-end; gap: 2px; height: 14px; }
.ui-fbmc__strength > i { width: 3px; height: 14px; border-radius: 1.5px; background: var(--ui-fbmc-off); transform-origin: bottom; transition: background-color 300ms ease; }
.ui-fbmc__strength > i[data-on] { background: color-mix(in srgb, var(--ui-fbmc-tone) var(--s), var(--oz-surface, var(--ui-fbmc-card))); }
.ui-fbmc__strength > i[data-new] { animation: ui-fbmc-bar 420ms var(--ui-fbmc-ease) ${Math.round(m*.85)}ms both; }
.ui-fbmc__topic { flex: 0 1 auto; min-width: 24px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; height: 18px; padding: 0 6px; border-radius: 5px; background: color-mix(in srgb, var(--ui-fbmc-tone) 14%, transparent); color: color-mix(in srgb, var(--ui-fbmc-tone) 80%, var(--ui-fbmc-strong)); font-size: 11.5px; font-weight: 500; line-height: 18px; }
.ui-fbmc__meta { animation: ui-fbmc-in 300ms var(--ui-fbmc-ease) both; display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; color: var(--ui-fbmc-muted); font-size: 12px; line-height: 18px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ui-fbmc__count { flex: none; }
/* How often it was used sits on the right, with a small repeat icon – like the details in Agent Consensus */
.ui-fbmc__used { display: inline-flex; flex: none; align-items: center; gap: 5px; margin-left: auto; padding-left: 8px; }
.ui-fbmc__used > svg { flex: none; color: var(--ui-fbmc-faint); }
.ui-fbmc__used > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-fbmc__count { animation: ui-fbmc-fade 300ms ease ${Math.round(m*.85)}ms both; }
.ui-fbmc__ask { display: flex; align-items: center; gap: 6px; animation: ui-fbmc-in 300ms var(--ui-fbmc-ease) both; }
.ui-fbmc__new { height: 18px; margin-right: auto; padding: 0 6px; border-radius: 5px; color: var(--ui-fbmc-muted); font-size: 12px; line-height: 18px; }
.ui-fbmc__btn { height: 22px; padding: 0 8px; border: 0; border-radius: 6px; background: var(--oz-surface, var(--ui-fbmc-card)); box-shadow: var(--ui-fbmc-shadow); color: var(--ui-fbmc-ink); font: inherit; font-size: 12px; font-weight: 500; line-height: 22px; cursor: pointer; transition: background-color 150ms ease; -webkit-tap-highlight-color: transparent; }
.ui-fbmc__btn:hover { background: color-mix(in srgb, var(--oz-surface, var(--ui-fbmc-card)), var(--ui-fbmc-strong) 4%); }
.ui-fbmc__btn[data-tone="keep"] { background: var(--ui-fbmc-strong); box-shadow: none; color: var(--oz-surface, var(--ui-fbmc-card)); }
.ui-fbmc__btn[data-tone="keep"]:hover { background: color-mix(in srgb, var(--ui-fbmc-strong) 85%, transparent); }
.ui-fbmc__btn:focus-visible { outline: 2px solid var(--ui-fbmc-focus); outline-offset: 2px; }

.ui-fbmc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-fbmc__mark > i { border-radius: 0.5px; background: var(--ui-fbmc-agent); opacity: 0; }
.ui-fbmc__mark[data-person] > i { background: var(--ui-fbmc-ink); }
.ui-fbmc__mark > i[data-on] { opacity: 1; }
.ui-fbmc__mark[data-busy] > i[data-on] { animation: ui-fbmc-twinkle 1200ms ease-in-out infinite; }
.ui-fbmc__who .ui-fbmc__mark { width: 12px; height: 12px; grid-template-columns: repeat(3, 2.5px); grid-auto-rows: 2.5px; gap: 1px; }

/* Narrow: no lines – the rules on top, the feedback under them */
@container ui-fbmc (max-width: 560px) {
  .ui-fbmc__board { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; }
  .ui-fbmc__lines, .ui-fbmc__port, .ui-fbmc__inlet { display: none; }
  .ui-fbmc__label, .ui-fbmc__label[data-side], .ui-fbmc__feedback, .ui-fbmc__rules { grid-column: 1; grid-row: auto; }
  .ui-fbmc__label[data-side] { order: -2; }
  .ui-fbmc__rules { order: -1; margin-bottom: 10px; }
  .ui-fbmc__feedback, .ui-fbmc__rules { padding-top: 0 !important; }
  .ui-fbmc__note, .ui-fbmc__rule { transform: none !important; }
  .ui-fbmc__rule[data-leaving] { display: none; }
}

@keyframes ui-fbmc-in { from { opacity: 0; filter: blur(4px); transform: translateY(4px); } }
@keyframes ui-fbmc-out { to { opacity: 0; filter: blur(4px); transform: scale(0.96); } }
@keyframes ui-fbmc-glow { 0% { opacity: 0; } 25% { opacity: 0.14; } 100% { opacity: 0; } }
@keyframes ui-fbmc-bar { 0% { transform: scaleY(0.2); background: var(--ui-fbmc-off); } 70% { transform: scaleY(1.15); } 100% { transform: scaleY(1); } }
@keyframes ui-fbmc-fade { from { opacity: 0; } }
@keyframes ui-fbmc-pop { 0% { transform: scale(1); } 50% { transform: scale(1.8); } 100% { transform: scale(1); } }
@keyframes ui-fbmc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-fbmc-back { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 1; opacity: 0; } }
@keyframes ui-fbmc-spark { from { stroke-dashoffset: var(--a); } to { stroke-dashoffset: var(--b); } }
@keyframes ui-fbmc-ring { from { opacity: 0.45; transform: scale(1); } to { opacity: 0; transform: scale(4.2); } }
@keyframes ui-fbmc-flow { to { stroke-dashoffset: -10; } }
@keyframes ui-fbmc-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-fbmc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

@media (prefers-reduced-motion: reduce) {
  .ui-fbmc *, .ui-fbmc *::before, .ui-fbmc *::after { animation: none !important; transition: none !important; }
  .ui-fbmc__spark { display: none; }
  .ui-fbmc__say[data-busy], .ui-fbmc__note[data-learning] .ui-fbmc__quote { background: none; color: inherit; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fbmc {
  --ui-fbmc-card: #1c1c1f;
  --ui-fbmc-agent: var(--ui-fbmc-a, rgba(77, 141, 255, 0.85));
  --ui-fbmc-strong: var(--oz-ink, #ffffff);
  --ui-fbmc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-fbmc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-fbmc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-fbmc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-fbmc-layer: rgba(255, 255, 255, 0.05);
  --ui-fbmc-link: var(--ui-fbmc-a, #2f6fb8);
  --ui-fbmc-wire: 70%;
  --ui-fbmc-off: rgba(255, 255, 255, 0.1);
  --ui-fbmc-raise: #232327;
  --ui-fbmc-head: var(--ui-fbmc-a, #4d8dff);
  --ui-fbmc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-fbmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-fbmc-lift: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px -4px rgba(0, 0, 0, 0.5);
}
`,y=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,style:{color:`var(--ui-fbmc-strong, #000)`},children:(0,r.jsx)(`path`,{d:`M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z`})}),b=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 49.883 49.877`,fill:`none`,"aria-hidden":`true`,children:[(0,r.jsxs)(`g`,{transform:`translate(0 0)`,children:[(0,r.jsx)(`path`,{d:`M18.3549 10.4784C15.4713 10.4784 13.1157 8.12279 13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V10.4784H18.3549Z`,fill:`#36C5F0`}),(0,r.jsx)(`path`,{d:`M18.3575 13.12C21.2411 13.12 23.5967 15.4756 23.5967 18.3592C23.5967 21.2428 21.2411 23.5984 18.3575 23.5984H5.2392C2.35561 23.5984 0 21.2428 0 18.3592C0 15.4756 2.35561 13.12 5.2392 13.12H18.3575Z`,fill:`#36C5F0`})]}),(0,r.jsxs)(`g`,{transform:`translate(26.28 0)`,children:[(0,r.jsx)(`path`,{d:`M13.1244 18.3592C13.1244 15.4756 15.48 13.12 18.3636 13.12C21.2472 13.12 23.6028 15.4756 23.6028 18.3592C23.6028 21.2428 21.2472 23.5984 18.3636 23.5984H13.1244V18.3592Z`,fill:`#2EB67D`}),(0,r.jsx)(`path`,{d:`M10.4785 18.3575C10.4785 21.2411 8.12286 23.5967 5.23927 23.5967C2.35568 23.5967 7.4362e-05 21.2411 7.4362e-05 18.3575V5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0C8.12286 0 10.4785 2.35561 10.4785 5.2392V18.3575Z`,fill:`#2EB67D`})]}),(0,r.jsxs)(`g`,{transform:`translate(0 26.28)`,children:[(0,r.jsx)(`path`,{d:`M10.4784 5.2392C10.4784 8.12279 8.12279 10.4784 5.2392 10.4784C2.35561 10.4784 0 8.12279 0 5.2392C0 2.35561 2.35561 0 5.2392 0H10.4784V5.2392Z`,fill:`#E01E5A`}),(0,r.jsx)(`path`,{d:`M13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V18.3575C23.5941 21.2411 21.2385 23.5967 18.3549 23.5967C15.4713 23.5967 13.1157 21.2411 13.1157 18.3575V5.2392Z`,fill:`#E01E5A`})]}),(0,r.jsxs)(`g`,{transform:`translate(26.28 26.28)`,children:[(0,r.jsx)(`path`,{d:`M5.23927 13.1157C8.12286 13.1157 10.4785 15.4713 10.4785 18.3549C10.4785 21.2385 8.12286 23.5941 5.23927 23.5941C2.35568 23.5941 7.4362e-05 21.2385 7.4362e-05 18.3549V13.1157H5.23927Z`,fill:`#ECB22E`}),(0,r.jsx)(`path`,{d:`M5.23927 10.4784C2.35568 10.4784 7.4362e-05 8.12279 7.4362e-05 5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0H18.3576C21.2412 0 23.5968 2.35561 23.5968 5.2392C23.5968 8.12279 21.2412 10.4784 18.3576 10.4784H5.23927Z`,fill:`#ECB22E`})]})]}),x=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,style:{color:`var(--ui-fbmc-strong, #000)`},children:(0,r.jsx)(`path`,{d:`M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z`})}),S={label:`Intercom`,icon:(0,r.jsx)(y,{})},C={label:`#support`,icon:(0,r.jsx)(b,{})},w={label:`Tone guide`,icon:(0,r.jsx)(x,{})},T={id:`f1`,author:`Maya Chen`,source:S,at:`Mon`,text:`Use her name, not ‘Dear customer’`,rule:`r1`},E={id:`f2`,author:`Jonas Weber`,source:S,at:`Tue`,text:`Don't promise a refund date`,rule:`r2`},D={id:`f3`,author:`Priya Raman`,source:C,at:`Wed`,text:`Again ‘Dear customer’ – use names`,rule:`r1`},O={id:`f4`,author:`Maya Chen`,source:C,at:`2h`,text:`Way too long, nobody reads this`},k={id:`f5`,author:`Jonas Weber`,source:w,at:`now`,text:`Replies should fit on a phone screen`},A={id:`r1`,text:`Greet customers by first name`,topic:`Tone`,used:41,state:`kept`},j={id:`r2`,text:`Never promise refund dates`,topic:`Refunds`,used:12,state:`kept`},M={id:`r3`,text:`Keep replies under 120 words`,topic:`Length`,used:0,state:`new`},N=[{feedback:[T,E,D],rules:[A,j]},{feedback:[T,E,D,O],rules:[A,j]},{feedback:[T,E,D,O],rules:[A,j]},{feedback:[T,E,D,{...O,rule:`r3`}],rules:[A,j,M]},{feedback:[T,E,D,{...O,rule:`r3`}],rules:[A,j,M]},{feedback:[T,E,D,{...O,rule:`r3`},k],rules:[A,j,M]},{feedback:[T,E,D,{...O,rule:`r3`},k],rules:[A,j,M]},{feedback:[T,E,D,{...O,rule:`r3`},{...k,rule:`r3`}],rules:[A,j,M]},{feedback:[T,E,D,{...O,rule:`r3`},{...k,rule:`r3`}],rules:[A,j,M]},{feedback:[T,E,D,{...O,rule:`r3`},{...k,rule:`r3`}],rules:[A,j,M]}],P=1100,F=5;function I(){let[e,t]=(0,n.useState)(-1),[i,a]=(0,n.useState)(0),[o,s]=(0,n.useState)({});(0,n.useEffect)(()=>{let e=setInterval(()=>{t(e=>e<0||e+1>=N.length+F?(a(e=>e+1),s({}),0):(e+1===N.length&&s(e=>e.r3?e:{...e,r3:`kept`}),e+1))},P);return()=>clearInterval(e)},[]);let c=N[e<0?N.length-1:Math.min(e,N.length-1)],l=e<0?{r3:`kept`}:o,u=c.rules.filter(e=>l[e.id]!==`gone`).map(e=>l[e.id]===`kept`?{...e,state:`kept`}:e);return(0,r.jsx)(`div`,{className:`fbm-demo`,children:(0,r.jsx)(v,{feedback:c.feedback,rules:u,agent:{id:`support-writer`,name:`Writer`},onKeep:e=>s(t=>({...t,[e]:`kept`})),onForget:e=>s(t=>({...t,[e]:`gone`}))},i)})}export{I as default};
