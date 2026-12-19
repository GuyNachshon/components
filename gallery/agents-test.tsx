import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ApprovalRequest, AssumptionReview, AgentRunControls, AgentTransferRequest, type AgentAssumption } from '../src/index.js';
function App() {
  const [fail, setFail] = useState(true);
  const [delay, setDelay] = useState(false);
  const [revision, setRevision] = useState(1);
  const [optional, setOptional] = useState(true);
  const [events, setEvents] = useState<string[]>([]);
  const [runStatus, setRunStatus] = useState<'running' | 'paused'>('running');
  const [assumptions, setAssumptions] = useState<AgentAssumption[]>([{ id: 'audience', label: 'Audience', value: 'Everyone', status: 'unreviewed' }]);
  const finish = useRef<() => void>(() => {});
  async function request(value: string) {
    if (fail) throw new Error('Request rejected');
    setEvents(current => [...current, value]);
    if (delay) await new Promise<void>(resolve => { finish.current = resolve; });
  }
  return <>
    <label><input type="checkbox" checked={fail} onChange={event => setFail(event.target.checked)} />Fail requests</label>
    <label><input type="checkbox" checked={delay} onChange={event => setDelay(event.target.checked)} />Delay requests</label>
    <button onClick={() => finish.current()}>Resolve request</button><button onClick={() => setRevision(current => current + 1)}>New revision</button><button onClick={() => setRunStatus('paused')}>Confirm pause</button>
    <output aria-label="Requests">{JSON.stringify(events)}</output>
    <ApprovalRequest requestId={`approval-${revision}`} title="Publish notes" scope={[{ label: 'Destination', value: `Workspace ${revision}` }]} consequence="Notes become public." acknowledgement="I reviewed the destination" status="pending" onDecide={(id, decision) => request(`${id}:${decision}`)} />
    <AssumptionReview assumptions={assumptions} onResolve={async (id, resolution) => { await request(`${id}:${resolution.value}`); setAssumptions(current => current.map(item => item.id === id ? { ...item, ...resolution } : item)); }} />
    <AgentRunControls runId="run" title="Research session" canPause status={runStatus} onAction={(id, action) => request(`${id}:${action}`)} />
    <AgentTransferRequest handoffId={`handoff-${revision}`} title="Transfer research" from="Researcher" to="Writer" reason="Writing needs the reviewed context." status="pending" context={[{ id: 'brief', label: 'Brief', detail: 'A summary for first-time users.' }]} onDecide={(id, decision) => request(`${id}:${decision}`)} />
    <section aria-label="Read-only components"><AgentRunControls runId="readonly" title="Read-only session" status="running" /><ApprovalRequest requestId="expired" title="Expired permission" status="expired" scope={[]} consequence="Unavailable." /></section>
  </>;
}
createRoot(document.getElementById('root')!).render(<App />);
