# InlineDiff

An inline text review that marks suggested insertions and deletions, letting the user accept or reject each change or all at once, with undo.

- Group: Oversight
- Import: `import { InlineDiff } from "@guynachshon/components/InlineDiff";`
- Copy the source: `npx github:GuyNachshon/components add InlineDiff`
- Source: `src/InlineDiff.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| original | `string` |  |  |
| suggested | `string` |  |  |
| changes | `InlineDiffChange[]` |  |  |
| onChange | `(text:string)=>void` |  |  |
| onDone | `(text:string)=>void` |  |  |
| label | `string` |  |  |
| ref | `Ref<InlineDiffHandle>` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useRef, useState } from 'react';
import { InlineDiff, type InlineDiffHandle } from '@guynachshon/components/InlineDiff';
const original = 'The release is ready. Please review the draft.';
const suggested = 'The release is available. Please approve the draft.';
export default function Example() {
  const [text, setText] = useState(original),
    [done, setDone] = useState(false),
    ref = useRef<InlineDiffHandle>(null);
  return (
    <div style={{ width: '100%' }}>
      <InlineDiff
        ref={ref}
        label="Suggested wording"
        original={original}
        suggested={suggested}
        onChange={(value) => {
          setText(value);
          setDone(false);
        }}
        onDone={() => setDone(true)}
      />
      <p>
        <output aria-label="Reviewed text">{text}</output>
      </p>
      <p>{done ? 'Review complete' : 'Review suggestions'}</p>
      <button
        type="button"
        onClick={() => {
          ref.current?.reset();
          setDone(false);
        }}
      >
        Reset review
      </button>
    </div>
  );
}
```
