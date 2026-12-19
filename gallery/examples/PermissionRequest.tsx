import { useState } from 'react';
import {
  PermissionRequest,
  type PermissionDecision,
} from '@guynachshon/components/PermissionRequest';
export default function Example() {
  const [decision, setDecision] = useState<PermissionDecision | null>(null);
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <PermissionRequest
        agent={{ name: 'Workspace assistant' }}
        action="update project notes"
        target="Project Atlas"
        reason="Add the reviewed summary to the shared project notes."
        preview={[{ id: 'summary', label: 'Update summary.md', meta: '1 file' }]}
        decision={decision}
        onDecisionChange={setDecision}
        duration={60}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {decision
          ? `Decision recorded: ${decision.allow ? 'allow' : 'deny'}`
          : 'Choose the permission scope.'}
      </p>
    </div>
  );
}
