# InspectAgentCard

An animated agent card showing name, model, tools, task, running or done status, cost and time, with a cycling highlight and optional stacked card.

- Group: AI & models
- Import: `import { InspectAgentCard } from "@guynachshon/components/InspectAgentCard";`
- Copy the source: `npx github:GuyNachshon/components add InspectAgentCard`
- Source: `src/InspectAgentCard.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agent | `InspectAgentCardAgent` |  | Main card with the inspection frame. Omit to render an empty card. |
| above | `InspectAgentCardAgent` |  | Optional card stacked behind the main card. |
| motion | `boolean` | `true` | Set false to stop the inspection cycle and hold the first selection. Default true. |
| mirror | `boolean` |  | Mirror the perspective to the left. |
| flat | `boolean` |  | Remove the 3D tilt. |
| className | `string` |  |  |
| style | `CSSProperties` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import {
  InspectAgentCard,
  type InspectAgentCardAgent,
} from '@guynachshon/components/InspectAgentCard';

const main: InspectAgentCardAgent = {
  name: 'Coder',
  model: 'Sonnet 5.5',
  task: 'Build the page and wire up checkout',
  status: 'running',
  cost: '$0.42',
  time: '48s',
};

const above: InspectAgentCardAgent = {
  name: 'Researcher',
  model: 'Sonnet 5.5',
  task: 'Compare the pricing of five competitors',
  status: 'done',
  cost: '$0.18',
  time: '55s',
};

export default function InspectAgentCardExample() {
  return <InspectAgentCard agent={main} above={above} />;
}
```
