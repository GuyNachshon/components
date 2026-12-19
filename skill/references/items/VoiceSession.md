# VoiceSession

A live voice conversation view with agent status, a turn by turn transcript, audio level waveforms, interruptions, response latency breakdowns, and a settings menu.

- Group: AI & models
- Import: `import { VoiceSession } from "@guynachshon/components/VoiceSession";`
- Copy the source: `npx github:GuyNachshon/components add VoiceSession`
- Source: `src/VoiceSession.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| agent * | `{id?:string;name:string;color?:string}` |  |  |
| title | `string` |  |  |
| subtitle | `string` |  |  |
| personName | `string` |  |  |
| personAvatar | `string` |  |  |
| status * | `'connecting'\|'listening'\|'thinking'\|'speaking'\|'ended'` |  |  |
| turns | `readonly VoiceTurn[]` |  |  |
| levels | `VoiceLevels` |  |  |
| initialLevels | `readonly VoiceLevels[]` |  |  |
| startedAt | `number` |  |  |
| budgetMs | `number` |  |  |
| paused | `boolean` |  |  |
| onPauseChange | `(paused:boolean)=>void` |  |  |
| onBargeIn | `()=>void` |  |  |
| settings | `readonly {title?:string;items:readonly VoiceSetting[]}[]` |  |  |
| showTranscript | `boolean` |  |  |
| motion | `boolean` |  |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { VoiceSession, type VoiceTurn } from '@guynachshon/components/VoiceSession';
const turns: VoiceTurn[] = [
  { id: 'person', speaker: 'person', text: 'When is the project review?' },
  {
    id: 'agent',
    speaker: 'agent',
    text: 'The project review is scheduled for Friday.',
    spoken: 42,
    latency: [
      { label: 'Transcribe', ms: 120 },
      { label: 'Model', ms: 280 },
      { label: 'Voice', ms: 150 },
    ],
  },
];
export default function Example() {
  const [paused, setPaused] = useState(false);
  const [interrupted, setInterrupted] = useState(false);
  const [transcript, setTranscript] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 640 }}>
      <VoiceSession
        agent={{ id: 'assistant', name: 'Project assistant' }}
        title="Voice project review"
        status={interrupted ? 'listening' : 'speaking'}
        turns={turns.map((turn) => (turn.speaker === 'agent' ? { ...turn, interrupted } : turn))}
        initialLevels={[
          { person: 0.3 },
          { person: 0.7 },
          { person: 0.4 },
          {},
          { agent: 0.2 },
          { agent: 0.6 },
          { agent: 0.4 },
        ]}
        levels={{ person: 0, agent: 0 }}
        paused={paused}
        onPauseChange={setPaused}
        onBargeIn={() => setInterrupted(true)}
        showTranscript={transcript}
        settings={[
          {
            title: 'Display',
            items: [
              {
                id: 'transcript',
                label: 'Transcript',
                checked: transcript,
                onSelect: () => setTranscript((value) => !value),
              },
            ],
          },
        ]}
      />
    </div>
  );
}
```
