# MemoryPanel

A list of saved memories grouped by category where the user can add, edit, pause, forget with undo, and turn memory on or off.

- Group: AI & models
- Import: `import { MemoryPanel } from "@guynachshon/components/MemoryPanel";`
- Copy the source: `npx github:GuyNachshon/components add MemoryPanel`
- Source: `src/MemoryPanel.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| memories * | `MemoryPanelMemory[]` |  |  |
| onChange * | `(memories:MemoryPanelMemory[])=>void` |  |  |
| onAdd | `(memory:MemoryPanelMemory)=>void` |  |  |
| onEdit | `(id:string,text:string)=>void` |  |  |
| onPause | `(id:string,paused:boolean)=>void` |  |  |
| onForget | `(id:string)=>void` |  |  |
| onRestore | `(memory:MemoryPanelMemory)=>void` |  |  |
| enabled | `boolean` |  |  |
| defaultEnabled | `boolean` |  |  |
| onEnabledChange | `(enabled:boolean)=>void` |  |  |
| categories | `string[]` |  |  |
| title | `string` |  |  |
| maxHeight | `number` |  |  |
| undoFor | `number` |  |  |
| addedSource | `string` |  |  |
| createMemory | `(text:string,category:string)=>MemoryPanelMemory` |  |  |
| action | `{label:string;onClick:()=>void}` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { MemoryPanel, type MemoryPanelMemory } from '@guynachshon/components/MemoryPanel';
export default function Example() {
  const [memories, setMemories] = useState<MemoryPanelMemory[]>([
    {
      id: 'tone',
      text: 'Keep project updates concise',
      category: 'Preferences',
      source: 'Project brief',
      date: 'Dec 18',
    },
    {
      id: 'review',
      text: 'Review drafts on Fridays',
      category: 'Workflow',
      source: 'Team agreement',
      date: 'Dec 19',
    },
  ]);
  const [enabled, setEnabled] = useState(true);
  return (
    <div style={{ width: '100%' }}>
      <MemoryPanel
        memories={memories}
        onChange={setMemories}
        enabled={enabled}
        onEnabledChange={setEnabled}
        categories={['Preferences', 'Workflow']}
        createMemory={(text, category) => ({
          id: crypto.randomUUID(),
          text,
          category,
          source: 'Added in gallery',
          date: 'Today',
        })}
      />
      <output aria-label="Memory record count">{memories.length}</output>
    </div>
  );
}
```
