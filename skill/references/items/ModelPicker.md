# ModelPicker

A dropdown for choosing a model, with toggles for thinking and web search and an effort level, opening on a chosen side.

- Group: AI & models
- Import: `import { ModelPicker } from "@guynachshon/components/ModelPicker";`
- Copy the source: `npx github:GuyNachshon/components add ModelPicker`
- Source: `src/ModelPicker.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| models * | `ModelPickerModel[]` |  |  |
| value | `string` |  |  |
| defaultValue | `string` |  |  |
| onChange | `(modelId:string)=>void` |  |  |
| thinking | `boolean` |  |  |
| defaultThinking | `boolean` |  |  |
| onThinkingChange | `(thinking:boolean)=>void` |  |  |
| webSearch | `boolean` |  |  |
| defaultWebSearch | `boolean` |  |  |
| onWebSearchChange | `(enabled:boolean)=>void` |  |  |
| effort | `ModelPickerEffort` |  |  |
| defaultEffort | `ModelPickerEffort` |  |  |
| onEffortChange | `(effort:ModelPickerEffort)=>void` |  |  |
| open | `boolean` |  |  |
| defaultOpen | `boolean` |  |  |
| onOpenChange | `(open:boolean)=>void` |  |  |
| align | `'start'\|'end'` |  |  |
| side | `'top'\|'bottom'` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
