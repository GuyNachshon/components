import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PricingPlans } from '../dist/PricingPlans.js';
const render = props => renderToStaticMarkup(createElement(PricingPlans, props));

test('PricingPlans renders caller plans, limits and integrations', () => {
  const html = render({
    title: 'Custom pricing',
    plans: [{ id: 'p', name: 'Custom plan', price: { monthly: 12, yearly: 10 }, limits: [{ label: 'Custom limit', value: '7' }], features: [{ label: 'Custom feature', included: true }], pick: 1, cta: 'Custom CTA' }],
    integrations: [{ name: 'Custom integration', icon: 'C' }],
    className: 'caller-class',
    style: { '--ui-ppc-accent': 'pink' },
  });
  assert.match(html, /Custom pricing/);
  assert.match(html, /Custom plan/);
  assert.match(html, /Custom limit/);
  assert.match(html, /Custom feature/);
  assert.match(html, /Custom CTA/);
  assert.match(html, /caller-class/);
  assert.match(html, /--ui-ppc-accent:pink/);
});

test('PricingPlans omits demo fixtures and copy when no data is passed', () => {
  const empty = render({});
  assert.match(empty, /No plans to show yet/);
  const html = render({ plans: [{ id: 'x', name: 'Only' }] });
  for (const demo of ['Starter', 'Growth', 'Scale', 'Google Analytics', 'Stripe', 'Choose your plan', '14-day free trial', 'Unlimited dashboards', 'Popular']) {
    assert.doesNotMatch(html, new RegExp(demo));
    assert.doesNotMatch(empty, new RegExp(demo));
  }
  assert.match(render({ motion: false }), /class="ui-ppc oz-motion-off"/);
  assert.match(render({}), /class="ui-ppc"/);
});
