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
