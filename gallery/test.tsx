import {useState,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {type ThreadMessage, EmailDraft, TipsPanel, SmartRecommendation, DecisionInbox, CommentThread, ProgressTracker, MessageActions, AlertDialog, ReactionBar, ModelWheel, ModelOrbit, IntegrationGrid, IntegrationBeam, LayerStack} from '../src/index.js';
const contacts=[{name:'Taylor',email:'taylor@example.com'}];
const tones=[{id:'brief',label:'Brief',body:()=> 'Please review this draft.'}];
const initial=[{id:'1',author:{name:'Taylor'},createdAt:0,text:'Original message'}];
function App(){
 const [fail,setFail]=useState(true),[updated,setUpdated]=useState(false);
 const [persisted,setPersisted]=useState<ThreadMessage[]>([]);
 const [regenerations,setRegenerations]=useState(0);
 const finishReply=useRef<()=>void>(()=>{}), finishRegeneration=useRef<()=>void>(()=>{});
 const action=async()=>{if(fail)throw new Error('Operation failed');};
 return <>
  <label><input type="checkbox" checked={fail} onChange={e=>setFail(e.target.checked)}/>Fail operations</label>
  <button onClick={()=>setUpdated(true)}>Update server data</button>
  <section data-testid="deferred-thread"><CommentThread messages={persisted} currentUser={{name:'You'}} onReply={(_,message)=>new Promise<void>(resolve=>{setPersisted(current=>[...current,message]);finishReply.current=resolve;})}/><button onClick={()=>finishReply.current()}>Complete reply</button></section>
  <section data-testid="regenerate"><MessageActions actions={['regenerate']} onRegenerate={()=>new Promise<void>(resolve=>{setRegenerations(count=>count+1);finishRegeneration.current=resolve;})}/><output>{regenerations}</output><button onClick={()=>finishRegeneration.current()}>Complete regeneration</button></section>
  <section data-testid="alert"><AlertDialog title="Confirm action" trigger={<button>Open confirmation</button>} onConfirm={action}/></section>
  <section data-testid="reactions"><ReactionBar actions={['like']} reactions={{like:{count:2}}} onReact={action}/></section>
  <section data-testid="email"><EmailDraft contacts={contacts} tones={tones} onSend={action} onDiscard={action}/></section>
  <section data-testid="tips"><TipsPanel tips={[{id:'tip',title:'Enable alerts',description:'Get updates',action:'Enable',onAction:action}]}/></section>
  <section data-testid="recommendation"><SmartRecommendation options={[{id:'rec',label:'Weekly summary',reason:'Fewer notifications',signal:3}]} onAccept={action} onUndo={action}/></section>
  <section data-testid="decision"><DecisionInbox decisions={[{id:'decision',title:'Publish?',primary:'Publish',secondary:'Later'}]} onDecide={action}/></section>
  <section data-testid="thread"><CommentThread messages={updated?[{...initial[0],text:'Updated from server'}]:initial} currentUser={{name:'You'}} onReply={action}/></section>
  <section data-testid="progress"><ProgressTracker steps={[{id:'step',label:'Review',done:updated}]}/></section>
  <section data-testid="copy"><MessageActions text="Copy me" actions={['copy']}/></section>
  <section data-testid="unavailable"><MessageActions actions={['regenerate','speak','feedback']}/><EmailDraft contacts={contacts} tones={tones}/></section>
  <section data-testid="empty"><ModelWheel models={[]}/><ModelOrbit models={[]}/><IntegrationGrid logos={[]}/><IntegrationBeam center={{name:'Project'}}/><LayerStack items={[]}/></section>
 </>;
}
createRoot(document.getElementById('root')!).render(<App/>);
