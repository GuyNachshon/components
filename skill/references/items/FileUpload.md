# FileUpload

A file upload area with a file list and progress bars, where the app supplies the files and progress and handles accepting them.

- Group: Inputs
- Import: `import { FileUpload } from "@guynachshon/components/FileUpload";`
- Copy the source: `npx github:GuyNachshon/components add FileUpload`
- Source: `src/FileUpload.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| files * | `UploadFile[]` |  |  |
| onFiles * | `(files: File[]) => void \| Promise<void>` |  | Accept or upload the selected files. The app owns progress and the file list. |
| onRemove | `(file: UploadFile) => void \| Promise<void>` |  |  |
| onRetry | `(file: UploadFile) => void \| Promise<void>` |  |  |
| accept | `string` |  |  |
| multiple | `boolean` | `true` |  |
| maxSize | `number` |  |  |
| disabled | `boolean` | `false` |  |
| label | `string` | `'Add files'` |  |
| hint | `string` | `'Drop files here or choose files'` |  |
| motion | `boolean` | `true` | Set false to stop the progress animation. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { usePreviewAppearance } from '../appearance';
import { useState } from 'react';
import { FileUpload, type UploadFile } from '@guynachshon/components';
export default function Example() {
  const appearance = usePreviewAppearance();
  const [files, setFiles] = useState<UploadFile[]>([]);
  return (
    <FileUpload
      motion={appearance.motion}
      files={files}
      accept=".txt,.md"
      maxSize={1024 * 1024}
      hint="Text or Markdown files, up to 1 MB each"
      onFiles={(selected) =>
        setFiles((current) => [
          ...current,
          ...selected.map((file) => ({
            id: crypto.randomUUID(),
            name: file.name,
            status: 'queued' as const,
          })),
        ])
      }
      onRemove={(file) => setFiles((current) => current.filter((item) => item.id !== file.id))}
    />
  );
}
```
