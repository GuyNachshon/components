# MailCompose

An email composer with recipients, subject, and body, where an agent can animate writing a draft, take prompts, switch models, and send.

- Group: Apps
- Import: `import { MailCompose } from "@guynachshon/components/MailCompose";`
- Copy the source: `npx github:GuyNachshon/components add MailCompose`
- Source: `src/MailCompose.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| subject | `string` |  |  |
| from | `MailPerson` |  |  |
| to | `MailPerson[]` |  |  |
| contacts | `MailPerson[]` |  |  |
| lines | `MailSegment[][]` |  |  |
| writing | `boolean` |  |  |
| speed | `number` |  |  |
| onWritten | `()=>void` |  |  |
| agent | `{id:string;name:string;color?:string}` |  |  |
| model | `MailModel` |  |  |
| models | `MailModel[]` |  |  |
| onModelChange | `(model:MailModel)=>void` |  |  |
| activity | `string` |  |  |
| onDraft | `()=>void` |  |  |
| onPrompt | `(prompt:string)=>void` |  |  |
| promptPlaceholder | `string` |  |  |
| onChange | `(draft:{subject:string;text:string})=>void` |  |  |
| onRecipientsChange | `(people:MailPerson[])=>void` |  |  |
| onAttach | `(files:File[])=>void` |  |  |
| onSend | `(mail:ComposedMail)=>void\|Promise<void>` |  |  |
| onDiscard | `()=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { MailCompose } from '@guynachshon/components/MailCompose';
const recipient = { id: 'alex', name: 'Alex Rivera', email: 'alex@example.com' };
export default function Example() {
  const [event, setEvent] = useState('Edit the draft before sending.');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <MailCompose
        subject="Project update"
        to={[recipient]}
        contacts={[recipient, { id: 'sam', name: 'Sam Lee', email: 'sam@example.com' }]}
        lines={[['Hi Alex,'], ['The draft is ready for your review.'], ['Thanks!']]}
        agent={{ id: 'assistant', name: 'Assistant' }}
        onRecipientsChange={(people) => setEvent(`${people.length} recipients`)}
        onSend={(mail) =>
          setEvent(
            `Sent ${mail.subject} to ${mail.to.length} recipients with ${mail.files.length} attachments`,
          )
        }
        onDiscard={() => setEvent('Draft discarded')}
        onPrompt={(prompt) => setEvent(`Draft request: ${prompt}`)}
      />
      <p role="status" style={{ fontSize: 12, color: '#737373', marginTop: 16 }}>
        {event}
      </p>
    </div>
  );
}
```
