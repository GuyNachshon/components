# ModelRouter

An editor for routing traffic across models by strategy, showing each model's share, latency and cost, with a fallback rule and a deploy button.

- Group: AI & models
- Import: `import { ModelRouter } from "@guynachshon/components/ModelRouter";`
- Copy the source: `npx github:GuyNachshon/components add ModelRouter`
- Source: `src/ModelRouter.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| models * | `ModelRouterModel[]` |  |  |
| strategies * | `ModelRouterStrategy[]` |  |  |
| live * | `ModelRouterPolicy` |  |  |
| version | `number` |  |  |
| environment | `string` |  |  |
| onDeploy | `(policy:ModelRouterPolicy)=>void\|Promise<void>` |  |  |
| onDeployError | `(error:unknown)=>void` |  |  |
| onChange | `(draft:ModelRouterPolicy)=>void` |  |  |
| title | `string` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { useState } from 'react';
import { ModelRouter, type ModelRouterPolicy } from '@guynachshon/components/ModelRouter';
export default function Example() {
  const [live, setLive] = useState<ModelRouterPolicy>({
      strategy: 'balanced',
      fallback: { enabled: true, from: 'fast', to: 'deep' },
    }),
    [version, setVersion] = useState(1),
    [reject, setReject] = useState(false);
  return (
    <div style={{ width: '100%' }}>
      <ModelRouter
        models={[
          { id: 'fast', name: 'Fast model', p95: 0.6, cost: 0.001 },
          { id: 'deep', name: 'Deep model', p95: 1.8, cost: 0.006 },
        ]}
        strategies={[
          { id: 'balanced', label: 'Balanced', shares: { fast: 1, deep: 1 } },
          { id: 'economy', label: 'Economy', shares: { fast: 4, deep: 1 } },
        ]}
        live={live}
        version={version}
        environment="Example workspace"
        onDeploy={async (policy) => {
          if (reject) throw new Error('Example rejection');
          setLive(policy);
          setVersion((v) => v + 1);
        }}
      />
      <label>
        <input type="checkbox" checked={reject} onChange={(e) => setReject(e.target.checked)} />
        Reject next example deployment
      </label>
    </div>
  );
}
```
