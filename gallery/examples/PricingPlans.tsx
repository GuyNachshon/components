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
