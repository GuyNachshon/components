# JudgeBracket

A tournament bracket where a judge compares contenders head to head, showing round winners, scores, and reasons, and letting the user pick a contender.

- Group: Oversight
- Import: `import { JudgeBracket } from "@guynachshon/components/JudgeBracket";`
- Copy the source: `npx github:GuyNachshon/components add JudgeBracket`
- Source: `src/JudgeBracket.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| contenders * | `JudgeContender[]` |  |  |
| verdicts | `Record<string,JudgeVerdict>` |  |  |
| judging | `string` |  |  |
| judge | `string` |  |  |
| task | `string` |  |  |
| title | `string` |  |  |
| onPick | `(contender:JudgeContender)=>void` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties&{[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { JudgeBracket, type JudgeVerdict } from '@guynachshon/components/JudgeBracket';
export default function Example() {
  const [verdicts, setVerdicts] = useState<Record<string, JudgeVerdict>>({}),
    [message, setMessage] = useState('Awaiting verdict');
  return (
    <div style={{ width: '100%', maxWidth: 900 }}>
      <JudgeBracket
        contenders={[
          { id: 'a', name: 'Draft A' },
          { id: 'b', name: 'Draft B' },
        ]}
        verdicts={verdicts}
        task="Choose the clearest summary"
        onPick={(c) => setMessage(`Picked ${c.id}`)}
      />
      <button
        onClick={() =>
          setVerdicts({
            '0:0': { winner: 'a', scores: { a: 9, b: 7 }, reason: 'Clearer introduction' },
          })
        }
      >
        Receive verdict
      </button>
      <output>{message}</output>
    </div>
  );
}
```
