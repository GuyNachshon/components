# NumberTicker

An odometer-style number where each digit rolls up or down to its new value, formatted with Intl options like currency or percent.

- Group: Charts & data
- Import: `import { NumberTicker } from "@guynachshon/components/NumberTicker";`
- Copy the source: `npx github:GuyNachshon/components add NumberTicker`
- Source: `src/NumberTicker.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value * | `number` |  | The number to show |
| format | `Intl.NumberFormatOptions` |  | Intl.NumberFormat options, e.g. { style: "currency", currency: "USD" } |
| locale | `string` |  | Locale for formatting, e.g. "en-US" – defaults to the browser's |
| duration | `number` | `900` | Length of a roll in ms |
| delay | `number` | `0` | Wait before the first count-in, in ms |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { Button } from '@guynachshon/components/Button';
import { useState } from 'react';
import { NumberTicker } from '@guynachshon/components/NumberTicker';

export default function Example() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 20 }}>
      <NumberTicker
        style={{ fontSize: 40, fontWeight: 500, letterSpacing: -1.5 }}
        value={1240 + count * 17}
        locale="en-US"
      />
      <Button variant="secondary" onClick={() => setCount(count + 1)}>
        Increase
      </Button>
    </div>
  );
}
```
