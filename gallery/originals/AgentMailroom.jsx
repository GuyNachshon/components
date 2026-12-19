// Original reference demo, including sample data. Not a library export.
import './AgentMailroom.css';
import * as original_e from 'react'; const e = () => original_e;import * as original_t from 'react/jsx-runtime'; const t = () => original_t;/* empty css             */var n=e(),r=t(),i=[`#e5488e`,`#2f7ff0`,`#14a39a`,`#f08c2e`,`#8b5cf6`],a=[0,120,240,120,240,360,240,360,480],o=16,s=3,c=`cubic-bezier(0.32, 0.72, 0.24, 1)`,l=typeof window>`u`?n.useEffect:n.useLayoutEffect,ee=e=>e&&(typeof window>`u`||window.CSS?.supports(`color`,e))?e:void 0,u=()=>typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,d=e=>e===`now`?`Just now`:/^\d+\s?[a-z]{1,3}$/i.test(e)?`${e} ago`:e,f=e=>e.filter((t,n)=>e.findIndex(e=>e.id===t.id)===n),p=e=>new Intl.NumberFormat(`en`,e>=1e4?{notation:`compact`,maximumFractionDigits:1}:{}).format(e),m=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let n=t>>e%26&63,r=[0,1,2].flatMap(e=>{let t=n>>e*2&1;return[t,n>>e*2+1&1,t]});if(r.filter(Boolean).length>=5)return r;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function h({id:e,color:t,busy:n,person:i,small:o}){let s=i?Array(9).fill(1):m(e);return(0,r.jsx)(`span`,{className:`ui-mrmc__mark`,"data-busy":n||void 0,"data-person":i||void 0,"data-small":o||void 0,style:t?{"--c":t}:void 0,"aria-hidden":`true`,children:s.map((e,t)=>(0,r.jsx)(`i`,{"data-on":e?``:void 0,style:{animationDelay:`${a[t]}ms`}},t))})}var te=()=>(0,r.jsxs)(`svg`,{className:`ui-mrmc__spin`,viewBox:`0 0 12 12`,fill:`none`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`6`,cy:`6`,r:`4.25`,stroke:`currentColor`,strokeOpacity:`0.25`,strokeWidth:`1.5`}),(0,r.jsx)(`path`,{d:`M6 1.75A4.25 4.25 0 0 1 10.25 6`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`})]}),g=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`rect`,{x:`1.5`,y:`2.5`,width:`9`,height:`7`,rx:`1.5`}),(0,r.jsx)(`path`,{d:`m2 3.5 4 3 4-3`})]}),_=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`6`,cy:`6`,r:`4.6`}),(0,r.jsx)(`path`,{d:`m4 6.1 1.4 1.4L8 4.9`})]}),ne=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`path`,{d:`M1.5 7 2.8 2.9a1 1 0 0 1 .95-.7h4.5a1 1 0 0 1 .95.7L10.5 7v2a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V7Z`}),(0,r.jsx)(`path`,{d:`M1.5 7h2.3l.6 1.1h3.2l.6-1.1h2.3`})]}),v=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.2`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,r.jsx)(`circle`,{cx:`6`,cy:`6`,r:`4.4`}),(0,r.jsx)(`path`,{d:`M6 3.6V6l1.6 1`})]}),re=(e,t,n,r,i=t)=>{let a=Math.round(i+(r-i)/2),o=n-e;if(Math.abs(o)<1)return{d:`M${e} ${t}V${r}`,len:r-t};let s=o>0?1:-1,c=Math.min(8,Math.abs(o)/2,(r-t)/2);return{d:`M${e} ${t}V${a-c}Q${e} ${a} ${e+s*c} ${a}H${n-s*c}Q${n} ${a} ${n} ${a+c}V${r}`,len:r-t+Math.abs(o)}};function y({mail:e,teams:t,dispatcher:a={id:`dispatcher`,name:`Dispatcher`,role:`Sorts every request`},limit:m=3,title:y=`Agent mailroom`,className:ae}){let b=f(t).map((e,t)=>({...e,agents:f(e.agents),tone:ee(e.color)??i[t%i.length]})),x=f(e),S=e=>{for(let t of b){let n=t.agents.find(t=>t.id===e);if(n)return{team:t,agent:n}}},C=e=>{let t=e.state??`new`;return t===`routing`||t===`routed`?e.to===`you`||S(e.to)?t:`new`:t},w=x.filter(e=>C(e)===`new`).reverse(),T=Number.isFinite(m)?Math.max(1,Math.floor(m)):3,E=w.slice(0,T),D=x.find(e=>C(e)===`routing`)??x.find(e=>C(e)===`reading`),O=D?C(D):void 0,k=D&&O===`routing`?S(D.to):void 0,oe=x.filter(e=>C(e)===`routed`).slice(-2).reverse(),A=x.filter(e=>e.to===`you`&&C(e)===`routed`).reverse(),se=e=>x.filter(t=>C(t)===`routed`&&S(t.to)?.team.id===e).reverse(),j=e=>Number.isFinite(e.count)?Math.max(0,Math.floor(e.count)):0,M=!!D,N=a.name||`Dispatcher`,ce=D?O===`routing`?D.to===`you`?`${N} isn’t sure about “${D.subject}” and asks you`:`${N} sends “${D.subject}” to ${k?.agent.name}, ${k?.team.name}`:`${N} is reading “${D.subject}”`:`${p(w.length)} waiting in the inbox`,P=(0,n.useRef)(null),F=(0,n.useRef)(null),I=(0,n.useRef)(null),L=(0,n.useRef)(null),R=(0,n.useRef)(new Map),[le,ue]=(0,n.useState)([]),[z,de]=(0,n.useState)({w:0,h:0}),B=(0,n.useRef)(``),V=()=>{let e=P.current,t=I.current;if(!e||!t)return;let n=t=>{let n=0,r=0,i=t;for(;i&&i!==e;)n+=i.offsetLeft,r+=i.offsetTop,i=i.offsetParent;return{x:n,y:r,w:t.offsetWidth,h:t.offsetHeight}},r=[];if(e.offsetWidth>640){let e=n(t),i=e.y+26;if(F.current){let t=n(F.current),a=t.x+t.w;r.push({key:`in`,d:`M${a} ${i}H${e.x}`,len:e.x-a,dots:[[a,i],[e.x,i]]})}if(L.current){let t=n(L.current),a=e.x+e.w;r.push({key:`you`,d:`M${a} ${i}H${t.x}`,len:t.x-a,dots:[[a,i],[t.x,i]]})}let a=Math.max(e.y+e.h,...[F.current,L.current].map(e=>e?n(e).y+e.offsetHeight:0)),o=b.length,s=b.map(e=>({id:e.id,x:R.current.get(e.id)?n(R.current.get(e.id)).x:0})).sort((e,t)=>e.x-t.x).map(e=>e.id);b.forEach(t=>{let i=s.indexOf(t.id),c=R.current.get(t.id);if(!c)return;let l=n(c),ee=Math.min(e.w*.56,o*44),u=Math.round(l.x+l.w/2),d=Math.round(e.x+e.w/2+(o>1?(i/(o-1)-.5)*ee:0)),f=Math.abs(d-u)<=12?u:d,p=e.y+e.h;r.push({key:t.id,...re(f,p,u,l.y,a),dots:[[f,p],[u,l.y]]})})}let i=JSON.stringify(r)+e.offsetWidth+`x`+e.offsetHeight;i!==B.current&&(B.current=i,ue(r),de({w:e.offsetWidth,h:e.offsetHeight}))};l(V),l(()=>{let e=P.current;if(!e)return;let t=new ResizeObserver(()=>V());return t.observe(e),()=>t.disconnect()},[]);let H=(0,n.useRef)(new Map),U=(0,n.useRef)(new Map);l(()=>{let e=new Map;H.current.forEach((t,n)=>{let r=t.offsetTop;e.set(n,r);let i=U.current.get(n);i!=null&&i!==r&&!u()&&t.animate([{transform:`translateY(${i-r}px)`},{transform:`none`}],{duration:460,easing:c})}),U.current=e});let W=e=>t=>{t?H.current.set(e,t):H.current.delete(e)},G=(0,n.useRef)(!1);(0,n.useEffect)(()=>{G.current=!0},[]);let fe=e=>Array.from({length:o},(t,n)=>(0,r.jsx)(`path`,{className:`ui-mrmc__streak`,d:e.d,style:{"--len":`${e.len}px`,"--shift":`${n*s}px`,"--o":Math.max(.06,1-Math.abs(2*n/15-1)).toFixed(2)}},n)),K=e=>e===`in`?O===`reading`:O===`routing`&&(e===`you`?D?.to===`you`:k?.team.id===e),[pe,q]=(0,n.useState)(null),me=(0,n.useRef)(null),he=(0,n.useRef)(null),ge=(0,n.useId)(),J=(0,n.useRef)(null),Y=pe?x.find(e=>e.id===pe):void 0,X=!!Y;(0,n.useEffect)(()=>{X?he.current?.focus({preventScroll:!0}):J.current&&=(J.current.isConnected&&J.current.focus({preventScroll:!0}),null)},[X]);let Z=()=>q(null),Q=e=>({role:`button`,tabIndex:0,"aria-haspopup":`dialog`,"data-hit":``,onClick:t=>{J.current=t.currentTarget,q(e.id)},onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),J.current=t.currentTarget,q(e.id))}}),$=e=>(0,r.jsx)(`span`,{className:`ui-mrmc__logo`,title:e.source?.label,children:e.source?.icon??(0,r.jsx)(`i`,{})}),_e=(e,t)=>(0,r.jsxs)(`li`,{ref:W(t),className:`ui-mrmc__row`,"data-new":G.current||void 0,...Q(e),children:[$(e),(0,r.jsx)(`span`,{className:`ui-mrmc__subject`,dir:`auto`,title:`${e.subject} – ${e.from}`,children:e.subject||`No subject`}),e.at?(0,r.jsx)(`span`,{className:`ui-mrmc__at`,children:e.at}):null]},e.id),ve={new:`Waiting`,reading:`Reading`,routing:`On its way`,routed:`Sorted`};function ye({m:e}){let t=C(e),n=S(e.to),i=e.to===`you`&&(t===`routing`||t===`routed`),o=t===`routing`||t===`routed`,s=i?`var(--ui-mrmc-pink)`:o&&n?n.team.tone:`var(--ui-mrmc-blue)`;return(0,r.jsxs)(`div`,{className:`ui-mrmc__sheet`,style:{"--t":s},children:[(0,r.jsx)(`button`,{ref:me,type:`button`,className:`ui-mrmc__x`,"aria-label":`Close`,onClick:Z,children:(0,r.jsx)(`svg`,{viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,strokeLinecap:`round`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`m3 3 6 6M9 3 3 9`})})}),(0,r.jsxs)(`div`,{className:`ui-mrmc__intro`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__tile`,"aria-hidden":`true`,children:e.source?.icon??(0,r.jsx)(g,{})}),(0,r.jsxs)(`div`,{className:`ui-mrmc__msg`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__kicker`,children:e.at?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(v,{}),d(e.at)]}):null}),(0,r.jsx)(`h2`,{id:ge,className:`ui-mrmc__title`,dir:`auto`,children:e.subject||`No subject`}),e.body?(0,r.jsx)(`p`,{className:`ui-mrmc__body`,dir:`auto`,children:e.body}):null]})]}),(0,r.jsxs)(`div`,{className:`ui-mrmc__facts`,children:[(0,r.jsxs)(`dl`,{className:`ui-mrmc__props`,children:[(0,r.jsx)(`dt`,{children:`From`}),(0,r.jsxs)(`dd`,{children:[(0,r.jsx)(h,{id:`sender`,person:!0,small:!0}),(0,r.jsx)(`span`,{dir:`auto`,children:e.from||`Unknown sender`})]}),e.source?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`dt`,{children:`Source`}),(0,r.jsxs)(`dd`,{children:[$(e),(0,r.jsx)(`span`,{children:e.source.label})]})]}):null,e.at?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`dt`,{children:`Received`}),(0,r.jsxs)(`dd`,{children:[(0,r.jsx)(v,{}),(0,r.jsx)(`span`,{children:d(e.at)})]})]}):null]}),(0,r.jsx)(`span`,{className:`ui-mrmc__rule`,"aria-hidden":`true`}),(0,r.jsxs)(`dl`,{className:`ui-mrmc__props`,children:[(0,r.jsx)(`dt`,{children:`Status`}),(0,r.jsxs)(`dd`,{children:[t===`new`?(0,r.jsx)(g,{}):t===`routed`?(0,r.jsx)(_,{}):(0,r.jsx)(h,{id:a.id,small:!0,busy:!0}),(0,r.jsx)(`span`,{children:ve[t]})]}),o?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`dt`,{children:i?`Asks`:`Team`}),(0,r.jsxs)(`dd`,{children:[i?(0,r.jsx)(h,{id:`you`,person:!0,color:`var(--ui-mrmc-pink)`,small:!0}):(0,r.jsx)(`span`,{className:`ui-mrmc__swatch`,"aria-hidden":`true`}),(0,r.jsx)(`span`,{dir:`auto`,children:i?`You`:n?.team.name})]}),!i&&n?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`dt`,{children:`Agent`}),(0,r.jsxs)(`dd`,{children:[(0,r.jsx)(h,{id:n.agent.id,color:n.team.tone,small:!0}),(0,r.jsx)(`span`,{dir:`auto`,children:n.agent.name})]})]}):null,(0,r.jsx)(`dt`,{children:`Why`}),(0,r.jsx)(`dd`,{children:(0,r.jsx)(`span`,{dir:`auto`,children:i?`Not sure which team`:e.why||`—`})})]}):null,(0,r.jsx)(`dt`,{children:o?`Sorted by`:`Up next`}),(0,r.jsxs)(`dd`,{children:[(0,r.jsx)(h,{id:a.id,small:!0,busy:t===`reading`}),(0,r.jsx)(`span`,{dir:`auto`,children:N})]})]})]})]})}return(0,r.jsxs)(`div`,{className:[`ui-mrmc`,ae].filter(Boolean).join(` `),role:`group`,"aria-label":y,children:[(0,r.jsx)(`style`,{href:`ui-agent-mailroom-clean`,precedence:`default`,children:ie}),(0,r.jsx)(`p`,{className:`ui-mrmc__sr`,role:`status`,children:ce}),(0,r.jsxs)(`div`,{ref:P,className:`ui-mrmc__room`,children:[(0,r.jsx)(`svg`,{className:`ui-mrmc__lines`,width:z.w,height:z.h,"aria-hidden":`true`,children:le.map(e=>(0,r.jsxs)(`g`,{"data-lit":K(e.key)||void 0,children:[(0,r.jsx)(`path`,{className:`ui-mrmc__line`,d:e.d}),K(e.key)&&D?(0,r.jsx)(`g`,{className:`ui-mrmc__light`,children:fe(e)},`${D.id}:${O}`):null]},e.key))}),(0,r.jsxs)(`div`,{className:`ui-mrmc__top`,children:[(0,r.jsxs)(`div`,{ref:F,className:`ui-mrmc__card`,"data-kind":`inbox`,children:[(0,r.jsxs)(`div`,{className:`ui-mrmc__head`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__icon`,"data-tone":`blue`,"aria-hidden":`true`,children:(0,r.jsxs)(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,strokeLinejoin:`round`,children:[(0,r.jsx)(`path`,{d:`M2.5 9.5 4.2 3.8a1 1 0 0 1 1-.8h5.6a1 1 0 0 1 1 .8l1.7 5.7V12a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9.5Z`}),(0,r.jsx)(`path`,{d:`M2.5 9.5h3l.8 1.5h3.4l.8-1.5h3`})]})}),(0,r.jsxs)(`span`,{className:`ui-mrmc__who`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__name`,children:`Inbox`}),(0,r.jsx)(`span`,{className:`ui-mrmc__role`,children:`Mail, chat and tickets`})]}),(0,r.jsx)(`span`,{className:`ui-mrmc__pill`,children:p(w.length)})]}),(0,r.jsxs)(`ul`,{className:`ui-mrmc__rows`,"aria-label":`Inbox`,children:[E.length?null:(0,r.jsxs)(`li`,{className:`ui-mrmc__none`,children:[(0,r.jsx)(_,{}),`Inbox zero`]}),E.map(e=>_e(e,`in:${e.id}`))]})]}),(0,r.jsxs)(`div`,{ref:I,className:`ui-mrmc__card`,"data-kind":`hub`,children:[(0,r.jsxs)(`div`,{className:`ui-mrmc__head`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__icon`,"aria-hidden":`true`,children:(0,r.jsx)(h,{id:a.id,busy:M})}),(0,r.jsxs)(`span`,{className:`ui-mrmc__who`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__name`,dir:`auto`,children:N}),a.role?(0,r.jsx)(`span`,{className:`ui-mrmc__role`,dir:`auto`,children:a.role}):null]}),(0,r.jsxs)(`span`,{className:`ui-mrmc__status`,"data-on":M||void 0,children:[M?(0,r.jsx)(te,{}):null,M?`Sorting`:`Idle`]})]}),(0,r.jsx)(`div`,{className:`ui-mrmc__now`,children:D?(0,r.jsxs)(`span`,{className:`ui-mrmc__nowin`,...Q(D),children:[$(D),(0,r.jsx)(`span`,{className:`ui-mrmc__subject`,dir:`auto`,title:D.subject,"data-busy":O===`reading`||void 0,children:D.subject||`No subject`}),(0,r.jsx)(`span`,{className:`ui-mrmc__dest`,children:O===`routing`?(0,r.jsxs)(r.Fragment,{children:[D.to===`you`?(0,r.jsx)(h,{id:`you`,person:!0,color:`var(--ui-mrmc-pink)`,small:!0}):(0,r.jsx)(h,{id:k?.agent.id??`agent`,color:k?.team.tone,small:!0,busy:!0}),(0,r.jsx)(`span`,{dir:`auto`,children:D.to===`you`?`You`:k?.agent.name})]}):`Reading…`})]},`${D.id}:${O}`):(0,r.jsxs)(`span`,{className:`ui-mrmc__idle`,children:[(0,r.jsx)(g,{}),`Waiting for mail`]})}),(0,r.jsx)(`ul`,{className:`ui-mrmc__rows`,"aria-label":`Sorted last`,children:oe.map(e=>{let t=S(e.to);return(0,r.jsxs)(`li`,{ref:W(`hub:${e.id}`),className:`ui-mrmc__row`,"data-new":G.current||void 0,...Q(e),children:[(0,r.jsxs)(`span`,{className:`ui-mrmc__went`,dir:`auto`,children:[e.to===`you`?(0,r.jsx)(h,{id:`you`,person:!0,color:`var(--ui-mrmc-pink)`,small:!0}):(0,r.jsx)(h,{id:t?.agent.id??`agent`,color:t?.team.tone,small:!0}),(0,r.jsx)(`span`,{children:e.to===`you`?`You`:t?.agent.name})]}),(0,r.jsx)(`span`,{className:`ui-mrmc__what`,dir:`auto`,title:e.subject,children:e.subject||`No subject`})]},e.id)})})]}),(0,r.jsxs)(`div`,{ref:L,className:`ui-mrmc__card`,"data-kind":`you`,children:[(0,r.jsxs)(`div`,{className:`ui-mrmc__head`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__icon`,"data-tone":`pink`,"aria-hidden":`true`,children:(0,r.jsx)(h,{id:`you`,person:!0})}),(0,r.jsxs)(`span`,{className:`ui-mrmc__who`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__name`,children:`You`}),(0,r.jsx)(`span`,{className:`ui-mrmc__role`,children:`When it isn’t sure`})]}),A.length?(0,r.jsx)(`span`,{className:`ui-mrmc__pill`,"data-ask":``,children:p(A.length)}):null]}),(0,r.jsxs)(`ul`,{className:`ui-mrmc__rows`,"aria-label":`Asks you`,children:[A.length?null:(0,r.jsxs)(`li`,{className:`ui-mrmc__none`,"data-well":``,children:[(0,r.jsx)(_,{}),`Nothing for you`]}),A.slice(0,2).map(e=>_e(e,`you:${e.id}`))]})]})]}),(0,r.jsx)(`div`,{className:`ui-mrmc__board`,style:{"--n":Math.max(1,b.length)},children:b.map(e=>{let t=se(e.id),n=O===`routing`&&k?.team.id===e.id;return(0,r.jsxs)(`section`,{ref:t=>{t?R.current.set(e.id,t):R.current.delete(e.id)},className:`ui-mrmc__lane`,style:{"--t":e.tone},"aria-label":`${e.name}: ${p(j(e)+t.length)}`,children:[(0,r.jsxs)(`div`,{className:`ui-mrmc__lhead`,children:[(0,r.jsx)(`span`,{className:`ui-mrmc__marks`,"aria-hidden":`true`,children:e.agents.slice(0,2).map(t=>(0,r.jsx)(h,{id:t.id,color:e.tone,small:!0,busy:n&&D?.to===t.id},t.id))}),(0,r.jsx)(`span`,{className:`ui-mrmc__lname`,dir:`auto`,title:e.name,children:e.name||`Team`}),(0,r.jsx)(`span`,{className:`ui-mrmc__n`,"data-pop":G.current&&t.length>0||void 0,children:p(j(e)+t.length)},t.length)]}),(0,r.jsxs)(`ul`,{className:`ui-mrmc__cards`,children:[t.length?null:(0,r.jsxs)(`li`,{className:`ui-mrmc__empty`,children:[(0,r.jsx)(ne,{}),`Nothing yet`]}),t.map(t=>{let n=S(t.to);return(0,r.jsxs)(`li`,{ref:W(`lane:${t.id}`),className:`ui-mrmc__mail`,"data-new":G.current||void 0,...Q(t),children:[(0,r.jsxs)(`span`,{className:`ui-mrmc__mtop`,children:[$(t),(0,r.jsx)(`span`,{className:`ui-mrmc__msub`,dir:`auto`,title:t.subject,children:t.subject||`No subject`})]}),(0,r.jsx)(`span`,{className:`ui-mrmc__mfrom`,dir:`auto`,title:t.from,children:t.from||`Unknown sender`}),(0,r.jsxs)(`span`,{className:`ui-mrmc__foot`,children:[(0,r.jsxs)(`span`,{className:`ui-mrmc__by`,title:t.why?`${n?.agent.name} · ${t.why}`:n?.agent.name,children:[(0,r.jsx)(h,{id:n?.agent.id??`agent`,color:e.tone,small:!0}),(0,r.jsx)(`span`,{dir:`auto`,children:n?.agent.name||`Agent`})]}),t.at?(0,r.jsxs)(`span`,{className:`ui-mrmc__kpi`,children:[(0,r.jsx)(v,{}),(0,r.jsx)(`span`,{dir:`auto`,children:t.at})]}):null]})]},t.id)})]})]},e.id)})}),(0,r.jsx)(`svg`,{className:`ui-mrmc__lines`,"data-top":``,width:z.w,height:z.h,"aria-hidden":`true`,children:le.map(e=>e.dots.map(([t,n],i)=>(0,r.jsx)(`circle`,{cx:t,cy:n,r:3.25,className:`ui-mrmc__dot`,"data-lit":K(e.key)||void 0},`${e.key}:${i}`)))})]}),Y?(0,r.jsx)(`div`,{className:`ui-mrmc__scrim`,onClick:e=>{e.target===e.currentTarget&&Z()},children:(0,r.jsx)(`div`,{ref:he,tabIndex:-1,className:`ui-mrmc__modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":ge,onKeyDown:e=>{e.key===`Escape`&&(e.stopPropagation(),Z()),e.key===`Tab`&&(e.preventDefault(),me.current?.focus())},children:ye({m:Y})})}):null]})}var ie=`
.ui-mrmc {
  --ui-mrmc-card: #ffffff;
  --ui-mrmc-strong: var(--oz-ink, #000000);
  --ui-mrmc-ink: var(--oz-ink, rgba(0, 0, 0, 0.88));
  --ui-mrmc-text: var(--oz-muted, rgba(0, 0, 0, 0.61));
  --ui-mrmc-muted: var(--oz-muted, rgba(0, 0, 0, 0.45));
  --ui-mrmc-faint: var(--oz-placeholder, rgba(0, 0, 0, 0.27));
  --ui-mrmc-edge: var(--oz-border, #efeeee);
  --ui-mrmc-board-line: var(--oz-border, #e9e9ec);
  --ui-mrmc-well: var(--oz-subtle, rgba(0, 0, 0, 0.04));
  --ui-mrmc-lane: var(--oz-subtle, #f4f4f5);
  --ui-mrmc-link: #83c7fe;
  --ui-mrmc-link-muted: rgba(0, 0, 0, 0.12);
  --ui-mrmc-accent: var(--oz-info, #0070d6);
  --ui-mrmc-accent-bg: rgba(0, 96, 226, 0.08);
  --ui-mrmc-glow: rgba(0, 96, 226, 0.45);
  --ui-mrmc-agent: rgba(0, 96, 226, 0.78);
  --ui-mrmc-blue: #0070d6;
  --ui-mrmc-pink: #e5488e;
  --ui-mrmc-amber: var(--oz-warning, #b25e00);
  --ui-mrmc-amber-bg: color-mix(in srgb, var(--oz-amber, #e8b000) 14%, transparent);
  --ui-mrmc-focus: var(--oz-focus, rgba(0, 96, 226, 0.7));
  --ui-mrmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-mrmc-lift: 0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 12px -4px rgba(0, 0, 0, 0.06);
  --ui-mrmc-ease: ${c};
  box-sizing: border-box;
  display: block;
  width: 100%;
  font-family: var(--oz-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mrmc-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  container: ui-mrmc / inline-size;
}
.ui-mrmc *, .ui-mrmc *::before, .ui-mrmc *::after { box-sizing: border-box; }
.ui-mrmc__room { position: relative; display: grid; gap: 44px; width: 100%; }
.ui-mrmc ul { margin: 0; padding: 0; list-style: none; }
.ui-mrmc__sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The lines: gray, light blue while something runs along them, a light streak on its way ----- */
.ui-mrmc__lines { position: absolute; top: 0; left: 0; z-index: 0; overflow: visible; pointer-events: none; }
.ui-mrmc__lines[data-top] { z-index: 2; }
.ui-mrmc__line { fill: none; stroke: var(--ui-mrmc-link-muted); stroke-width: 1.5; stroke-linecap: round; transition: stroke 300ms ease; }
.ui-mrmc__lines [data-lit] .ui-mrmc__line { stroke: var(--ui-mrmc-link); }
.ui-mrmc__dot { fill: var(--oz-surface, var(--ui-mrmc-card)); stroke: var(--ui-mrmc-link-muted); stroke-width: 1.5; transition: stroke 300ms ease; }
.ui-mrmc__dot[data-lit] { stroke: var(--ui-mrmc-link); }
.ui-mrmc__light { filter: drop-shadow(0 0 1.5px var(--ui-mrmc-glow)); }
.ui-mrmc__streak { --d: 48px; fill: none; stroke: var(--ui-mrmc-accent); stroke-width: 2; stroke-dasharray: 3.4px calc(var(--len) + var(--d) * 2); stroke-dashoffset: calc(var(--d) - var(--shift)); opacity: 0; animation: ui-mrmc-streak 1000ms cubic-bezier(0.45, 0, 0.55, 1) both; }

/* ----- On top: three white cards in a row ----- */
.ui-mrmc__top { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr); align-items: stretch; gap: 32px; }
.ui-mrmc__card { display: grid; align-content: start; gap: 8px; min-width: 0; padding: 10px; border-radius: calc(var(--oz-radius-lg, 10px) + 4px); background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: var(--oz-shadow-card, 0 0 0 1px var(--ui-mrmc-edge), var(--ui-mrmc-lift)); }
.ui-mrmc__head { display: flex; align-items: center; gap: 9px; min-width: 0; height: 28px; margin-bottom: 2px; }
.ui-mrmc__icon { display: grid; flex: none; place-items: center; width: 28px; height: 28px; border-radius: 8px; background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: var(--ui-mrmc-shadow); color: var(--ui-mrmc-text); }
.ui-mrmc__icon > svg { width: 16px; height: 16px; }
/* The inbox and you: a tinted tile, the icon in its color */
.ui-mrmc__icon[data-tone] { background: color-mix(in srgb, var(--tone) 10%, transparent); box-shadow: none; color: var(--tone); }
.ui-mrmc__icon[data-tone="blue"] { --tone: var(--ui-mrmc-blue); }
.ui-mrmc__icon[data-tone="pink"] { --tone: var(--ui-mrmc-pink); }
.ui-mrmc__icon[data-tone] .ui-mrmc__mark > i { background: var(--tone); }
.ui-mrmc__who { display: grid; flex: 1; min-width: 0; }
.ui-mrmc__name { min-width: 0; overflow: hidden; color: var(--ui-mrmc-ink); font-size: 13px; font-weight: 500; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__role { min-width: 0; overflow: hidden; color: var(--ui-mrmc-muted); font-size: 11.5px; line-height: 14px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__pill, .ui-mrmc__status, .ui-mrmc__n { display: inline-flex; flex: none; align-items: center; justify-content: center; gap: 4px; min-width: 20px; height: 18px; padding: 0 6px; border-radius: calc(var(--oz-radius-sm, 5px) - 1px); background: var(--ui-mrmc-well); color: var(--ui-mrmc-muted); font-size: 11px; font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap; transition: background-color 300ms ease, color 300ms ease; }
.ui-mrmc__pill[data-ask] { background: var(--ui-mrmc-amber-bg); color: var(--ui-mrmc-amber); animation: ui-mrmc-swap 300ms var(--ui-mrmc-ease) both; }
.ui-mrmc__status[data-on] { background: var(--ui-mrmc-accent-bg); color: var(--ui-mrmc-accent); }
.ui-mrmc__spin { width: 11px; height: 11px; animation: ui-mrmc-spin 900ms linear infinite; }

/* The short lists in the inbox and in yours – fixed rows, so the cards keep their height */
.ui-mrmc__rows { display: grid; gap: 0; }
.ui-mrmc__card[data-kind="inbox"] .ui-mrmc__rows { min-height: 72px; align-content: start; }
.ui-mrmc__row { display: flex; align-items: center; gap: 8px; min-width: 0; height: 24px; padding: 0 2px; }
.ui-mrmc__row[data-new] { animation: ui-mrmc-in 380ms var(--ui-mrmc-ease) both; }
.ui-mrmc__none, .ui-mrmc__idle, .ui-mrmc__empty { gap: 7px; }
.ui-mrmc__none > svg, .ui-mrmc__idle > svg, .ui-mrmc__empty > svg { flex: none; width: 13px; height: 13px; }
.ui-mrmc__none, .ui-mrmc__idle { display: flex; align-items: center; height: 26px; padding: 0 2px; color: var(--ui-mrmc-faint); font-size: 12px; }
.ui-mrmc__subject { flex: 1; min-width: 0; overflow: hidden; color: var(--ui-mrmc-text); font-size: 12px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__at { flex: none; color: var(--ui-mrmc-faint); font-size: 11.5px; font-variant-numeric: tabular-nums; }
.ui-mrmc__none[data-well] { height: 30px; padding: 0 10px; border-radius: calc(var(--oz-radius, 7px) + 1px); background: var(--ui-mrmc-lane); }
.ui-mrmc__went > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-mrmc__went { display: inline-flex; flex: none; align-items: center; gap: 6px; max-width: 50%; overflow: hidden; color: var(--ui-mrmc-text); font-size: 12px; font-weight: 500; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__what { flex: 1; min-width: 0; overflow: hidden; color: var(--ui-mrmc-muted); font-size: 12px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__card[data-kind="hub"] .ui-mrmc__row { padding: 0 9px; }
.ui-mrmc__logo { display: grid; flex: none; place-items: center; width: 16px; height: 16px; }
.ui-mrmc__logo > svg { width: 14px; height: 14px; }
.ui-mrmc__logo > i { width: 6px; height: 6px; border-radius: 50%; background: var(--ui-mrmc-faint); }

/* The dispatcher: what it's on right now, in a gray well */
.ui-mrmc__now { display: grid; align-items: center; min-width: 0; height: 30px; padding: 0 9px; overflow: hidden; border-radius: calc(var(--oz-radius, 7px) + 1px); background: var(--ui-mrmc-lane); }
.ui-mrmc__nowin { display: flex; align-items: center; gap: 8px; min-width: 0; animation: ui-mrmc-swap 320ms var(--ui-mrmc-ease) both; }
.ui-mrmc__idle { height: auto; padding: 0; }
.ui-mrmc__subject[data-busy] {
  background: linear-gradient(90deg, var(--ui-mrmc-ink) 0 40%, var(--ui-mrmc-faint) 50%, var(--ui-mrmc-ink) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: ui-mrmc-shine 1100ms linear infinite;
}
.ui-mrmc__dest { display: inline-flex; flex: none; align-items: center; gap: 5px; max-width: 45%; color: var(--ui-mrmc-muted); font-size: 11.5px; white-space: nowrap; }
.ui-mrmc__dest > span { min-width: 0; overflow: hidden; color: var(--ui-mrmc-ink); font-weight: 500; text-overflow: ellipsis; }

/* ----- The board: a gray column per team, the sorted requests as cards ----- */
.ui-mrmc__board { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 16px; }
.ui-mrmc__lane { min-width: 0; height: 252px; padding: 4px; overflow: hidden; border-radius: calc(var(--oz-radius-lg, 10px) + 4px); background: var(--ui-mrmc-lane); -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 64px), transparent); mask-image: linear-gradient(180deg, #000 calc(100% - 64px), transparent); }
.ui-mrmc__lhead { display: grid; grid-template-columns: minmax(36px, 1fr) minmax(0, max-content) minmax(36px, 1fr); align-items: center; gap: 8px; height: 30px; padding: 0 6px 0 8px; color: var(--ui-mrmc-muted); font-size: 10.5px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; }
.ui-mrmc__lname { min-width: 0; max-width: 100%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__marks { display: flex; gap: 3px; }
.ui-mrmc__n { justify-self: end; letter-spacing: 0; background: rgba(0, 0, 0, 0.05); color: var(--ui-mrmc-muted); }
.ui-mrmc__lhead .ui-mrmc__n { min-width: 0; height: auto; padding: 0 3px; background: none; color: var(--ui-mrmc-faint); font-size: 10.5px; font-weight: 400; }
.ui-mrmc__n[data-pop] { animation: ui-mrmc-pop 420ms var(--ui-mrmc-ease) both; }
.ui-mrmc__cards { display: grid; gap: 4px; }
.ui-mrmc__empty { display: flex; align-items: center; justify-content: center; height: 60px; color: var(--ui-mrmc-faint); font-size: 12px; }
.ui-mrmc__mail { display: grid; gap: 1px; min-width: 0; padding: 9px 11px 8px 10px; border-radius: var(--oz-radius-lg, 10px); background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: 0 0 0 1px var(--ui-mrmc-board-line), 0 1px 2px rgba(0, 0, 0, 0.03); }
.ui-mrmc__mail[data-new] { animation: ui-mrmc-drop 460ms var(--ui-mrmc-ease) both; }
.ui-mrmc__mtop { display: flex; align-items: center; gap: 7px; min-width: 0; }
.ui-mrmc__msub { min-width: 0; overflow: hidden; color: var(--ui-mrmc-ink); font-size: 12.5px; font-weight: 500; line-height: 18px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__mfrom { min-width: 0; padding-left: 23px; overflow: hidden; color: var(--ui-mrmc-muted); font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__foot { display: flex; align-items: center; gap: 10px; min-width: 0; margin-top: 7px; padding-left: 23px; color: var(--ui-mrmc-muted); font-size: 11.5px; line-height: 16px; white-space: nowrap; }
.ui-mrmc__by { display: flex; flex: 1; align-items: center; gap: 6px; min-width: 0; color: var(--ui-mrmc-text); }
.ui-mrmc__kpi > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-mrmc__kpi { display: inline-flex; flex: 0 1 auto; max-width: 50%; min-width: 0; overflow: hidden; align-items: center; gap: 4px; color: var(--ui-mrmc-faint); font-variant-numeric: tabular-nums; }
.ui-mrmc__kpi > svg { width: 11px; height: 11px; }
.ui-mrmc__by > span:not(.ui-mrmc__mark) { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Every request opens: a pointer, a soft hover, the ring by keyboard */
.ui-mrmc [data-hit] { cursor: pointer; transition: background-color 150ms ease, box-shadow 200ms ease; }
.ui-mrmc__row[data-hit] { margin: 0 -4px; padding: 0 6px; border-radius: 6px; }
.ui-mrmc__card[data-kind="hub"] .ui-mrmc__row[data-hit] { padding: 0 13px; }
.ui-mrmc__row[data-hit]:hover, .ui-mrmc__nowin[data-hit]:hover { background: var(--ui-mrmc-well); }
.ui-mrmc__nowin[data-hit] { margin: 0 -5px; padding: 3px 5px; border-radius: 6px; }
.ui-mrmc__mail[data-hit]:hover { box-shadow: 0 0 0 1px var(--ui-mrmc-board-line), 0 2px 8px -2px rgba(0, 0, 0, 0.08); }
.ui-mrmc__row[data-hit]:focus-visible, .ui-mrmc__nowin[data-hit]:focus-visible { outline: 2px solid var(--ui-mrmc-focus); outline-offset: -2px; }
.ui-mrmc__mail[data-hit]:focus-visible { outline: 2px solid var(--ui-mrmc-focus); outline-offset: 2px; }

/* ----- The window: over the mailroom only, landscape – what came in on the left, where it went on the right ----- */
.ui-mrmc__scrim { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 16px; border-radius: inherit; background: rgba(10, 10, 14, 0.1); animation: ui-mrmc-dim 200ms ease both; }
.ui-mrmc__modal { width: min(560px, 100%); max-height: 100%; overflow: auto; border-radius: calc(var(--oz-radius-lg, 10px) + 4px); background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: 0 0 0 1px var(--ui-mrmc-edge), 0 24px 56px -16px rgba(0, 0, 0, 0.3), 0 8px 20px -8px rgba(0, 0, 0, 0.12); outline: none; color: var(--ui-mrmc-text); animation: ui-mrmc-pop-in 260ms var(--ui-mrmc-ease) both; }
.ui-mrmc__sheet { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 16px; font-size: 12px; line-height: 18px; }
.ui-mrmc__intro { display: grid; align-content: start; justify-items: start; min-width: 0; }
/* The message on top, its facts below in two columns – who sent it, and where it went */
.ui-mrmc__facts { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: 24px; min-width: 0; padding: 0 2px; }
.ui-mrmc__x { position: absolute; top: 10px; right: 10px; display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--ui-mrmc-muted); cursor: pointer; transition: background-color 150ms ease, color 150ms ease; }
.ui-mrmc__x > svg { width: 12px; height: 12px; }
.ui-mrmc__x:hover { background: var(--ui-mrmc-well); color: var(--ui-mrmc-ink); }
.ui-mrmc__x:focus-visible { outline: 2px solid var(--ui-mrmc-focus); outline-offset: 2px; }
.ui-mrmc__tile { display: grid; place-items: center; width: 28px; height: 28px; margin-bottom: 10px; border-radius: 8px; background: var(--oz-surface, var(--ui-mrmc-card)); box-shadow: var(--ui-mrmc-shadow); color: var(--ui-mrmc-text); }
.ui-mrmc__tile > svg { width: 15px; height: 15px; }
/* The message itself sits in a soft gray well */
.ui-mrmc__msg { display: grid; justify-items: start; width: 100%; padding: 10px 12px 12px; border-radius: 10px; background: var(--ui-mrmc-well); }
.ui-mrmc__kicker { display: inline-flex; align-items: center; gap: 5px; color: var(--ui-mrmc-muted); font-size: 11.5px; line-height: 14px; }
.ui-mrmc__kicker > svg { width: 11px; height: 11px; }
.ui-mrmc__title { margin: 3px 0 0; color: var(--ui-mrmc-ink); font-size: 14px; font-weight: 500; line-height: 19px; overflow-wrap: anywhere; }
.ui-mrmc__body { margin: 4px 0 0; color: var(--ui-mrmc-muted); font-size: 12px; line-height: 17px; overflow-wrap: anywhere; }
.ui-mrmc__props { display: grid; grid-template-columns: 76px minmax(0, 1fr); align-items: center; width: 100%; margin: 0; }
.ui-mrmc__props dt { color: var(--ui-mrmc-muted); font-size: 12px; line-height: 24px; }
.ui-mrmc__props dd { display: flex; align-items: center; gap: 8px; min-width: 0; margin: 0; color: var(--ui-mrmc-text); font-size: 12px; line-height: 24px; }
.ui-mrmc__props dd > span:not(.ui-mrmc__mark):not(.ui-mrmc__logo):not(.ui-mrmc__swatch) { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-mrmc__props dd > svg { flex: none; width: 12px; height: 12px; color: var(--ui-mrmc-muted); }
.ui-mrmc__props .ui-mrmc__logo { width: 12px; height: 12px; }
.ui-mrmc__props .ui-mrmc__logo > svg { width: 12px; height: 12px; }
.ui-mrmc__swatch { flex: none; width: 8px; height: 8px; margin: 0 2px; border-radius: 2.5px; background: var(--t); }
.ui-mrmc__rule { display: none; }

/* The marks */
.ui-mrmc__mark { display: grid; flex: none; grid-template-columns: repeat(3, 3px); grid-auto-rows: 3px; gap: 1.5px; place-content: center; width: 16px; height: 16px; }
.ui-mrmc__mark > i { border-radius: 0.5px; background: var(--c, var(--ui-mrmc-agent)); opacity: 0; }
.ui-mrmc__mark[data-person] > i { background: var(--c, var(--ui-mrmc-ink)); }
.ui-mrmc__mark > i[data-on] { opacity: 1; }
.ui-mrmc__mark[data-busy] > i[data-on] { animation: ui-mrmc-twinkle 1200ms ease-in-out infinite; }
.ui-mrmc__mark[data-small] { width: 12px; height: 12px; grid-template-columns: repeat(3, 2.5px); grid-auto-rows: 2.5px; gap: 1px; }

/* Narrow: everything stacked, the dispatcher first, no lines */
@container ui-mrmc (max-width: 640px) {
  .ui-mrmc__board { margin-top: -32px; }
  .ui-mrmc__lines { display: none; }
  .ui-mrmc__top, .ui-mrmc__board { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .ui-mrmc__card[data-kind="hub"] { order: -1; }
  .ui-mrmc__card[data-kind="inbox"] .ui-mrmc__rows { min-height: 0; }
  .ui-mrmc__lane { height: auto; max-height: 220px; }
  .ui-mrmc__scrim { align-items: start; padding: 12px; }
  /* A tall frame on a phone: the window follows the page as it scrolls, so it is always in view */
  .ui-mrmc__modal { position: sticky; top: 72px; max-height: none; }
  .ui-mrmc__sheet { grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 16px; }
  .ui-mrmc__facts { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .ui-mrmc__rule { display: block; height: 10px; }
}

@keyframes ui-mrmc-streak { 0% { stroke-dashoffset: calc(var(--d) - var(--shift)); opacity: 0; } 12% { opacity: var(--o); } 85% { opacity: var(--o); } 100% { stroke-dashoffset: calc(var(--len) * -1 - var(--shift)); opacity: 0; } }
@keyframes ui-mrmc-in { from { opacity: 0; filter: blur(3px); transform: translateY(-6px); } }
@keyframes ui-mrmc-drop { from { opacity: 0; filter: blur(3px); transform: translateY(-14px) scale(0.98); } }
@keyframes ui-mrmc-swap { from { opacity: 0; filter: blur(3px); transform: translateY(4px); } }
@keyframes ui-mrmc-pop { 0% { transform: scale(1); } 45% { transform: scale(1.2); } 100% { transform: scale(1); } }
@keyframes ui-mrmc-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes ui-mrmc-pop-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-mrmc-dim { from { opacity: 0; } }
@keyframes ui-mrmc-spin { to { transform: rotate(360deg); } }
@keyframes ui-mrmc-twinkle { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

@media (prefers-reduced-motion: reduce) {
  .ui-mrmc *, .ui-mrmc *::before, .ui-mrmc *::after { animation: none !important; transition: none !important; }
  .ui-mrmc__light { display: none; }
  .ui-mrmc__subject[data-busy] { background: none; color: inherit; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mrmc {
  --ui-mrmc-card: #1c1c1f;
  --ui-mrmc-strong: var(--oz-ink, #ffffff);
  --ui-mrmc-ink: var(--oz-ink, rgba(255, 255, 255, 0.9));
  --ui-mrmc-text: var(--oz-muted, rgba(255, 255, 255, 0.62));
  --ui-mrmc-muted: var(--oz-muted, rgba(255, 255, 255, 0.45));
  --ui-mrmc-faint: var(--oz-placeholder, rgba(255, 255, 255, 0.28));
  --ui-mrmc-edge: var(--oz-border, rgba(255, 255, 255, 0.08));
  --ui-mrmc-board-line: var(--oz-border, #2c2c31);
  --ui-mrmc-well: var(--oz-subtle, rgba(255, 255, 255, 0.06));
  --ui-mrmc-lane: var(--oz-subtle, #161618);
  --ui-mrmc-link: var(--oz-info, #4fb0fe);
  --ui-mrmc-link-muted: rgba(255, 255, 255, 0.16);
  --ui-mrmc-accent: var(--oz-info, #4fb0fe);
  --ui-mrmc-accent-bg: color-mix(in srgb, var(--oz-blue, #4fb0fe) 16%, transparent);
  --ui-mrmc-glow: color-mix(in srgb, var(--oz-blue, #4fb0fe) 50%, transparent);
  --ui-mrmc-agent: rgba(77, 141, 255, 0.85);
  --ui-mrmc-blue: #4d8dff;
  --ui-mrmc-pink: #f06aa6;
  --ui-mrmc-amber: #f3a35a;
  --ui-mrmc-amber-bg: rgba(243, 163, 90, 0.14);
  --ui-mrmc-focus: var(--oz-focus, rgba(77, 141, 255, 0.8));
  --ui-mrmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-mrmc-lift: 0 1px 2px rgba(0, 0, 0, 0.4);
}
`,ae=()=>(0,r.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`52 42 88 66`,children:[(0,r.jsx)(`path`,{fill:`#4285F4`,d:`M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6`}),(0,r.jsx)(`path`,{fill:`#34A853`,d:`M120 108h14c3.32 0 6-2.69 6-6V59l-20 15`}),(0,r.jsx)(`path`,{fill:`#FBBC04`,d:`M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2`}),(0,r.jsx)(`path`,{fill:`#EA4335`,d:`M72 74V48l24 18 24-18v26L96 92`}),(0,r.jsx)(`path`,{fill:`#C5221F`,d:`M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2`})]}),b=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,r.jsx)(`rect`,{width:`24`,height:`24`,rx:`6`,fill:`#1F8DED`}),(0,r.jsx)(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,fill:`#fff`}),(0,r.jsx)(`path`,{transform:`translate(3.5 3.5) scale(0.7083)`,fill:`#1F8DED`,d:`M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z`})]}),x=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 49.883 49.877`,fill:`none`,"aria-hidden":`true`,children:[(0,r.jsxs)(`g`,{transform:`translate(0 0)`,children:[(0,r.jsx)(`path`,{d:`M18.3549 10.4784C15.4713 10.4784 13.1157 8.12279 13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V10.4784H18.3549Z`,fill:`#36C5F0`}),(0,r.jsx)(`path`,{d:`M18.3575 13.12C21.2411 13.12 23.5967 15.4756 23.5967 18.3592C23.5967 21.2428 21.2411 23.5984 18.3575 23.5984H5.2392C2.35561 23.5984 0 21.2428 0 18.3592C0 15.4756 2.35561 13.12 5.2392 13.12H18.3575Z`,fill:`#36C5F0`})]}),(0,r.jsxs)(`g`,{transform:`translate(26.28 0)`,children:[(0,r.jsx)(`path`,{d:`M13.1244 18.3592C13.1244 15.4756 15.48 13.12 18.3636 13.12C21.2472 13.12 23.6028 15.4756 23.6028 18.3592C23.6028 21.2428 21.2472 23.5984 18.3636 23.5984H13.1244V18.3592Z`,fill:`#2EB67D`}),(0,r.jsx)(`path`,{d:`M10.4785 18.3575C10.4785 21.2411 8.12286 23.5967 5.23927 23.5967C2.35568 23.5967 7.4362e-05 21.2411 7.4362e-05 18.3575V5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0C8.12286 0 10.4785 2.35561 10.4785 5.2392V18.3575Z`,fill:`#2EB67D`})]}),(0,r.jsxs)(`g`,{transform:`translate(0 26.28)`,children:[(0,r.jsx)(`path`,{d:`M10.4784 5.2392C10.4784 8.12279 8.12279 10.4784 5.2392 10.4784C2.35561 10.4784 0 8.12279 0 5.2392C0 2.35561 2.35561 0 5.2392 0H10.4784V5.2392Z`,fill:`#E01E5A`}),(0,r.jsx)(`path`,{d:`M13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V18.3575C23.5941 21.2411 21.2385 23.5967 18.3549 23.5967C15.4713 23.5967 13.1157 21.2411 13.1157 18.3575V5.2392Z`,fill:`#E01E5A`})]}),(0,r.jsxs)(`g`,{transform:`translate(26.28 26.28)`,children:[(0,r.jsx)(`path`,{d:`M5.23927 13.1157C8.12286 13.1157 10.4785 15.4713 10.4785 18.3549C10.4785 21.2385 8.12286 23.5941 5.23927 23.5941C2.35568 23.5941 7.4362e-05 21.2385 7.4362e-05 18.3549V13.1157H5.23927Z`,fill:`#ECB22E`}),(0,r.jsx)(`path`,{d:`M5.23927 10.4784C2.35568 10.4784 7.4362e-05 8.12279 7.4362e-05 5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0H18.3576C21.2412 0 23.5968 2.35561 23.5968 5.2392C23.5968 8.12279 21.2412 10.4784 18.3576 10.4784H5.23927Z`,fill:`#ECB22E`})]})]}),S=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`#5E6AD2`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z`})}),C=()=>(0,r.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`#FF7A59`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z`})}),w=()=>(0,r.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,r.jsx)(`rect`,{width:`24`,height:`24`,rx:`6`,fill:`#635BFF`}),(0,r.jsx)(`path`,{fill:`#fff`,transform:`translate(5 5) scale(0.5833)`,d:`M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z`})]}),T={label:`Gmail`,icon:(0,r.jsx)(ae,{})},E={label:`Intercom`,icon:(0,r.jsx)(b,{})},D={label:`Slack`,icon:(0,r.jsx)(x,{})},O={label:`Linear`,icon:(0,r.jsx)(S,{})},k={label:`HubSpot`,icon:(0,r.jsx)(C,{})},oe={label:`Stripe`,icon:(0,r.jsx)(w,{})},A=[{id:`billing`,name:`Billing`,count:9,agents:[{id:`refunds`,name:`Refunds`},{id:`invoices`,name:`Invoices`}]},{id:`support`,name:`Support`,count:14,agents:[{id:`access`,name:`Account access`},{id:`bugs`,name:`Bug triage`}]},{id:`sales`,name:`Sales`,count:6,agents:[{id:`leads`,name:`New leads`},{id:`renewals`,name:`Renewals`}]}],se=[{id:`e1`,from:`Mia Lindqvist`,subject:`Refund for a cancelled seat`,source:T,at:`1h`,to:`refunds`,why:`refund`,state:`routed`,body:`I cancelled one of our five seats on the 2nd but was still billed for it this month.`},{id:`e2`,from:`Kai Fischer`,subject:`SSO login loops back`,source:E,at:`40m`,to:`access`,why:`login`,state:`routed`,body:`Since this morning our SSO login sends everyone back to the sign-in page.`},{id:`e3`,from:`Helio Labs`,subject:`Demo for our team?`,source:k,at:`35m`,to:`leads`,why:`new team`,state:`routed`,body:`We're a team of 12 designers and would love a walkthrough this week.`},{id:`e4`,from:`#billing-ops`,subject:`Invoice shows wrong address`,source:D,at:`20m`,to:`invoices`,why:`invoice`,state:`routed`,body:`The address on invoice INV-2041 is our old office. Can you reissue it?`},{id:`e5`,from:`ENG-2171`,subject:`CSV import drops rows`,source:O,at:`12m`,to:`bugs`,why:`bug report`,state:`routed`,body:`Importing a 20k-row CSV silently drops about 300 rows at the end.`}],j=[{id:`m1`,from:`Lena Park`,subject:`Charged twice for March`,source:oe,at:`1m`,to:`refunds`,why:`double charge`,body:`My card was charged twice on March 3rd for the same Pro plan.`},{id:`m2`,from:`Northwind Ops`,subject:`Need a VAT invoice for Q1`,source:T,at:`3m`,to:`invoices`,why:`invoice`,body:`Our finance team needs a VAT invoice covering January to March.`},{id:`m3`,from:`Tomás Ruiz`,subject:`Reset link never arrives`,source:E,at:`4m`,to:`access`,why:`login`,body:`I requested a reset link three times, nothing arrives – not even in spam.`},{id:`m4`,from:`Dana Okafor`,subject:`Can we pause instead of cancel?`,source:T,at:`5m`,to:`you`,body:`We'd like to pause our plan for two months instead of cancelling. Is that possible?`},{id:`m5`,from:`#eng-alerts`,subject:`Export crashes on large files`,source:D,at:`6m`,to:`bugs`,why:`crash`,body:`Exports over 50 MB crash with a 502 since yesterday's release.`},{id:`m6`,from:`Aiko Tanaka`,subject:`Pricing for 40 seats?`,source:k,at:`now`,to:`leads`,why:`40 seats`,body:`What would 40 seats cost on the annual plan, and is SSO included?`},{id:`m7`,from:`Bram de Vries`,subject:`Our plan renews next week`,source:T,at:`now`,to:`renewals`,why:`renewal`,body:`Our plan renews on the 18th – we'd like to move to annual billing first.`},{id:`m8`,from:`Sofia Marin`,subject:`Locked out after 2FA change`,source:T,at:`now`,to:`access`,why:`2FA`,body:`I changed phones and now the 2FA codes don't work anymore.`}],M=4,N=2,ce=1300,P=j.length,F=3;function I(e){let t=Math.floor(e/N),n=e%N;return[...se,...j.flatMap((e,r)=>{if(r>=M+t+ +(n>=1))return[];let i=r<t?`routed`:r===t?n===0?`reading`:`routing`:`new`;return[{...e,state:i}]})]}function L(){let[e,t]=(0,n.useState)(-1),[i,a]=(0,n.useState)(0);return(0,n.useEffect)(()=>{let e=setInterval(()=>{t(e=>e+1>=P*N+F?(a(e=>e+1),0):e+1)},ce);return()=>clearInterval(e)},[]),(0,r.jsx)(`div`,{className:`mrm-demo`,children:(0,r.jsx)(y,{mail:I(e<0?3:e),teams:A,dispatcher:{id:`courier`,name:`Dispatcher`,role:`Sorts every request`}},i)})}export{L as default};
