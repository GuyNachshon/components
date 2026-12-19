# AiAnswer

An answer card for a question with numbered source citations and previews, streaming state, follow-up question chips, and copy and feedback controls.

- Group: AI & models
- Import: `import { AiAnswer } from "@guynachshon/components/AiAnswer";`
- Copy the source: `npx github:GuyNachshon/components add AiAnswer`
- Source: `src/AiAnswer.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| question | `string` |  |  |
| sources * | `AiAnswerSource[]` |  |  |
| answer * | `string` |  |  |
| streaming | `boolean` |  |  |
| animate | `boolean` | `false` |  |
| speed | `number` |  |  |
| followUps | `string[]` |  |  |
| onFollowUp | `(question:string)=>void` |  |  |
| onRegenerate | `()=>void` |  |  |
| onStop | `()=>void` |  |  |
| onFeedback | `(rating:'up'\|'down',reason?:string)=>void` |  |  |
| feedbackReasons | `string[]` |  |  |
| onCopy | `(text:string)=>void` |  |  |
| duration | `number` |  |  |
| framed | `boolean` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { AiAnswer, type AiAnswerSource } from '@guynachshon/components/AiAnswer';
const sources: AiAnswerSource[] = [
  {
    name: 'Project notes',
    title: 'Launch goals and audience',
    href: 'https://example.com/project',
    snippet: 'The launch introduces the new workspace to existing teams.',
  },
  {
    name: 'Research',
    title: 'Customer interviews',
    href: 'https://example.com/research',
    snippet: 'Teams asked for a clearer first step.',
  },
  {
    name: 'Guidelines',
    title: 'Writing style',
    href: 'https://example.com/style',
    snippet: 'Keep language direct and concise.',
  },
];
export default function Example() {
  const [message, setMessage] = useState('No action yet'),
    [streaming, setStreaming] = useState(false);
  return (
    <>
      <AiAnswer
        question="What should the launch message emphasize?"
        sources={sources}
        answer={
          '**Start with the team benefit**: one place to organize project work [1].\n\n- Give readers a clear next step [2].\n- Keep the message short and direct [3].'
        }
        streaming={streaming}
        duration={2400}
        framed
        followUps={['Draft a shorter version', 'Show the key evidence']}
        onFollowUp={(question) => setMessage(`Follow-up: ${question}`)}
        onFeedback={(rating, reason) =>
          setMessage(`Feedback: ${rating}${reason ? ` (${reason})` : ''}`)
        }
        onCopy={(text) => setMessage(`Copied: ${text}`)}
        onRegenerate={() => setMessage('Regenerate requested')}
        onStop={() => {
          setStreaming(false);
          setMessage('Stop requested');
        }}
      />
      <p role="status">{message}</p>
      <button
        onClick={() => {
          setStreaming(true);
          setMessage('Streaming enabled');
        }}
      >
        Show streaming state
      </button>
    </>
  );
}
```
