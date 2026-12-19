# IntegrationPicker

A searchable list of integrations where the user selects one and connects, disconnects, or explores it, with back and close actions.

- Group: Apps
- Import: `import { IntegrationPicker } from "@guynachshon/components/IntegrationPicker";`
- Copy the source: `npx github:GuyNachshon/components add IntegrationPicker`
- Source: `src/IntegrationPicker.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| integrations * | `IntegrationPickerItem[]` |  |  |
| appName * | `string` |  |  |
| appIcon * | `ReactNode` |  |  |
| selected | `string` |  |  |
| defaultSelected | `string` |  |  |
| onSelect | `(id:string)=>void` |  |  |
| onToggle | `(id:string,connected:boolean)=>void` |  |  |
| onExplore | `(id:string)=>void` |  |  |
| onBack | `()=>void` |  |  |
| onClose | `()=>void` |  |  |
| labels | `{title?:string;search?:string;connect?:string;disconnect?:string;explore?:string}` |  |  |
| action | `'explore'\|'connect'` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import {
  IntegrationPicker,
  type IntegrationPickerItem,
} from '@guynachshon/components/IntegrationPicker';
export default function Example() {
  const [items, setItems] = useState<IntegrationPickerItem[]>([
    {
      id: 'docs',
      name: 'Documents',
      category: 'Knowledge',
      domain: 'docs.example.com',
      description: 'Bring shared project documents into your workspace.',
      features: ['Search project notes', 'Read selected documents'],
      connected: true,
    },
    {
      id: 'calendar',
      name: 'Calendar',
      category: 'Scheduling',
      domain: 'calendar.example.com',
      description: 'Coordinate time with your team.',
    },
  ]);
  const [explored, setExplored] = useState('');
  return (
    <>
      <IntegrationPicker
        integrations={items}
        appName="Workspace"
        appIcon={<span>W</span>}
        onToggle={(id, connected) =>
          setItems((items) => items.map((item) => (item.id === id ? { ...item, connected } : item)))
        }
        onExplore={setExplored}
      />
      <output aria-label="Explored integration">{explored}</output>
    </>
  );
}
```
