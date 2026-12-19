# ModelMenu

A model picker card listing models with logos, where a highlight cycles through the first rows and one row is shown selected.

- Group: Overlays
- Import: `import { ModelMenu } from "@guynachshon/components/ModelMenu";`
- Copy the source: `npx github:GuyNachshon/components add ModelMenu`
- Source: `src/ModelMenu.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| models * | `ModelMenuModel[]` |  |  |
| title | `ReactNode` |  |  |
| selected | `number` |  |  |
| motion | `boolean` | `true` |  |
| hold | `number` |  |  |
| walk | `number` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ModelMenu } from '@guynachshon/components/ModelMenu';
import type { ModelMenuModel } from '@guynachshon/components/ModelMenu';

// Caller-supplied models only. The library ships no model list or logos.
const models: ModelMenuModel[] = [
  { name: 'Model A' },
  { name: 'Model B' },
  { name: 'Model C' },
  { name: 'Model D' },
];

export default function Example() {
  return <ModelMenu models={models} title="Choose a model" selected={1} />;
}
```
