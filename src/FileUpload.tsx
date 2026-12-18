"use client";
import { appearanceAttributes, appearanceCss, SurfaceArtwork, type ComponentAppearance } from './appearance.js';
import { useId, useRef, useState, type CSSProperties } from 'react';

export type UploadFile = { id: string; name: string; status: 'queued' | 'uploading' | 'complete' | 'error'; progress?: number; error?: string };
export type FileUploadProps = ComponentAppearance & {
  files: UploadFile[];
  /** Accept or upload the selected files. The app owns progress and the file list. */
  onFiles: (files: File[]) => void | Promise<void>;
  onRemove?: (file: UploadFile) => void | Promise<void>;
  onRetry?: (file: UploadFile) => void | Promise<void>;
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  disabled?: boolean;
  label?: string;
  hint?: string;
  className?: string;
  style?: CSSProperties;
};

export function FileUpload({ files, onFiles, onRemove, onRetry, accept, multiple = true, maxSize, disabled = false, label = 'Add files', hint = 'Drop files here or choose files', className, style, appearance, motion, accentColor, illustration }: FileUploadProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  async function run(action: () => void | Promise<void>) {
    if (disabled || busy.current) return;
    busy.current = true; setPending(true); setError('');
    try { await action(); } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not update files. Try again.'); }
    finally { busy.current = false; setPending(false); }
  }
  function receive(selected: File[]) {
    if (!selected.length || disabled || busy.current) return;
    void run(async () => {
      if (!multiple && selected.length > 1) throw new Error('Choose one file at a time.');
      const rules = accept?.split(',').map(rule => rule.trim().toLowerCase()).filter(Boolean) ?? [];
      for (const file of selected) {
        if (maxSize != null && file.size > maxSize) throw new Error(`${file.name} exceeds the ${maxSize} byte limit.`);
        if (rules.length && !rules.some(rule => rule.startsWith('.') ? file.name.toLowerCase().endsWith(rule) : rule.endsWith('/*') ? file.type.toLowerCase().startsWith(rule.slice(0, -1)) : file.type.toLowerCase() === rule)) throw new Error(`${file.name} is not an accepted file type.`);
      }
      await onFiles(selected);
    });
  }
  return <section aria-label={label} aria-busy={pending} className={['oz-upload', className].filter(Boolean).join(' ')} {...appearanceAttributes({ appearance, motion, accentColor, style })}>
    <style href="oz-component-appearance" precedence="default">{appearanceCss}</style>
    <style href="oz-file-upload" precedence="default">{css}</style>
    <div className="oz-upload__drop" data-dragging={dragging || undefined} onDragOver={event => { event.preventDefault(); if (!disabled && !pending) setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={event => { event.preventDefault(); setDragging(false); receive(Array.from(event.dataTransfer.files)); }}>
      <SurfaceArtwork kind="upload" illustration={illustration} /><span aria-hidden="true" className="oz-upload__icon">↑</span><strong>{label}</strong><p id={`${id}-hint`}>{hint}</p>
      <input ref={input} id={id} type="file" aria-label={label} aria-describedby={`${id}-hint`} accept={accept} multiple={multiple} disabled={disabled || pending} onChange={event => { receive(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = ''; }} />
      <button type="button" disabled={disabled || pending} onClick={() => input.current?.click()}>{pending ? 'Working…' : 'Choose files'}</button>
    </div>
    {error && <p role="alert" className="oz-upload__error">{error}</p>}
    <ul>{files.map(file => <li key={file.id}><div className="oz-upload__info"><strong>{file.name}</strong><span>{file.status}</span>
      {file.status === 'uploading' && <progress aria-label={`Uploading ${file.name}`} max={100} value={file.progress == null || !Number.isFinite(file.progress) ? undefined : Math.max(0, Math.min(100, file.progress))} />}
      {file.error && <span className="oz-upload__error">{file.error}</span>}</div>
      {file.status === 'error' && onRetry && <button type="button" aria-label={`Retry ${file.name}`} disabled={disabled || pending} onClick={() => void run(() => onRetry(file))}>Retry</button>}
      {onRemove && <button type="button" aria-label={`Remove ${file.name}`} disabled={disabled || pending} onClick={() => void run(() => onRemove(file))}>Remove</button>}
    </li>)}</ul>
  </section>;
}
const css = `
.oz-upload{width:100%;max-width:520px;color:var(--oz-ink,#202020);font:13px/1.55 var(--oz-font,Inter,system-ui,sans-serif)}.oz-upload *{box-sizing:border-box}.oz-upload__drop{position:relative;display:flex;flex-direction:column;align-items:center;padding:24px 16px;border:1px dashed var(--oz-border,#d8d8d8);border-radius:var(--oz-radius-lg,10px);background:var(--oz-surface,#fff)}.oz-upload__drop[data-dragging]{background:var(--oz-subtle,#f4f6f8);border-color:var(--oz-focus,#3676c9)}.oz-upload__icon{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;box-shadow:0 0 0 .5px #00000018,0 2px 3px #00000008;margin-bottom:10px;font-size:20px}.oz-upload strong{font-weight:500;overflow-wrap:anywhere}.oz-upload p{margin:4px 0 12px;color:var(--oz-muted,#737373)}.oz-upload input{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}.oz-upload__drop:focus-within{outline:2px solid var(--oz-focus,#3676c9);outline-offset:3px}.oz-upload button{font:inherit;color:inherit;background:var(--oz-surface,#fff);border:1px solid var(--oz-border,#e4e4e4);border-radius:6px;padding:5px 10px;cursor:pointer}.oz-upload button:disabled{opacity:.5;cursor:default}.oz-upload button:focus-visible{outline:2px solid var(--oz-focus,#3676c9);outline-offset:2px}.oz-upload ul{list-style:none;padding:0;margin:10px 0 0}.oz-upload li{display:flex;align-items:center;gap:8px;padding:12px 0;border-bottom:.5px solid var(--oz-border,#e8e8e8)}.oz-upload__info{min-width:0;flex:1;display:grid;gap:3px}.oz-upload__info>span{font-size:12px;color:var(--oz-muted,#737373)}.oz-upload progress{width:100%;height:4px;accent-color:#39825c}.oz-upload .oz-upload__error{color:#b83f3f;overflow-wrap:anywhere}
`;
