import { Component, lazy, Suspense, useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import inventory from '../docs/inventory.json';
import './style.css';

const files = import.meta.glob<{ default: ComponentType }>('./examples/*.tsx');
const sources = import.meta.glob<string>('./examples/*.tsx', { query: '?raw', import: 'default', eager: true });
const examples = Object.fromEntries(Object.entries(files).map(([path, load]) => [path.split('/').pop()!.replace('.tsx', ''), lazy(load)]));
const names = Object.keys(examples).sort();
const controls = new Set(['FileUpload', 'PromptComposer', 'Button', 'IconButton', 'TextField', 'TextArea', 'Checkbox', 'Switch', 'Select', 'NumberInput', 'DatePicker', 'TimePicker', 'ColorPicker', 'TagInput', 'OtpInput', 'Rating', 'ToggleGroup', 'SegmentedControl', 'FormField']);
const layout = new Set(['Card', 'Separator', 'ResizablePanelGroup', 'ScrollArea', 'Breadcrumb', 'Pagination', 'TreeView', 'Skeleton', 'SkeletonClean', 'EmptyState']);
const overlays = new Set(['CommandMenu', 'Dialog', 'Popover', 'Tooltip', 'HoverCard', 'DropdownMenu', 'ContextMenu', 'ProfileMenu', 'FilterMenu']);
const agents = new Set(['AgentPlan', 'ApprovalRequest', 'AssumptionReview', 'AgentRunControls', 'AgentHandoff', 'AgentResult', 'AgentTeam', 'ToolCallCard', 'PromptComposer', 'DecisionInbox']);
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
  const [selected, setSelected] = useState(names.includes(initial) ? initial : 'Button');
  useEffect(() => {
    const update = () => { const name = decodeURIComponent(location.hash.slice(1)); if (names.includes(name)) setSelected(name); };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All components');
  const [revision, setRevision] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');
  const shown = names.filter(name => (group === 'All components' || category(name) === group) && title(name).toLowerCase().includes(query.toLowerCase()));
  const Preview = examples[selected];
  const entry = inventory.find(item => item.component === selected && item.status === 'included');
  const source = sources[`./examples/${selected}.tsx`];
  function select(name: string) { setSelected(name); setCopyStatus(''); history.replaceState(null, '', `#${name}`); }
  async function copy() { try { await navigator.clipboard.writeText(source); setCopyStatus('Copied'); } catch { setCopyStatus('Copy unavailable. Select the code below.'); } }
  return <div className="shell">
    <a className="skip" href="#content">Skip to preview</a>
    <aside className="sidebar">
      <a className="brand" href="#Button" onClick={() => select('Button')}><span className="brand-mark">oz</span><span>OZ Labs <small>Component library</small></span></a>
      <label className="search"><span>Find a component</span><input type="search" placeholder="Search components…" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <nav className="categories" aria-label="Categories">{groups.map(item => <button key={item} aria-pressed={group === item} onClick={() => setGroup(item)}>{item}<span>{item === 'All components' ? names.length : names.filter(name => category(name) === item).length}</span></button>)}</nav>
      <div className="list-heading">COMPONENTS <span>{shown.length}</span></div>
      <nav className="component-list" aria-label="Components">{shown.map(name => <button key={name} aria-current={selected === name ? 'page' : undefined} onClick={() => select(name)}>{title(name)}<span aria-hidden="true">↗</span></button>)}{!shown.length && <p className="empty-search">No matches. Try a different name or category.</p>}</nav>
      <div className="sidebar-footer"><span className="status-dot" /> React 19 <span>v0.1.0</span></div>
    </aside>
    <main id="content" tabIndex={-1}>
      <header className="topbar"><span>Library <span className="slash">/</span> {category(selected)}</span><a href="https://github.com/guynachshon/components">GitHub ↗</a></header>
      <div className="page-body">
        <div className="eyebrow">DESIGNED TO BE USED</div>
        <div className="heading-row"><h1>{title(selected)}</h1><span className="type-pill">React component</span></div>
        <p className="intro">Original design. Real interactions. Ready for your next project.</p>
        <section className="preview-section" aria-label="Live example">
          <div className="panel-toolbar"><span><i className="status-dot" /> Live preview</span><button onClick={() => setRevision(revision + 1)}>Reset example ↻</button></div>
          <div className="preview-stage"><div className="example-content" data-example={selected}><PreviewBoundary key={`${selected}-${revision}`}><Suspense fallback={<p role="status">Loading example…</p>}><Preview /></Suspense></PreviewBoundary></div></div>
          <div className="preview-caption">Try it out <span>Interactive example · Original styling</span></div>
        </section>
        <section className="usage" aria-labelledby="usage-heading"><div className="section-heading"><h2 id="usage-heading">Use in your project</h2><button onClick={copy}>Copy example</button></div><p className="copy-status" role="status">{copyStatus}</p><pre tabIndex={0}><code>{source}</code></pre></section>
        <details className="exports"><summary>Included exports <span>{entry?.exports?.length ?? 0}</span></summary><div>{entry?.exports?.map(name => <code key={name}>{name}</code>)}</div></details>
        <footer className="page-footer"><span>@guynachshon/components</span><span>{names.length} source modules · Tailwind optional</span></footer>
      </div>
    </main>
  </div>;
}

createRoot(document.getElementById('root')!).render(<App />);
