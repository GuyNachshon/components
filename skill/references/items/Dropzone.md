# Dropzone

A drag-and-drop file uploader with type and size limits, per-file progress rows driven by an upload handler, and removal of files.

- Group: Inputs
- Import: `import { Dropzone } from "@guynachshon/components/Dropzone";`
- Copy the source: `npx github:GuyNachshon/components add Dropzone`
- Source: `src/Dropzone.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| accept | `readonly string[]` |  |  |
| maxSize | `number` |  |  |
| onUpload | `(file:File,onProgress:(progress:number)=>void)=>Promise<void>` |  |  |
| onChange | `(uploads:DropzoneUpload[])=>void` |  |  |
| onRemove | `(file:File\|undefined)=>void` |  |  |
| hint | `string` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { Dropzone } from '@guynachshon/components/Dropzone';
export default function Example() {
  const [message, setMessage] = useState(
    'This example imports files into browser memory; nothing is sent to a server.',
  );
  return (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <Dropzone
        accept={['.txt', '.md']}
        maxSize={1024 * 1024}
        hint="Text and Markdown · up to 1 MB · local import"
        onUpload={async (file, progress) => {
          const content = await file.text();
          progress(1);
          setMessage(`Imported ${file.name}: ${content.length} characters`);
        }}
      />
      <output aria-live="polite">{message}</output>
    </div>
  );
}
```
