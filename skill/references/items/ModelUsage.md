# ModelUsage

A chart of per-company model usage as stacked bars with a task breakdown, switchable metrics, change badge against the previous period, and keyboard inspection.

- Group: Charts & data
- Import: `import { ModelUsage } from "@guynachshon/components/ModelUsage";`
- Copy the source: `npx github:GuyNachshon/components add ModelUsage`
- Source: `src/ModelUsage.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| companies * | `ModelUsageCompany[]` |  |  |
| metrics | `readonly ModelUsageMetric[]` |  |  |
| defaultMetric | `ModelUsageMetric` |  |  |
| title | `string` |  |  |
| previous | `ModelUsageTotals` |  |  |
| since | `string` |  |  |
| kinds | `Record<string,ModelUsageKind>` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { ModelUsage } from '@guynachshon/components/ModelUsage';
const llm = (
  id: string,
  name: string,
  tokens: number,
  cost: number,
  requests: number,
  tasks: Record<string, number>,
) => ({
  id,
  name,
  usage: { tokens, cost, requests },
  tasks: Object.fromEntries(
    Object.entries(tasks).map(([task, share]) => [
      task,
      {
        tokens: Math.round(tokens * share),
        cost: cost * share,
        requests: Math.round(requests * share),
      },
    ]),
  ),
});
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 720 }}>
      <ModelUsage
        title="This week"
        previous={{ tokens: 7050000, cost: 61.2, requests: 2810 }}
        companies={[
          {
            id: 'anthropic',
            name: 'Anthropic',
            color: '#d97757',
            models: [
              llm('opus', 'Claude Opus 5.5', 1240000, 40.5, 480, {
                analyze: 0.3,
                code: 0.4,
                test: 0.15,
                search: 0.15,
              }),
              llm('sonnet', 'Claude Sonnet 5.5', 2180000, 12.6, 900, {
                code: 0.5,
                test: 0.2,
                search: 0.2,
                analyze: 0.1,
              }),
            ],
          },
          {
            id: 'openai',
            name: 'OpenAI',
            color: '#10a37f',
            models: [
              llm('gpt', 'GPT-5.5', 1520000, 6.9, 700, { code: 0.35, analyze: 0.35, search: 0.3 }),
            ],
          },
        ]}
      />
    </div>
  );
}
```
