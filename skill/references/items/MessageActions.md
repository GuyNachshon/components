# MessageActions

A row of actions under an AI chat message: copy, regenerate with version switcher, thumbs up or down with feedback reasons, and read aloud.

- Group: Apps
- Import: `import { MessageActions } from "@guynachshon/components/MessageText";`
- Copy the source: `npx github:GuyNachshon/components add MessageText`
- Source: `src/MessageText.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| text | `string` |  | The message text – copied to the clipboard by Copy and used to time Read aloud |
| actions | `MessageActionKey[]` | `DEFAULT_ACTIONS` | Which actions to show, in this order |
| versions | `number \| string[]` |  | All versions of the message, or just how many there are. From 2 on the version switcher shows |
| version | `number` |  | Controlled version (0-based index) |
| defaultVersion | `number` |  | Starting version when uncontrolled – defaults to the newest |
| onVersionChange | `(index: number) => void` |  | Called with the version index picked in the switcher |
| onCopy | `(text?: string) => void` |  | Called after Copy, with `text` |
| onRegenerate | `() => void \| Promise<void>` |  | Called when Regenerate is pressed – add a version and the switcher jumps to it |
| regenerating | `boolean` | `false` | Keeps the regenerate arrow spinning while a new version is written |
| onFeedback | `(kind: FeedbackKind \| null, reason?: string) => void` |  | "up" or "down" when a thumb is pressed, null when it is taken back, and "down" with a reason when the feedback row is sent |
| reasons | `string[]` | `DEFAULT_REASONS` | Quick reasons in the feedback row. "Other" opens a small text field |
| onSpeak | `(playing: boolean) => void` |  | Called with true when Read aloud starts and false when it stops |
| speaking | `boolean` |  | Controlled playing state, e.g. tied to your speech player |
| quiet | `boolean` | `true` | Faded until the message is hovered (default true). Put data-ui-message on the message wrapper |
| label | `string` | `"Message actions"` | Accessible name of the bar |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { MessageText, MessageActions } from '@guynachshon/components/MessageText';
export default function Example() {
  return (
    <div style={{ maxWidth: 440, fontSize: 14, lineHeight: 1.6 }}>
      <MessageText version={1}>
        <p>
          Here is your <strong>weekly summary</strong>.
        </p>
        <ul>
          <li>Three projects shipped</li>
          <li>Two reviews completed</li>
        </ul>
        <p>The remaining tasks are ready for your review.</p>
      </MessageText>
      <MessageActions
        actions={['copy']}
        text="Weekly summary: three projects shipped, two reviews completed."
      />
    </div>
  );
}
```
