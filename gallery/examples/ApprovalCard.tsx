import { useState } from 'react';
import { ApprovalCard } from '@guynachshon/components/ApprovalCard';
export default function Example() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'denied'>('pending'),
    [message, setMessage] = useState('Waiting for your decision');
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'grid', gap: 16 }}>
      <ApprovalCard
        title="Publish the release notes"
        description="The draft is ready. Review the destination before publishing."
        risk="medium"
        details={[
          { label: 'Destination', value: 'Product updates' },
          { label: 'Audience', value: 'Workspace members' },
        ]}
        status={status}
        onApprove={({ always }) => {
          setStatus('approved');
          setMessage(`Approved; always: ${always}`);
        }}
        onDeny={({ reason }) => {
          setStatus('denied');
          setMessage(`Denied: ${reason}`);
        }}
        onEdit={() => setMessage('Edit requested')}
      />
      <output>{message}</output>
      <button
        onClick={() => {
          setStatus('pending');
          setMessage('Waiting for your decision');
        }}
      >
        Reset decision
      </button>
    </div>
  );
}
