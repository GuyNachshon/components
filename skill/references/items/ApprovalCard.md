# ApprovalCard

A card where an agent asks before acting, with a risk badge, detail rows, and approve or deny buttons with always-allow and denial reason.

- Group: Oversight
- Import: `import { ApprovalCard } from "@guynachshon/components/ApprovalCard";`
- Copy the source: `npx github:GuyNachshon/components add ApprovalCard`
- Source: `src/ApprovalCard.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title * | `string` |  |  |
| description | `ReactNode` |  |  |
| risk | `'low'\|'medium'\|'high'` |  |  |
| icon | `ReactNode` |  |  |
| details | `ApprovalDetail[]` |  |  |
| preview | `ReactNode` |  |  |
| children | `ReactNode` |  |  |
| status | `'pending'\|'approved'\|'denied'` |  |  |
| defaultStatus | `'pending'\|'approved'\|'denied'` |  |  |
| onApprove | `(options:{always:boolean})=>void\|Promise<void>` |  |  |
| onDeny | `(options:{reason:'user'\|'timeout'})=>void` |  |  |
| onEdit | `()=>void` |  |  |
| expiresIn | `number` |  |  |
| onExpire | `()=>void` |  |  |
| allowAlways | `boolean` |  |  |
| alwaysLabel | `string` |  |  |
| approveLabel | `string` |  |  |
| denyLabel | `string` |  |  |
| editLabel | `string` |  |  |
| shortcuts | `boolean` |  |  |
| label | `ReactNode` |  |  |
| actions | `'card'\|'tray'` |  |  |
| resolvedAt | `number` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
