# ReasoningSummary

A collapsible summary of an agent's reasoning, listing timed steps by kind with the models, token costs, and sources it used.

- Group: AI & models
- Import: `import { ReasoningSummary } from "@guynachshon/components/ReasoningSummary";`
- Copy the source: `npx github:GuyNachshon/components add ReasoningSummary`
- Source: `src/ReasoningSummary.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps * | `ReasoningSummaryStep[]` |  |  |
| models | `ReasoningSummaryModel[]` |  |  |
| sources | `ReasoningSummarySource[]` |  |  |
| sourceCount | `number` |  |  |
| running | `boolean` |  |  |
| estimate | `number` |  |  |
| kinds | `Record<string,{label:string;color:string;icon?:ReactNode}>` |  |  |
| defaultOpen | `boolean` |  |  |
| agent | `{id:string;color?:string}` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ReasoningSummary } from '@guynachshon/components/ReasoningSummary';
export default function Example() {
  return (
    <ReasoningSummary
      steps={[
        {
          id: 'read',
          kind: 'read',
          label: 'Read project documentation',
          model: 'assistant',
          ms: 1200,
        },
        {
          id: 'check',
          kind: 'check',
          label: 'Validate source references',
          model: 'assistant',
          ms: 2400,
        },
      ]}
      models={[
        {
          id: 'assistant',
          name: 'Research model',
          role: 'Research',
          provider: 'Example provider',
          tokens: { input: 1200, output: 400 },
          cost: 0.02,
          note: 'Checked two published sources.',
        },
      ]}
      sources={[
        {
          id: 'react',
          name: 'React documentation',
          href: 'https://react.dev',
          detail: 'API reference',
        },
      ]}
    />
  );
}
```
