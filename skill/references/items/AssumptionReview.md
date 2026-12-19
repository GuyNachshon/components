# AssumptionReview

A checklist of assumptions an agent made, each with a value and reason, where you confirm, correct or reject each one.

- Group: Oversight
- Import: `import { AssumptionReview } from "@guynachshon/components/AssumptionReview";`
- Copy the source: `npx github:GuyNachshon/components add AssumptionReview`
- Source: `src/AssumptionReview.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |
| title | `string` | `'Check my assumptions'` |  |
| assumptions * | `AgentAssumption[]` |  |  |
| onResolve | `(id: string, resolution: { status: 'confirmed' \| 'corrected'; value: string }) => void \| Promise<void>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { AssumptionReview, type AgentAssumption } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [assumptions, setAssumptions] = useState<AgentAssumption[]>([
    {
      id: 'audience',
      label: 'Audience',
      value: 'First-time users',
      reason: 'The brief asks for an introductory guide.',
      status: 'unreviewed',
    },
    {
      id: 'scope',
      label: 'Scope',
      value: 'Desktop and mobile web',
      reason: 'No native platform was specified.',
      status: 'unreviewed',
    },
  ]);
  return (
    <AssumptionReview
      motion={appearance.motion}
      assumptions={assumptions}
      onResolve={(id, resolution) =>
        setAssumptions((current) =>
          current.map((item) => (item.id === id ? { ...item, ...resolution } : item)),
        )
      }
    />
  );
}
```
