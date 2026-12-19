# AgentTeam

A looping animated illustration where a prompt types into a pill and branches to three agents, each with a portrait, role and tool logos.

- Group: Agents
- Import: `import { AgentTeam } from "@guynachshon/components/AgentTeam";`
- Copy the source: `npx github:GuyNachshon/components add AgentTeam`
- Source: `src/AgentTeam.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| prompt * | `string` |  | Text that types itself into the prompt |
| members * | `[AgentTeamMember, AgentTeamMember, AgentTeamMember]` |  | Exactly three agents, left to right |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` |  | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { AgentTeam } from '@guynachshon/components/AgentTeam';
const portrait = (background: string, shirt: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="${background}"/><path d="M8 80c0-36 64-36 64 0" fill="${shirt}"/><ellipse cx="40" cy="33" rx="15" ry="18" fill="#e8ba9d"/><path d="M24 30c-4-27 34-27 32 0-9-2-15-7-19-11-2 6-6 9-13 11" fill="#35313e"/></svg>`,
  );
const tool = (name: string, color: string) => ({
  name,
  logo: (
    <svg viewBox="0 0 24 24">
      <path d="M5 4h14v16H5V4Zm3 4v2h8V8H8Zm0 5v2h6v-2H8Z" fill={color} />
    </svg>
  ),
});
export default function Example() {
  return (
    <AgentTeam
      prompt="Prepare a project brief"
      members={[
        {
          role: 'Researcher',
          avatar: portrait('#e3e9fa', '#6c7dce'),
          tools: [tool('Search', '#7285dc'), tool('Sources', '#d4a05f')],
        },
        {
          role: 'Writer',
          avatar: portrait('#f5e4e3', '#b57d89'),
          tools: [tool('Notes', '#ba85cb')],
        },
        {
          role: 'Reviewer',
          avatar: portrait('#e0ece8', '#74a58e'),
          tools: [tool('Review', '#61a788'), tool('Checks', '#629abe')],
        },
      ]}
    />
  );
}
```
