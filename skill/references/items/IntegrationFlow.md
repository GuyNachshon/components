# IntegrationFlow

An animated hub-and-spoke diagram where a central card cycles through integration cards, each with an icon and name, joined by flowing connector lines.

- Group: Apps
- Import: `import { IntegrationFlow } from "@guynachshon/components/IntegrationFlow";`
- Copy the source: `npx github:GuyNachshon/components add IntegrationFlow`
- Source: `src/IntegrationFlow.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `IntegrationFlowItem[]` |  | Integrations that cycle through the flow. Nothing is rendered when empty. |
| label | `string` |  | Accessible label describing the flow. |
| hubTitle | `string` |  | Title of the central hub card. |
| hubSubtitle | `string` |  | Subtitle of the central hub card. |
| motion | `boolean` |  | Set to false to turn off decorative animation. Defaults to true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { IntegrationFlow } from '@guynachshon/components/IntegrationFlow';
import type { IntegrationFlowItem } from '@guynachshon/components/IntegrationFlow';
const items: IntegrationFlowItem[] = [
  { name: 'Alpha', title: 'Source', icon: <span aria-hidden="true">A</span> },
  { name: 'Beta', title: 'Source', icon: <span aria-hidden="true">B</span>, mono: true },
  { name: 'Gamma', title: 'Source', icon: <span aria-hidden="true">G</span> },
];
export default function IntegrationFlowExample() {
  return (
    <div style={{ width: '100%' }}>
      <IntegrationFlow items={items} hubTitle="Hub" hubSubtitle="Central processing" />
    </div>
  );
}
```
