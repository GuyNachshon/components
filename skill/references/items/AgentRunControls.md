# AgentRunControls

A control bar for one agent run showing title and status with pause, resume and stop buttons that request transitions until the app confirms.

- Group: Agents
- Import: `import { AgentRunControls } from "@guynachshon/components/AgentRunControls";`
- Copy the source: `npx github:GuyNachshon/components add AgentRunControls`
- Source: `src/AgentRunControls.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |
| runId * | `string` |  |  |
| title * | `string` |  |  |
| status * | `AgentRunStatus` |  |  |
| detail | `string` |  |  |
| onAction | `(runId: string, action: 'pause' \| 'resume' \| 'stop' \| 'retry') => void \| Promise<void>` |  | Requests a transition; the app must update status when the backend confirms it. |
| canPause | `boolean` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { AgentRunControls, type AgentRunStatus } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [status, setStatus] = useState<AgentRunStatus>('running');
  return (
    <AgentRunControls
      motion={appearance.motion}
      runId="document-review"
      title="Reviewing your documents"
      status={status}
      canPause
      detail="Demo session: actions update local state. In your app, update status from backend acknowledgements."
      onAction={(_, action) =>
        setStatus(action === 'pause' ? 'paused' : action === 'stop' ? 'stopped' : 'running')
      }
    />
  );
}
```
