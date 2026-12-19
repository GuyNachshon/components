# RewindBranches

A timeline of an agent run that forks into branches at checkpoints after a failure, showing each branch's tasks, token use, and result.

- Group: Oversight
- Import: `import { RewindBranches } from "@guynachshon/components/RewindBranches";`
- Copy the source: `npx github:GuyNachshon/components add RewindBranches`
- Source: `src/RewindBranches.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `string` | `'Run history'` |  |
| branches * | `readonly RewindBranch[]` |  |  |
| agentId | `string` |  |  |
| contextLimit | `number` |  |  |
| playbackProgress | `number` |  |  |
| speed | `number` |  |  |
| playing | `boolean` |  |  |
| onPlayingChange | `(playing: boolean) => void` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`, string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useEffect, useState } from 'react';
import { RewindBranches, type RewindBranch } from '@guynachshon/components/RewindBranches';
const branches: RewindBranch[] = [
  {
    id: 'first',
    name: 'Initial attempt',
    base: 1000,
    tasks: [
      { id: 'read', label: 'Read schema', start: 0, end: 6, tokens: 8000 },
      { id: 'change', label: 'Apply migration', start: 6, end: 15, tokens: 4000, failed: true },
    ],
    checkpoints: [{ id: 'schema', at: 6, label: 'Schema read' }],
    result: { ok: false, label: 'Tests failed' },
  },
  {
    id: 'retry',
    name: 'Revised attempt',
    parent: 'first',
    checkpoint: 'schema',
    tone: 'purple',
    tasks: [
      { id: 'backfill', label: 'Add backfill', start: 6, end: 16, tokens: 5000 },
      { id: 'test', label: 'Run tests', start: 16, end: 22, tokens: 3000 },
    ],
    result: { ok: true, label: 'Tests passed' },
  },
];
export default function Example() {
  const [progress, setProgress] = useState(1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setProgress((value) => Math.min(1, value + 0.015)), 100);
    return () => clearInterval(timer);
  }, [playing]);
  useEffect(() => {
    if (progress >= 1) setPlaying(false);
  }, [progress]);
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      <RewindBranches
        title="Migration run replay"
        branches={branches}
        contextLimit={32000}
        playbackProgress={progress}
        playing={playing}
        onPlayingChange={(next) => {
          if (next && progress === 1) setProgress(0);
          setPlaying(next);
        }}
      />
      <label style={{ display: 'flex', gap: 12, marginTop: 16 }}>
        Replay position
        <input
          aria-label="Replay position"
          type="range"
          min="0"
          max="1"
          step=".01"
          value={progress}
          onChange={(e) => {
            setPlaying(false);
            setProgress(Number(e.target.value));
          }}
        />
      </label>
    </div>
  );
}
```
