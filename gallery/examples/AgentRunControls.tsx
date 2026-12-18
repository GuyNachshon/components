import { useState } from 'react';
import { AgentRunControls, type AgentRunStatus } from '@guynachshon/components';
export default function Example() {
  const [status, setStatus] = useState<AgentRunStatus>('running');
  return <AgentRunControls runId="document-review" title="Reviewing your documents" status={status} canPause detail="Demo session: actions update local state. In your app, update status from backend acknowledgements." onAction={(_, action) => setStatus(action === 'pause' ? 'paused' : action === 'stop' ? 'stopped' : 'running')} />;
}
