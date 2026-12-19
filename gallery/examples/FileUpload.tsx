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
