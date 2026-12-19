# PricingPlans

A row of pricing plan cards with prices that roll between options, feature lists, and a count of integrations each plan includes.

- Group: Apps
- Import: `import { PricingPlans } from "@guynachshon/components/PricingPlans";`
- Copy the source: `npx github:GuyNachshon/components add PricingPlans`
- Source: `src/PricingPlans.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | `ReactNode` |  | Heading. Omit to hide. |
| subtitle | `ReactNode` |  | Supporting line under the heading. Omit to hide. |
| plans | `PricingPlan[]` | `[]` |  |
| integrations | `PricingIntegration[]` |  |  |
| defaultBilling | `PricingBilling` |  |  |
| currency | `string` |  | Currency code (e.g. "EUR") or symbol prefix used when a price has no code. |
| motion | `boolean` |  | Decorative transitions and the price roll. Default true. |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
import { PricingPlans } from '@guynachshon/components/PricingPlans';
import type { PricingPlan } from '@guynachshon/components/PricingPlans';
const plans: PricingPlan[] = [
  {
    id: 'team',
    name: 'Team',
    price: { monthly: 20, yearly: 16 },
    limits: [{ label: 'Seats', value: '5' }],
    features: [
      { label: 'Shared workspaces', included: true },
      { label: 'SSO', included: false },
    ],
    cta: 'Choose Team',
  },
  {
    id: 'business',
    name: 'Business',
    badge: 'Recommended',
    price: { monthly: 50, yearly: 40 },
    limits: [{ label: 'Seats', value: '25' }],
    features: [
      { label: 'Shared workspaces', included: true },
      { label: 'SSO', included: true },
    ],
    cta: 'Choose Business',
  },
];
export default function PricingPlansExample() {
  return (
    <PricingPlans
      title="Pricing"
      subtitle="Pick the plan that fits your team."
      plans={plans}
      currency="$"
    />
  );
}
```
