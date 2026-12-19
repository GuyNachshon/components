# ResponseStream

A streaming model response with stop, continue, retry and copy controls, queued steering messages, and markers showing where the response changed course.

- Group: AI & models
- Import: `import { ResponseStream } from "@guynachshon/components/ResponseStream";`
- Copy the source: `npx github:GuyNachshon/components add ResponseStream`
- Source: `src/ResponseStream.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| text * | `string` |  |  |
| status * | `'streaming'\|'stopped'\|'failed'\|'done'` |  |  |
| error | `string` |  |  |
| steer | `ResponseStreamSteer[]` |  |  |
| bends | `ResponseStreamBend[]` |  |  |
| agent | `{id:string;name:string;color?:string}` |  |  |
| meta | `{ms?:number;tokens?:number}` |  |  |
| onStop | `()=>void` |  |  |
| onContinue | `()=>void` |  |  |
| onRetry | `()=>void` |  |  |
| onDismiss | `()=>void` |  |  |
| onRemoveSteer | `(id:string)=>void` |  |  |
| onCopy | `(text:string)=>void\|Promise<void>` |  |  |
| onCopyError | `(error:unknown)=>void` |  |  |
| onRegenerate | `()=>void` |  |  |
| escToStop | `boolean` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ResponseStream, type ResponseStreamProps } from '@guynachshon/components/ResponseStream';
export default function Example() {
  const [status, setStatus] = useState<ResponseStreamProps['status']>('streaming');
  const [copied, setCopied] = useState('');
  return (
    <>
      <ResponseStream
        text="Review the project brief, then prepare the draft for your approval."
        status={status}
        onStop={() => setStatus('stopped')}
        onContinue={() => setStatus('streaming')}
        onDismiss={() => setStatus('done')}
        onCopy={(text) => setCopied(text)}
        onRegenerate={() => setStatus('streaming')}
      />
      <button onClick={() => setStatus('done')}>Complete example response</button>
      <output aria-label="Copied example text">{copied}</output>
    </>
  );
}
```
