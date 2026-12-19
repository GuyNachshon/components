# AppDirectory

A searchable, categorized directory of integrations with connect and disconnect toggles, a connected state, pending indicators and a highlighted set of essential apps.

- Group: Apps
- Import: `import { AppDirectory } from "@guynachshon/components/AppDirectory";`
- Copy the source: `npx github:GuyNachshon/components add AppDirectory`
- Source: `src/AppDirectory.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` |  | Heading above the directory. Default: "Integrations". |
| subtitle | `string` |  | Supporting line under the heading. |
| apps | `AppDirectoryApp[]` |  | Apps to list. Logos, names and vendors come from the caller. Default: none. |
| categories | `AppDirectoryCategory[]` |  | Filter tabs. Default: the built-in set (Essentials, All apps, Analytics, Automation, ...). |
| onToggle | `(app:AppDirectoryApp,connected:boolean)=>void` |  | Called with the app and its next connected state when the user toggles it. |
| pendingIds | `string[]` |  | App ids whose connect/disconnect request is still in flight. Shown as pending. |
| motion | `boolean` |  | Set false to turn off decorative animation (transitions, keyframes, spinner motion). Default: true. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
