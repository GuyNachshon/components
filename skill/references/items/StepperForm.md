# StepperForm

A multi step form with per step validation, next and back navigation, async submit with error display, and a success screen.

- Group: Inputs
- Import: `import { StepperForm } from "@guynachshon/components/StepperForm";`
- Copy the source: `npx github:GuyNachshon/components add StepperForm`
- Source: `src/StepperForm.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps * | `readonly StepperFormStep[]` |  |  |
| initialValues * | `StepperFormValues` |  |  |
| onComplete | `(values:StepperFormValues)=>void\|Promise<void>` |  |  |
| initialStep | `number` |  |  |
| step | `number` |  |  |
| onStepChange | `(index:number)=>void` |  |  |
| submitLabel | `string` |  |  |
| submittingLabel | `string` |  |  |
| success | `(values:StepperFormValues,reset:()=>void)=>ReactNode` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & Record<`--${string}`,string\|number>` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { StepperForm } from '@guynachshon/components/StepperForm';
export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <StepperForm
        initialValues={{ name: '', email: '' }}
        submitLabel="Create account"
        submittingLabel="Creating…"
        steps={[
          {
            id: 'profile',
            title: 'Profile',
            heading: 'Your profile',
            description: 'Tell us who will use the workspace.',
            validate: (v) => ({ name: String(v.name ?? '').trim() ? undefined : 'Enter a name' }),
            render: ({ values, setValues, errors }) => (
              <label style={{ display: 'grid', gap: 6 }}>
                Name
                <input
                  value={String(values.name ?? '')}
                  onChange={(e) => setValues({ name: e.target.value })}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <span role="alert">{errors.name}</span>}
              </label>
            ),
          },
          {
            id: 'contact',
            title: 'Contact',
            heading: 'How to reach you',
            render: ({ values, setValues }) => (
              <label style={{ display: 'grid', gap: 6 }}>
                Email
                <input
                  type="email"
                  value={String(values.email ?? '')}
                  onChange={(e) => setValues({ email: e.target.value })}
                />
              </label>
            ),
          },
        ]}
        onComplete={async () => {}}
        success={(values, reset) => (
          <div>
            <p>Account created for {String(values.name)}.</p>
            <button type="button" onClick={reset}>
              Start over
            </button>
          </div>
        )}
      />
    </div>
  );
}
```
