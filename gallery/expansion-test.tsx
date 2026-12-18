import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FileUpload, PromptComposer, CommandMenu, SourceList, type UploadFile } from '../src/index.js';
function App() {
  const [fail, setFail] = useState(true);
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const finish = useRef<() => void>(() => {});
  const action = () => { if (fail) throw new Error('Request failed'); };
  return <>
    <label><input type="checkbox" checked={fail} onChange={event => setFail(event.target.checked)} />Fail requests</label>
    <FileUpload files={files} accept=".txt" maxSize={10} onFiles={selected => { action(); setFiles(selected.map(file => ({ id: file.name, name: file.name, status: 'error', error: 'Upload failed' }))); }} onRetry={file => { action(); setFiles(current => current.map(item => item.id === file.id ? { ...item, status: 'complete', error: undefined } : item)); }} onRemove={file => { action(); setFiles(current => current.filter(item => item.id !== file.id)); }} />
    <PromptComposer value={value} onValueChange={setValue} running={running} onStop={() => { action(); setRunning(false); }} onSend={() => { action(); setCount(current => current + 1); return new Promise<void>(resolve => { finish.current = () => { setRunning(true); resolve(); }; }); }} />
    <output aria-label="Send count">{count}</output><button onClick={() => finish.current()}>Complete send</button>
    <button onClick={() => setOpen(true)}>Open commands</button><CommandMenu open={open} onOpenChange={setOpen} items={[{ id: 'run', label: 'Run command', onSelect: action }, { id: 'disabled', label: 'Unavailable', disabled: true, onSelect: () => { throw new Error('Disabled action invoked'); } }, { id: 'next', label: 'Next command', onSelect: action }]} />
    <SourceList sources={[{ id: 'bad', title: 'Unsafe source', href: 'javascript:alert(1)' }, { id: 'good', title: 'Local source', href: '/docs', description: 'Source preview' }]} />
  </>;
}
createRoot(document.getElementById('root')!).render(<App />);
