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
