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
