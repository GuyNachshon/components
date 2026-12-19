# ModelFit

A list of models showing whether each fits in a machine's memory at a chosen quantization, with estimated size and speed labels.

- Group: AI & models
- Import: `import { ModelFit } from "@guynachshon/components/ModelFit";`
- Copy the source: `npx github:GuyNachshon/components add ModelFit`
- Source: `src/ModelFit.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| models * | `ModelFitModel[]` |  |  |
| machine * | `ModelFitMachine` |  |  |
| quants | `ModelFitQuant[]` |  |  |
| quant | `string` |  |  |
| onQuantChange | `(id:string)=>void` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ModelFit } from '@guynachshon/components/ModelFit';
export default function Example() {
  const [q, setQ] = useState('q4');
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <ModelFit
        machine={{ name: 'Local workstation', total: 32, free: 24 }}
        models={[
          { id: 'small', name: 'Small model', params: 8, sizes: { q4: 5, q8: 9 } },
          { id: 'large', name: 'Large model', params: 32, sizes: { q4: 19, q8: 35 } },
        ]}
        quant={q}
        onQuantChange={setQ}
      />
      <output>Selected {q}</output>
    </div>
  );
}
```
