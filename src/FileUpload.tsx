"use client";
import { useId, useRef, useState, type CSSProperties } from 'react';
import { uiKit } from './ui-kit.js';

export type UploadFile = { id: string; name: string; status: 'queued' | 'uploading' | 'complete' | 'error'; progress?: number; error?: string };
export type FileUploadProps = {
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
  /** Set false to stop the progress animation. */
  motion?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function FileUpload({ files, onFiles, onRemove, onRetry, accept, multiple = true, maxSize, disabled = false, label = 'Add files', hint = 'Drop files here or choose files', motion = true, className, style }: FileUploadProps) {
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
  return <section aria-label={label} aria-busy={pending} data-motion={motion ? 'auto' : 'off'} className={['ui-upload', className].filter(Boolean).join(' ')} style={style}>
    <style href="ui-file-upload" precedence="default">{css}</style>
    <div className="ui-upload__drop" data-dragging={dragging || undefined} onDragOver={event => { event.preventDefault(); if (!disabled && !pending) setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={event => { event.preventDefault(); setDragging(false); receive(Array.from(event.dataTransfer.files)); }}>
      <span aria-hidden="true" className="ui-upload__icon">↑</span>
      <strong>{label}</strong>
      <p id={`${id}-hint`}>{hint}</p>
      <input ref={input} id={id} type="file" aria-label={label} aria-describedby={`${id}-hint`} accept={accept} multiple={multiple} disabled={disabled || pending} onChange={event => { receive(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = ''; }} />
      <button type="button" disabled={disabled || pending} onClick={() => input.current?.click()}>{pending ? 'Working…' : 'Choose files'}</button>
    </div>
    {error && <p role="alert" className="ui-upload__error">{error}</p>}
    {!!files.length && <ul className="ui-upload__list">{files.map(file => <li key={file.id}>
      <div className="ui-upload__info"><strong>{file.name}</strong><span className="ui-upload__status" data-status={file.status}>{file.status}</span>
        {file.status === 'uploading' && <progress aria-label={`Uploading ${file.name}`} max={100} value={file.progress == null || !Number.isFinite(file.progress) ? undefined : Math.max(0, Math.min(100, file.progress))} />}
        {file.error && <span className="ui-upload__error">{file.error}</span>}
      </div>
      <div className="ui-upload__actions">
        {file.status === 'error' && onRetry && <button type="button" aria-label={`Retry ${file.name}`} disabled={disabled || pending} onClick={() => void run(() => onRetry(file))}>Retry</button>}
        {onRemove && <button type="button" aria-label={`Remove ${file.name}`} disabled={disabled || pending} onClick={() => void run(() => onRemove(file))}>Remove</button>}
      </div>
    </li>)}</ul>}
  </section>;
}

const css = uiKit('.ui-upload') + `
.ui-upload{max-width:560px;padding:12px}
.ui-upload__drop{display:grid;justify-items:center;gap:4px;padding:22px 16px;border-radius:14px;background:var(--oz-subtle,var(--_oz-field,rgba(0,0,0,.04)));box-shadow:0 0 0 .5px var(--oz-border,var(--_oz-border,rgba(0,0,0,.08)));text-align:center;transition:box-shadow 160ms ease,background-color 160ms ease}
.ui-upload__drop[data-dragging]{background:var(--oz-wash,var(--_oz-wash7,rgba(0,0,0,.07)));box-shadow:0 0 0 1px var(--oz-focus,rgba(0,96,226,.7))}
.ui-upload__drop strong{font-weight:500;color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)))}
.ui-upload__drop p{margin:0;font-size:12px;color:var(--oz-muted,var(--_oz-meta,rgba(0,0,0,.55)))}
.ui-upload__icon{display:grid;place-items:center;width:32px;height:32px;margin-bottom:6px;border-radius:50%;background:var(--oz-surface,#fff);box-shadow:0 0 0 .5px var(--oz-border,var(--_oz-border,rgba(0,0,0,.08)));color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)));font-size:16px}
.ui-upload__drop input[type=file]{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.ui-upload__drop{position:relative}
.ui-upload__drop button{margin-top:8px}
.ui-upload__error{display:block;margin-top:8px;font-size:12px;color:#b13d39}
.ui-upload__list{list-style:none;margin:8px 0 0;padding:0}
.ui-upload__list li{display:flex;align-items:center;gap:12px;padding:10px 4px;border-top:.5px solid var(--oz-border,var(--_oz-border,rgba(0,0,0,.08)))}
.ui-upload__info{display:grid;gap:2px;min-width:0;flex:1}
.ui-upload__info strong{font-weight:500;overflow-wrap:anywhere;color:var(--oz-ink,var(--_oz-ink,rgba(0,0,0,.88)))}
.ui-upload__status{font-size:12px;color:var(--oz-muted,var(--_oz-faint,rgba(0,0,0,.45)));text-transform:capitalize}
.ui-upload__status[data-status=complete]{color:#2f7a52}
.ui-upload__status[data-status=error]{color:#b13d39}
.ui-upload progress{width:100%;height:4px;margin-top:4px;accent-color:var(--oz-primary,var(--_oz-primary,#000))}
.ui-upload__actions{display:flex;gap:6px;flex:none}
`;
