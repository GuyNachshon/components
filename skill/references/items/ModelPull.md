# ModelPull

A model download panel with per-layer progress bars, speed and ETA, digest verification, and load steps through to a ready or failed state.

- Group: AI & models
- Import: `import { ModelPull } from "@guynachshon/components/ModelPull";`
- Copy the source: `npx github:GuyNachshon/components add ModelPull`
- Source: `src/ModelPull.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| model * | `ModelPullModel` |  |  |
| layers * | `readonly ModelPullLayer[]` |  |  |
| phase * | `ModelPullPhase` |  |  |
| speed | `number` |  |  |
| eta | `number` |  |  |
| loaded | `number` |  |  |
| error | `string` |  |  |
| onRun | `()=>void` |  |  |
| onRetry | `()=>void` |  |  |
| title | `string` |  |  |
| className | `string` |  |  |
| style | `CSSProperties&Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ModelPull } from '@guynachshon/components/ModelPull';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <ModelPull
        model={{ name: 'Example model', detail: '7B parameters' }}
        layers={[
          { id: 'weights', label: 'weights', kind: 'weights', size: 4.1e9, done: 2.8e9 },
          { id: 'config', label: 'config', size: 2e4, done: 2e4, status: 'done' },
          { id: 'tokenizer', label: 'tokenizer', kind: 'tokenizer', size: 1.7e7, done: 0 },
        ]}
        phase="pulling"
        speed={42e6}
        eta={75}
      />
    </div>
  );
}
```
