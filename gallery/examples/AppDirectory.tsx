import { AppDirectory } from '@guynachshon/components/AppDirectory';
import type { AppDirectoryApp } from '@guynachshon/components/AppDirectory';
const apps: AppDirectoryApp[] = [
  {
    id: 'crm',
    name: 'Ledger CRM',
    vendor: 'Acme',
    description: 'Sync deals and contacts into your workspace.',
    categories: ['sales'],
    essential: true,
    connected: true,
    tile: '#1f6feb',
  },
  {
    id: 'docs',
    name: 'Atlas Docs',
    vendor: 'Northwind',
    description: 'Pull project pages into agent context.',
    categories: ['knowledge'],
    essential: true,
    tile: '#2da44e',
  },
  {
    id: 'ci',
    name: 'Build Relay',
    vendor: 'Contoso',
    description: 'Stream CI results to agent runs.',
    categories: ['automation'],
  },
];
export default function AppDirectoryExample() {
  return (
    <div style={{ width: '100%' }}>
      <AppDirectory
        apps={apps}
        pendingIds={['ci']}
        onToggle={(app, connected) => console.log(app.id, connected)}
      />
    </div>
  );
}
