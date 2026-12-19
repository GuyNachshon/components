# ProfileMenu

An account menu card showing the signed-in user, action rows with optional badges, and a profile setup progress bar with the next step.

- Group: Overlays
- Import: `import { ProfileMenu } from "@guynachshon/components/ProfileMenu";`
- Copy the source: `npx github:GuyNachshon/components add ProfileMenu`
- Source: `src/ProfileMenu.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name * | `string` |  |  |
| email * | `string` |  |  |
| avatar | `ReactNode` |  | Replaces the default avatar |
| items | `ProfileMenuItem[]` | `[]` |  |
| setup | `ProfileSetup` |  | Profile setup progress under the actions – leave empty to hide |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
'use client';
import { useState } from 'react';
import { ProfileMenu } from '@guynachshon/components/ProfileMenu';
export default function Example() {
  const [page, setPage] = useState('Home');
  return (
    <>
      <ProfileMenu
        name="Alex Morgan"
        email="alex@example.com"
        items={['Settings', 'Help'].map((label) => ({
          id: label,
          label,
          onSelect: () => setPage(label),
        }))}
      />
      <p role="status">Demo page: {page}</p>
    </>
  );
}
```
