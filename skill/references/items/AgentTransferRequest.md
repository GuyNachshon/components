# AgentTransferRequest

A card asking you to accept or decline an agent handing a task to another agent, listing the reason and context to transfer.

- Group: Agents
- Import: `import { AgentTransferRequest } from "@guynachshon/components/AgentTransferRequest";`
- Copy the source: `npx github:GuyNachshon/components add AgentTransferRequest`
- Source: `src/AgentTransferRequest.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |
| handoffId * | `string` |  |  |
| from * | `string` |  |  |
| to * | `string` |  |  |
| reason * | `ReactNode` |  |  |
| context * | `{ id: string; label: string; detail?: ReactNode }[]` |  |  |
| status * | `'pending' \| 'accepted' \| 'declined'` |  |  |
| onDecide | `(handoffId: string, decision: 'accept' \| 'decline') => void \| Promise<void>` |  |  |
| title | `string` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { AgentTransferRequest } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [status, setStatus] = useState<'pending' | 'accepted' | 'declined'>('pending');
  return (
    <AgentTransferRequest
      motion={appearance.motion}
      handoffId="review-handoff"
      from="Research assistant"
      to="Writing assistant"
      reason="Research is ready. Transfer the selected context to prepare a draft."
      context={[
        {
          id: 'brief',
          label: 'Your brief',
          detail: 'Write an introductory guide for first-time users.',
        },
        {
          id: 'sources',
          label: 'Reviewed sources',
          detail: 'Three selected documents and their source references.',
        },
        {
          id: 'open',
          label: 'Open questions',
          detail: 'The intended publishing date still needs confirmation.',
        },
      ]}
      status={status}
      onDecide={(_, decision) => setStatus(decision === 'accept' ? 'accepted' : 'declined')}
    />
  );
}
```
