import { useState } from 'react';
import { ModelPicker, type ModelPickerEffort } from '@guynachshon/components/ModelPicker';
export default function Example() {
  const [model, setModel] = useState('fast'),
    [thinking, setThinking] = useState(false),
    [webSearch, setWebSearch] = useState(false),
    [effort, setEffort] = useState<ModelPickerEffort>('medium');
  return (
    <div style={{ minHeight: 440, width: '100%' }}>
      <ModelPicker
        models={[
          {
            id: 'fast',
            name: 'Fast model',
            description: 'Quick everyday responses',
            speed: 5,
            quality: 3,
            cost: 2,
            latencyMs: 400,
            pricePerM: 0.2,
          },
          {
            id: 'deep',
            name: 'Deep model',
            description: 'Complex analysis',
            speed: 3,
            quality: 5,
            cost: 4,
            latencyMs: 1200,
            thinkingLatencyMs: { low: 1500, medium: 2200, high: 3500 },
            pricePerM: 2,
          },
        ]}
        defaultOpen
        value={model}
        onChange={setModel}
        thinking={thinking}
        onThinkingChange={setThinking}
        webSearch={webSearch}
        onWebSearchChange={setWebSearch}
        effort={effort}
        onEffortChange={setEffort}
      />
      <output
        aria-label="Selected model configuration"
        style={{ display: 'block', marginTop: 380 }}
      >
        {JSON.stringify({ model, thinking, webSearch, effort })}
      </output>
    </div>
  );
}
