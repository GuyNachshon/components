# TeamInvite

A decorative animation of two connected teammates and an empty slot where a cursor drags a third avatar in, completing the connection.

- Group: Agents
- Import: `import { TeamInvite } from "@guynachshon/components/TeamInvite";`
- Copy the source: `npx github:GuyNachshon/components add TeamInvite`
- Source: `src/TeamInvite.tsx`
- Theming: fixed colors; does not read the `--oz-` tokens

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| avatars * | `[TeamInviteAvatar, TeamInviteAvatar, TeamInviteAvatar]` |  | The two teammates that are already connected, then the one being invited |
| className | `string` |  |  |
| style | `import("react").CSSProperties` |  |  |
| label | `string` |  | Accessible description of the scene |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { TeamInvite } from '@guynachshon/components/TeamInvite';
const portrait = (background: string, shirt: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="${background}"/><path d="M8 80c0-36 64-36 64 0" fill="${shirt}"/><ellipse cx="40" cy="33" rx="15" ry="18" fill="#e8ba9d"/><path d="M24 30c-4-27 34-27 32 0-9-2-15-7-19-11-2 6-6 9-13 11" fill="#35313e"/></svg>`,
  );

export default function Example() {
  return (
    <TeamInvite
      avatars={[
        { name: 'Alex', src: portrait('#e3e9fa', '#6c7dce') },
        { name: 'Sam', src: portrait('#f5e4e3', '#b57d89') },
        { name: 'Jordan', src: portrait('#e0ece8', '#74a58e') },
      ]}
    />
  );
}
```
