import { useState } from 'react';
import { AgentHandoff } from '@guynachshon/components';
export default function Example() {
  const [status, setStatus] = useState<'pending' | 'accepted' | 'declined'>('pending');
  return <AgentHandoff handoffId="review-handoff" from="Research assistant" to="Writing assistant" reason="Research is ready. Transfer the selected context to prepare a draft." context={[{ id: 'brief', label: 'Your brief', detail: 'Write an introductory guide for first-time users.' }, { id: 'sources', label: 'Reviewed sources', detail: 'Three selected documents and their source references.' }, { id: 'open', label: 'Open questions', detail: 'The intended publishing date still needs confirmation.' }]} status={status} onDecide={(_, decision) => setStatus(decision === 'accept' ? 'accepted' : 'declined')} />;
}
