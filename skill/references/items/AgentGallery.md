# AgentGallery

A carousel of agent cards, each with a gradient cover, description, trigger, ordered steps, guardrail, owner and stat row, for browsing available agents.

- Group: Agents
- Import: `import { AgentGallery } from "@guynachshon/components/AgentGallery";`
- Copy the source: `npx github:GuyNachshon/components add AgentGallery`
- Source: `src/AgentGallery.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items * | `AgentGalleryItem[]` |  | Agents to browse. Required; the component ships no sample data. |
| defaultIndex | `number` |  | Index of the agent shown first. Defaults to the middle item. |
| title | `string` |  | Heading above the carousel. Defaults to "Agents". |
| subtitle | `string` |  | Text under the heading. Omitted when empty. |
| motion | `boolean` |  | Set to `false` to turn off decorative transitions. Defaults to `true`. |
| className | `string` |  | Extra class name for the root element. |
| style | `CSSProperties & {[variable: `--${string}`]: string \| number}` |  | Inline styles for the root element. Custom properties are allowed. |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { AgentGallery, type AgentGalleryItem } from '@guynachshon/components/AgentGallery';

// Example data lives in the gallery only. The component takes whatever the caller passes.
const agents: AgentGalleryItem[] = [
  {
    id: 'triage',
    name: 'Support triage',
    description: 'Sorts new tickets by urgency and routes them to the right team.',
    colors: ['#a651f0', '#e9dafa'],
    trigger: 'Ticket created',
    steps: [
      'Read the ticket and detect the product area.',
      'Assign the team and post a summary in the thread.',
    ],
    guardrail: 'Cannot close tickets',
    owner: 'Lena Hart',
    stats: [
      ['Runs', '128'],
      ['Success', '97%'],
    ],
  },
  {
    id: 'recap',
    name: 'Meeting recap',
    description: 'Turns call transcripts into notes, decisions and next steps.',
    colors: ['#ee3e9e', '#fad0e7'],
    trigger: 'Call ended',
    steps: [
      'Pull the transcript from the recording.',
      'Create follow-up tasks and share the notes.',
    ],
    guardrail: 'Cannot email external guests',
  },
];

export function AgentGalleryExample() {
  return (
    <AgentGallery title="Your agents" subtitle="Pick an agent to see its steps." items={agents} />
  );
}

export default AgentGalleryExample;
```
