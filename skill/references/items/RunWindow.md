# RunWindow

A day timeline where you drag start and end handles to set the time window an agent may run, with the current time marked.

- Group: Agents
- Import: `import { RunWindow } from "@guynachshon/components/RunWindow";`
- Copy the source: `npx github:GuyNachshon/components add RunWindow`
- Source: `src/RunWindow.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| range * | `[number,number]` |  |  |
| start * | `number` |  |  |
| end * | `number` |  |  |
| now | `number` |  |  |
| step | `number` |  |  |
| onChange | `(start:number,end:number)=>void` |  |  |
| agent | `{id:string;name?:string}` |  |  |
| label | `string` |  |  |
| title | `string` |  |  |
| icon | `ReactNode` |  |  |
| actionLabel | `string` |  |  |
| onAction | `()=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { RunWindow } from '@guynachshon/components/RunWindow';
export default function Example() {
  const [window, setWindow] = useState<[number, number]>([540, 660]);
  const [opened, setOpened] = useState(false);
  return (
    <>
      <RunWindow
        range={[480, 840]}
        start={window[0]}
        end={window[1]}
        now={570}
        onChange={(start, end) => setWindow([start, end])}
        agent={{ id: 'research', name: 'Research assistant' }}
        label="Review sources"
        onAction={() => setOpened(true)}
      />
      <output aria-label="Run window values">
        {JSON.stringify(window)} {opened ? 'Opened' : ''}
      </output>
    </>
  );
}
```
