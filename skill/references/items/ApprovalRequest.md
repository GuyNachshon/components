# ApprovalRequest

A permission request showing the action, its scope, the consequence and an optional acknowledgement checkbox, with allow and deny buttons and a resulting status.

- Group: Oversight
- Import: `import { ApprovalRequest } from "@guynachshon/components/ApprovalRequest";`
- Copy the source: `npx github:GuyNachshon/components add ApprovalRequest`
- Source: `src/ApprovalRequest.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |
| requestId * | `string` |  | A new ID is required for every change to the action or its scope. |
| title * | `string` |  |  |
| description | `ReactNode` |  |  |
| scope * | `{ label: string; value: ReactNode }[]` |  |  |
| consequence * | `ReactNode` |  |  |
| status * | `'pending' \| 'approved' \| 'denied' \| 'expired'` |  |  |
| onDecide | `(requestId: string, decision: 'approve' \| 'deny') => void \| Promise<void>` |  |  |
| acknowledgement | `string` |  | Optional explicit acknowledgement for consequential actions. |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
