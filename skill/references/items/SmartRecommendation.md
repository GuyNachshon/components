# SmartRecommendation

A suggestion card with a reason and confidence signal, alternative options to pick instead, one click accept, and undo, which can be folded away.

- Group: Apps
- Import: `import { SmartRecommendation } from "@guynachshon/components/SmartRecommendation";`
- Copy the source: `npx github:GuyNachshon/components add SmartRecommendation`
- Source: `src/SmartRecommendation.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `"Smart recommendation"` |  |
| options * | `Recommendation[]` |  | First entry is the recommendation, the rest are offered as alternatives |
| onAccept | `(option: Recommendation) => void \| Promise<void>` |  |  |
| onUndo | `(option: Recommendation) => void \| Promise<void>` |  |  |
| defaultOpen | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import { SmartRecommendation } from '@guynachshon/components/SmartRecommendation';
export default function Example() {
  const [choice, setChoice] = useState('None');
  return (
    <>
      <SmartRecommendation
        options={[
          {
            id: '1',
            label: 'Weekly summary',
            reason: 'Stay up to date with fewer notifications.',
            signal: 3,
          },
          { id: '2', label: 'Daily digest', reason: 'For fast-moving projects.', signal: 2 },
        ]}
        onAccept={(option) => setChoice(option.label)}
        onUndo={() => setChoice('None')}
      />
      <p role="status">Demo selection: {choice}</p>
    </>
  );
}
```
