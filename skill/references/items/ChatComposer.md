# ChatComposer

A chat message box with dictation, a model picker, an approval-mode picker, file attachments, a folder selector, and connectable apps, plus send.

- Group: AI & models
- Import: `import { ChatComposer } from "@guynachshon/components/ChatComposer";`
- Copy the source: `npx github:GuyNachshon/components add ChatComposer`
- Source: `src/ChatComposer.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| placeholder | `string` |  |  |
| dictation | `string` |  |  |
| models | `ChatComposerModel[]` |  |  |
| onSend | `(message:string,options:{model:string})=>void` |  |  |
| onModelChange | `(model:ChatComposerModel)=>void` |  |  |
| onAttach | `(id:string)=>void` |  |  |
| approval | `ChatComposerApproval` |  |  |
| onApprovalChange | `(approval:ChatComposerApproval)=>void` |  |  |
| onLearnMore | `()=>void` |  |  |
| folders | `string[]` |  |  |
| folder | `string\|null` |  |  |
| onFolderChange | `(folder:string\|null)=>void` |  |  |
| apps | `ChatComposerApp[]` |  |  |
| connectedApps | `string[]` |  |  |
| onAppsChange | `(apps:string[])=>void` |  |  |
| foot | `ReactNode` |  |  |
| tray | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ChatComposer } from '@guynachshon/components/ChatComposer';
export default function ChatComposerExample() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ChatComposer
        placeholder="Start by typing..."
        folders={['Q3 Campaign', 'Research']}
        onSend={(message) => console.log(message)}
      />
    </div>
  );
}
```
