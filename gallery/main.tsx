import { Component, lazy, Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import inventory from '../docs/inventory.json';
import './style.css';
import { PreviewAppearance } from './appearance';
import { usePreviewTokens } from './preview-tokens';
import visualAudit from '../docs/visual-audit.json';
import referenceCatalogJson from '../docs/reference-catalog.json';
const referenceCatalog: { component: string; file: string }[] = referenceCatalogJson;

const files = import.meta.glob<{ default: ComponentType }>('./examples/*.tsx');
const sources = import.meta.glob<string>('./examples/*.tsx', { query: '?raw', import: 'default', eager: true });
const examples = Object.fromEntries(Object.entries(files).map(([path, load]) => [path.split('/').pop()!.replace('.tsx', ''), lazy(load)]));
const referenceFiles = import.meta.glob<{ default: ComponentType }>('./originals/*.jsx');
const references = Object.fromEntries(Object.entries(referenceFiles).map(([path, load]) => [path.split('/').pop()!.replace('.jsx', ''), lazy(load)]));
const names = Object.keys(examples).sort();
const referenceNames = Object.keys(references).filter(name => !names.includes(name)).sort();
const controls = new Set(['FileUpload', 'PromptComposer', 'Button', 'IconButton', 'TextField', 'TextArea', 'Checkbox', 'Switch', 'Select', 'NumberInput', 'DatePicker', 'TimePicker', 'ColorPicker', 'TagInput', 'OtpInput', 'Rating', 'ToggleGroup', 'SegmentedControl', 'FormField']);
const layout = new Set(['Card', 'Separator', 'ResizablePanelGroup', 'ScrollArea', 'Breadcrumb', 'Pagination', 'TreeView', 'Skeleton', 'SkeletonClean', 'EmptyState']);
const overlays = new Set(['CommandMenu', 'Dialog', 'Popover', 'Tooltip', 'HoverCard', 'DropdownMenu', 'ContextMenu', 'ProfileMenu', 'FilterMenu']);
const agents = new Set(['ApprovalRequest', 'AssumptionReview', 'AgentRunControls', 'AgentHandoff', 'AgentActivityLog', 'AgentTransferRequest', 'AgentTeam', 'ToolCallCard', 'PromptComposer', 'DecisionInbox']);
const category = (name: string) => agents.has(name) ? 'Agents & AI' : controls.has(name) ? 'Inputs & actions' : layout.has(name) ? 'Structure' : overlays.has(name) ? 'Menus & overlays' : 'Content & motion';
const groups = ['All components', 'Agents & AI', 'Inputs & actions', 'Structure', 'Menus & overlays', 'Content & motion'];
const title = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2');

class PreviewBoundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state: { error: string | null } = { error: null };
  static getDerivedStateFromError(error: Error) { return { error: error.message }; }
  render() { return this.state.error ? <p role="alert">This example could not render: {this.state.error}</p> : this.props.children; }
}

function App() {
  const initial = decodeURIComponent(location.hash.slice(1));
  const [selected, setSelected] = useState([...names, ...referenceNames].includes(initial) ? initial : 'Button');
  const [collection, setCollection] = useState(referenceNames.includes(initial) ? 'references' : 'library');
  useEffect(() => {
    const update = () => { const name = decodeURIComponent(location.hash.slice(1)); if ([...names, ...referenceNames].includes(name)) { setSelected(name); setCollection(referenceNames.includes(name) ? 'references' : 'library'); } };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All components');
  const [revision, setRevision] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');
  const [motion, setMotion] = useState(true);
  const [tokens, setTokens] = useState<Record<string, string>>({});
  const [tokenName, setTokenName] = useState('');
  const [tokenValue, setTokenValue] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);
  usePreviewTokens(previewRef, tokens, selected);
  useEffect(() => { setTokens({}); setTokenName(''); setTokenValue(''); }, [selected]);
  const visual = visualAudit.find(item => item.component === selected);
  const configurable = visual?.origin === 'original';
  const appearanceProps = { motion };
  const isReference = referenceNames.includes(selected);
  const available = collection === 'references' ? referenceNames : names;
  const shown = available.filter(name => (group === 'All components' || category(name) === group) && title(name).toLowerCase().includes(query.toLowerCase()));
  const Preview = examples[selected] ?? references[selected];
  const entry = inventory.find(item => item.component === selected && item.status === 'included');
  const source = (sources[`./examples/${selected}.tsx`] ?? '')
    .replace("import { usePreviewAppearance } from '../appearance';\n", '')
    .replace('usePreviewAppearance()', JSON.stringify(appearanceProps, null, 2) + ' as const');
  function select(name: string) { setCollection(referenceNames.includes(name) ? 'references' : 'library'); setSelected(name); setCopyStatus(''); history.replaceState(null, '', `#${name}`); }
  async function copy() { try { await navigator.clipboard.writeText(source); setCopyStatus('Copied'); } catch { setCopyStatus('Copy unavailable. Select the code below.'); } }
  return <div className="shell">
    <a className="skip" href="#content">Skip to preview</a>
    <aside className="sidebar">
      <a className="brand" href="#Button" onClick={() => select('Button')}><span className="brand-mark">oz</span><span>OZ Labs <small>Component library</small></span></a>
      <div className="collection-switch" aria-label="Collection"><button aria-pressed={collection === 'library'} onClick={() => { setCollection('library'); setGroup('All components'); }}>Library · {names.length}</button><button aria-pressed={collection === 'references'} onClick={() => { setCollection('references'); setGroup('All components'); }}>Original references · {referenceNames.length}</button></div>
      <label className="search"><span>Find a component</span><input type="search" placeholder="Search components…" value={query} onChange={event => setQuery(event.target.value)} /></label>
      {collection === 'library' && <nav className="categories" aria-label="Categories">{groups.map(item => <button key={item} aria-pressed={group === item} onClick={() => setGroup(item)}>{item}<span>{item === 'All components' ? names.length : names.filter(name => category(name) === item).length}</span></button>)}</nav>}
      <div className="list-heading">COMPONENTS <span>{shown.length}</span></div>
      <nav className="component-list" aria-label="Components">{shown.map(name => <button key={name} aria-current={selected === name ? 'page' : undefined} onClick={() => select(name)}>{title(name)}<span aria-hidden="true">↗</span></button>)}{!shown.length && <p className="empty-search">No matches. Try a different name or category.</p>}</nav>
      <div className="sidebar-footer"><span className="status-dot" /> React 19 <span>v0.1.0</span></div>
    </aside>
    <main id="content" tabIndex={-1}>
      <header className="topbar"><span>Library <span className="slash">/</span> {category(selected)}</span><a href="https://github.com/guynachshon/components">GitHub ↗</a></header>
      <div className="page-body">
        <div className="eyebrow">DESIGNED TO BE USED</div>
        <div className="heading-row"><h1>{title(selected)}</h1><span className="type-pill">{isReference ? 'Original demo · API pending' : 'React component'}</span></div>
        <p className="intro">{isReference ? 'Original supplied demo with sample data and simulated activity. Library API and source installation are pending.' : configurable ? 'Layered artwork and real interactions. Start with the rich design, then make it yours.' : 'Recovered source styling, with configurable content and component-level design tokens.'}</p>
        <section className="preview-section" aria-label="Live example">
          <div className="panel-toolbar"><span><i className="status-dot" /> Live preview</span><button onClick={() => setRevision(revision + 1)}>Reset example ↻</button></div>
          <div className="preview-stage"><div ref={previewRef} className={isReference ? "example-content stage" : "example-content"} data-reference={isReference || undefined} data-example={selected}><PreviewBoundary key={`${selected}-${revision}`}><Suspense fallback={<p role="status">Loading example…</p>}><PreviewAppearance value={appearanceProps}><Preview /></PreviewAppearance></Suspense></PreviewBoundary></div></div>
          {configurable && <div className="preview-controls" aria-label="Appearance settings">
            <label><input type="checkbox" checked={motion} onChange={event => setMotion(event.target.checked)} /> Motion</label>
          </div>}
          {!!visual?.tokens.length && <details className="token-controls"><summary>Customize source variables · {visual.tokens.length}</summary><div>
            <select aria-label="Design variable" value={tokenName} onChange={event => setTokenName(event.target.value)}><option value="">Choose a CSS variable</option>{visual.tokens.map(name => <option key={name}>{name}</option>)}</select>
            <input aria-label="Variable value" placeholder="CSS value, e.g. #6478ed or 14px" value={tokenValue} onChange={event => setTokenValue(event.target.value)} />
            <button disabled={!tokenName || !tokenValue.trim()} onClick={() => setTokens(current => ({ ...current, [tokenName]: tokenValue }))}>Apply</button><button onClick={() => setTokens({})}>Clear overrides</button>
          </div><p>Preview-only overrides. In your app, pass these CSS variables through the component’s style prop.</p>{Object.entries(tokens).map(([name, value]) => <p key={name}><code>{name}: {value}</code></p>)}</details>}
          <div className="preview-caption">Try it out <span>{isReference ? 'Original reference · Sample data' : configurable ? 'Rich design · Configurable layers' : 'Original component CSS preserved'}</span></div>
        </section>
        {!isReference && <section className="usage" aria-labelledby="usage-heading"><div className="section-heading"><h2 id="usage-heading">Use in your project</h2><button onClick={copy}>Copy example</button></div><p className="copy-status" role="status">{copyStatus}</p><pre tabIndex={0}><code>{source}</code></pre></section>}
        {!isReference && <details className="exports"><summary>Included exports <span>{entry?.exports?.length ?? 0}</span></summary><div>{entry?.exports?.map(name => <code key={name}>{name}</code>)}</div></details>}
        {isReference && <p className="source-note">Source: <code>components/{referenceCatalog.find(item => item.component === selected)?.file}</code>. This preview preserves the original composition; it is not included in the installable library yet.</p>}
        <footer className="page-footer"><span>@guynachshon/components</span><span>{names.length} source modules · Tailwind optional</span></footer>
      </div>
    </main>
  </div>;
}

createRoot(document.getElementById('root')!).render(<App />);
