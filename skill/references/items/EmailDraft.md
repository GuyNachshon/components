# EmailDraft

An agent-written email awaiting review, with a switchable recipient, removable attachment, tone variants, inline editing, and send or discard buttons.

- Group: Apps
- Import: `import { EmailDraft } from "@guynachshon/components/EmailDraft";`
- Copy the source: `npx github:GuyNachshon/components add EmailDraft`
- Source: `src/EmailDraft.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| reference | `string` |  | Reference of the record, e.g. a subscription or invoice number |
| account | `string` |  | Account or company under the reference |
| amount | `string` |  | Amount shown on the right |
| status | `string` |  | Status chip next to the reference |
| agent | `string` |  | Who wrote the draft |
| contacts * | `DraftContact[]` |  |  |
| attachment | `string \| null` | `null` |  |
| tones * | `DraftTone[]` |  | Text variants to switch between – the first one is shown first |
| link | `{ label: string; href: string }` |  | Label and target of the link appended to the email |
| onSend | `(email: { to: DraftContact; body: string; attachment: string \| null }) => void \| Promise<void>` |  |  |
| onDiscard | `() => void \| Promise<void>` |  |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import { EmailDraft } from '@guynachshon/components/EmailDraft';
const contacts = [{ name: 'Alex', email: 'alex@example.com' }];
const tones = [
  { id: 'brief', label: 'Brief', body: () => 'The project is ready for your review.' },
];
export default function Example() {
  const [sent, setSent] = useState('');
  return (
    <>
      <EmailDraft
        reference="Project update"
        contacts={contacts}
        tones={tones}
        onSend={async ({ to }) => {
          setSent(`Demo: prepared email for ${to.email}. No email was sent.`);
        }}
      />
      <p role="status">{sent}</p>
    </>
  );
}
```
