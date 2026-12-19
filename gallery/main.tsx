import { Component, lazy, Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Badge } from '@guynachshon/components/Badge';
import { Button } from '@guynachshon/components/Button';
import { CodeBlock } from '@guynachshon/components/CodeBlock';
import { EmptyState } from '@guynachshon/components/EmptyState';
import { IconButton } from '@guynachshon/components/IconButton';
import { Kbd } from '@guynachshon/components/Kbd';
import { ScrollArea } from '@guynachshon/components/ScrollArea';
import { Select } from '@guynachshon/components/Select';
import { Switch } from '@guynachshon/components/Switch';
import { TextField } from '@guynachshon/components/TextField';
import { Tooltip } from '@guynachshon/components/Tooltip';
import inventory from '../docs/inventory.json';
import visualAudit from '../docs/visual-audit.json';
import { PreviewAppearance } from './appearance';
import { usePreviewTokens } from './preview-tokens';
import { blurbs, groupOf, groups, inline, previewWidth, type Group } from './catalog';
import './style.css';

const files = import.meta.glob<{ default: ComponentType }>('./examples/*.tsx');
const sources = import.meta.glob<string>('./examples/*.tsx', { query: '?raw', import: 'default', eager: true });
const examples = Object.fromEntries(Object.entries(files).map(([path, load]) => [path.split('/').pop()!.replace('.tsx', ''), lazy(load)]));
const names = Object.keys(examples).sort();
const title = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2');
const nameFromHash = () => { const name = decodeURIComponent(location.hash.slice(1)); return names.includes(name) ? name : null; };

class PreviewBoundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state: { error: string | null } = { error: null };
  static getDerivedStateFromError(error: Error) { return { error: error.message }; }
  render() { return this.state.error ? <p role="alert">This example could not render: {this.state.error}</p> : this.props.children; }
}

function App() {
  const [selected, setSelected] = useState(() => nameFromHash() ?? 'Button');
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Group | 'All'>('All');
  const [revision, setRevision] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');
  const [motion, setMotion] = useState(true);
  const [tokens, setTokens] = useState<Record<string, string>>({});
  const [tokenName, setTokenName] = useState<string | null>(null);
  const [tokenValue, setTokenValue] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  usePreviewTokens(previewRef, tokens, selected);

  useEffect(() => {
    const onHash = () => { const name = nameFromHash(); if (name) setSelected(name); };
    // "/" jumps to search unless the user is already typing somewhere.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || (event.target as HTMLElement).closest('input,textarea,select,[contenteditable]')) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => {
    setTokens({}); setTokenName(null); setTokenValue(''); setCopyStatus('');
    // Center the current item in the list without scrolling the page itself.
    const viewport = listRef.current, item = viewport?.querySelector('[aria-current]');
    if (viewport && item) viewport.scrollTop += item.getBoundingClientRect().top - viewport.getBoundingClientRect().top - viewport.clientHeight / 2;
  }, [selected]);

  const shown = names.filter(name => (group === 'All' || groupOf(name) === group) && title(name).toLowerCase().includes(query.trim().toLowerCase()));
  const Preview = examples[selected];
  const raw = sources[`./examples/${selected}.tsx`] ?? '';
  const usesAppearance = raw.includes('usePreviewAppearance()');
  const source = raw.replace("import { usePreviewAppearance } from '../appearance';\n", '').replace('usePreviewAppearance()', `{ motion: ${motion} }`);
  const entry = inventory.find(item => item.component === selected && item.status === 'included');
  const variables = visualAudit.find(item => item.component === selected)?.tokens ?? [];
  const width = inline.has(selected) ? undefined : previewWidth.get(selected);

  function select(name: string) { setSelected(name); history.replaceState(null, '', `#${name}`); }
  async function copy() { try { await navigator.clipboard.writeText(source); setCopyStatus('Copied'); } catch { setCopyStatus('Copy unavailable. Select the code below.'); } }

  return <div className="shell">
    <a className="skip" href="#content">Skip to preview</a>
    <aside className="sidebar">
      <a className="brand" href="#Button" onClick={() => select('Button')}><span className="brand-mark" aria-hidden="true">oz</span><span>Components<small>OZ Labs · {names.length} for React 19</small></span></a>
      <TextField ref={searchRef} type="search" size="sm" aria-label="Search components" placeholder="Search components…" value={query} onChange={event => setQuery(event.target.value)} suffix={<Kbd keys="/" size="sm" />} />
      <nav className="groups" aria-label="Groups">
        {(['All', ...groups] as const).map(item => <button key={item} aria-pressed={group === item} onClick={() => setGroup(item)}>{item === 'All' ? 'All components' : item}<span>{item === 'All' ? names.length : names.filter(name => groupOf(name) === item).length}</span></button>)}
      </nav>
      <ScrollArea className="list" type="hover" fade viewportRef={listRef}>
        <nav className="components" aria-label="Components">
          {shown.map(name => <button key={name} aria-current={selected === name ? 'page' : undefined} onClick={() => select(name)}>{title(name)}</button>)}
          {!shown.length && <EmptyState bare title="No matches." text="Try a different name or group." />}
        </nav>
      </ScrollArea>
    </aside>

    <main id="content" tabIndex={-1}>
      <div className="page">
        <header className="page-head">
          <p className="crumb">{groupOf(selected)} <span aria-hidden="true">/</span> {title(selected)}</p>
          <div className="title-row"><h1>{title(selected)}</h1><Badge>{groupOf(selected)}</Badge></div>
          <p className="intro">{blurbs[groupOf(selected)]}</p>
        </header>

        <section className="card preview" aria-label="Live example">
          <div className="card-bar">
            <span className="live"><i aria-hidden="true" /> Live preview</span>
            <div className="bar-actions">
              {usesAppearance && <Switch size="sm" label="Motion" checked={motion} onChange={event => setMotion(event.target.checked)} />}
              <Tooltip content="Reset example"><IconButton label="Reset example" size="sm" icon={<span aria-hidden="true">↻</span>} onClick={() => setRevision(revision + 1)} /></Tooltip>
            </div>
          </div>
          <div className="stage">
            <div ref={previewRef} className="example-content" data-inline={inline.has(selected) || undefined} style={width ? { maxWidth: width } : undefined} data-example={selected}>
              <PreviewBoundary key={`${selected}-${revision}`}><Suspense fallback={<p role="status">Loading example…</p>}><PreviewAppearance value={{ motion }}><Preview /></PreviewAppearance></Suspense></PreviewBoundary>
            </div>
          </div>
          {!!variables.length && <details className="tokens">
            <summary>Customize source variables <span>{variables.length}</span></summary>
            <div className="token-form">
              <Select size="sm" label="Design variable" placeholder="Choose a CSS variable" value={tokenName} onChange={setTokenName} options={variables.map(name => ({ value: name, label: name }))} />
              <TextField size="sm" label="Variable value" placeholder="#6478ed or 14px" value={tokenValue} onChange={event => setTokenValue(event.target.value)} />
              <Button size="sm" disabled={!tokenName || !tokenValue.trim()} onClick={() => tokenName && setTokens(current => ({ ...current, [tokenName]: tokenValue }))}>Apply</Button>
              <Button size="sm" variant="secondary" onClick={() => setTokens({})}>Clear overrides</Button>
            </div>
            <p>Preview-only. In your app, pass these variables through the component’s <code>style</code> prop.</p>
            {Object.entries(tokens).map(([name, value]) => <p key={name}><code>{name}: {value}</code></p>)}
          </details>}
        </section>

        <section className="usage" aria-labelledby="usage-heading">
          <div className="section-head"><h2 id="usage-heading">Use in your project</h2><Button size="sm" variant="secondary" onClick={copy}>Copy example</Button></div>
          <p className="copy-status" role="status">{copyStatus}</p>
          {/* Not copyable: a second "Copy code" button would clash with the CodeBlock example's own. */}
          <CodeBlock code={source} language="tsx" filename={`${selected}.tsx`} copyable={false} maxHeight={480} />
        </section>

        {!!entry?.exports?.length && <section className="exports" aria-labelledby="exports-heading">
          <h2 id="exports-heading">Exports <span>{entry.exports.length}</span></h2>
          <div>{entry.exports.map(name => <code key={name}>{name}</code>)}</div>
        </section>}

        <footer className="foot"><span>@guynachshon/components</span><span>{names.length} components · Tailwind optional</span></footer>
      </div>
    </main>
  </div>;
}

createRoot(document.getElementById('root')!).render(<App />);
