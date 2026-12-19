# LiveSession

A live multi-agent session view with a message stream between you and the agents, a steering panel of plan steps, and optional shared context.

- Group: AI & models
- Import: `import { LiveSession } from "@guynachshon/components/LiveSession";`
- Copy the source: `npx github:GuyNachshon/components add LiveSession`
- Source: `src/LiveSession.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agents | `CollaborationStreamAgent[]` |  | Agents taking part in the session, shown in the stream. Defaults to none. |
| messages | `CollaborationStreamMessage[]` |  | Stream messages between you and the agents. Defaults to none. |
| task | `string` |  | Session title, used as the region label. |
| steps | `AgentSteeringStep[]` |  | Plan steps shown in the steering panel. Defaults to none. |
| status | `AgentSteeringProps['status']` |  |  |
| startedAt | `AgentSteeringProps['startedAt']` |  |  |
| context | `LiveSessionContext` |  | Shared context window. Omit to hide it. |
| live | `boolean` |  | Whether the session is still receiving messages. |
| logos | `Record<string,ReactNode>` |  | Avatars keyed by agent id. |
| focusAgent | `string\|null` |  |  |
| onFocusAgentChange | `(id:string\|null)=>void` |  |  |
| onSend | `(message:CollaborationStreamDraft)=>void` |  |  |
| onPause | `AgentSteeringProps['onPause']` |  |  |
| onResume | `AgentSteeringProps['onResume']` |  |  |
| maxHeight | `number` |  | Stream height in pixels. |
| planTitle | `string` |  | Heading of the plan panel. |
| contextTitle | `string` |  | Heading of the shared context panel. |
| motion | `boolean` |  | Set to false to turn off decorative animation. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { LiveSession } from '@guynachshon/components/LiveSession';
import type { LiveSessionProps } from '@guynachshon/components/LiveSession';
const agents = [
  { id: 'lead', name: 'Planner' },
  { id: 'research', name: 'Researcher' },
];
const messages: LiveSessionProps['messages'] = [
  {
    id: 'm1',
    from: 'you',
    to: 'lead',
    kind: 'message',
    text: 'Plan the release notes.',
    at: '09:00',
  },
  {
    id: 'm2',
    from: 'lead',
    to: 'research',
    kind: 'spawn',
    text: 'Collect the changes since last release.',
    at: '09:01',
    replyTo: 'm1',
  },
];
const steps: LiveSessionProps['steps'] = [
  { id: 'collect', title: 'Collect changes', status: 'active' },
  { id: 'draft', title: 'Draft notes', status: 'pending' },
];
export default function LiveSessionExample() {
  return (
    <div style={{ width: '100%' }}>
      <LiveSession
        task="Release notes"
        agents={agents}
        messages={messages}
        steps={steps}
        status="running"
        live
        maxHeight={420}
      />
    </div>
  );
}
```
