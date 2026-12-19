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
