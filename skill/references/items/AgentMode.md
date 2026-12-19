# AgentMode

A decorative composer preview whose placeholder switches and an agent pill appears when the agent is targeted by hover or prop.

- Group: Agents
- Import: `import { AgentMode } from "@guynachshon/components/AgentMode";`
- Copy the source: `npx github:GuyNachshon/components add AgentMode`
- Source: `src/AgentMode.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| placeholder | `string` |  | Composer text shown before the agent is targeted. Default: "Ask anything". |
| agentPlaceholder | `string` |  | Composer text shown when the agent is targeted (hover or `active`). Default: "Give the agent a task". |
| label | `string` |  | Label beside the agent pill. Default: "Agent". |
| agent | `string` |  | Stable agent identifier; it seeds the pixel mark shown in the pill. Default: "agent". |
| active | `boolean` |  | Forces the targeted state on (true) or off (false). Omit to follow hover only. |
| motion | `boolean` |  | Decorative animation. Set false to hold the static frame. Default: true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { AgentMode } from '@guynachshon/components/AgentMode';

export default function Example() {
  return (
    <div style={{ height: 420 }}>
      <AgentMode
        placeholder="Ask the team"
        agentPlaceholder="Hand this to a teammate"
        label="Reviewer"
        agent="reviewer"
      />
    </div>
  );
}
```
