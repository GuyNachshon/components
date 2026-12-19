import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { ApprovalRequest } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [status, setStatus] = useState<'pending' | 'approved' | 'denied'>('pending');
  return (
    <ApprovalRequest
      motion={appearance.motion}
      requestId="publish-v1"
      title="Publish the release notes?"
      description="The agent has prepared a draft. Review the destination before allowing this action."
      scope={[
        { label: 'Destination', value: 'Project changelog' },
        { label: 'Access', value: 'Public' },
        { label: 'Permission', value: 'Publish this draft once' },
      ]}
      consequence="The release notes will become visible to anyone with the link."
      acknowledgement="I have reviewed the draft and destination"
      status={status}
      onDecide={(_, decision) => setStatus(decision === 'approve' ? 'approved' : 'denied')}
    />
  );
}
