# PermissionRequest

A card where an agent asks before acting, with a risk badge, preview, scope and duration choices, and approve or deny buttons.

- Group: Oversight
- Import: `import { PermissionRequest } from "@guynachshon/components/PermissionRequest";`
- Copy the source: `npx github:GuyNachshon/components add PermissionRequest`
- Source: `src/PermissionRequest.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agent * | `{name:string;model?:string;avatar?:ReactNode}` |  |  |
| action * | `string` |  |  |
| target | `string` |  |  |
| toolIcon | `ReactNode` |  |  |
| risk | `'safe'\|'risky'\|'destructive'` |  |  |
| reason | `string` |  |  |
| preview | `PermissionPreview[]` |  |  |
| previewTitle | `string` |  |  |
| previewLimit | `number` |  |  |
| scopes | `PermissionScope[]` |  |  |
| scope | `PermissionScope` |  |  |
| defaultScope | `PermissionScope` |  |  |
| onScopeChange | `(scope:PermissionScope)=>void` |  |  |
| duration | `number` |  |  |
| decision | `PermissionDecision\|null` |  |  |
| onDecisionChange | `(decision:PermissionDecision\|null)=>void` |  |  |
| now | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
