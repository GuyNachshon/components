# @guynachshon/components rules for coding agents

Keep this file where your agent reads project rules: paste it into `AGENTS.md` or
`CLAUDE.md`, or save it as `.cursor/rules/oz-components.mdc` with this header:

```
---
description: @guynachshon/components rules for AI chat, agent and SaaS screens in React
globs: ["**/*.tsx"]
alwaysApply: false
---
```

The full skill (which component fits where, wiring, design system, review checklist)
ships in the package under `skill/`.

## Always

1. Use a library component before building AI or agent UI by hand: thinking states,
   tool calls, approvals, agent runs, traces, costs, context, chat input, message
   actions, charts, tables, pickers. Find it in `skill/references/catalog.md` and read
   `skill/references/items/<Name>.md` before using it.
2. Import from `@guynachshon/components/<Name>`, or copy the source with
   `npx github:GuyNachshon/components add <Name>`. Use one way for the whole app.
3. Use only documented props. Don't restyle a component from outside: `className` and
   `style` are for layout. Brand colors, font and radius go into the `--oz-` tokens in
   the global CSS, with a value for dark mode too (`skill/DESIGN.md`).
4. Wire every status, timer, cost and step to real app state (AI SDK `useChat` status
   and tool parts, the agent's spans and events). Example data in the references is
   only a shape to copy, and labels must name what really happens.
5. Costs and tokens are each node's own, and the components add up branches. Times are in milliseconds.
6. One animated component per area (a message, a card, a panel, the composer), never
   two side by side. Use `motion={false}` to quiet the rest.
7. Quiet colors: keep summaries and progress gray. Don't add colored dots, rings or
   backgrounds around components.
8. Nothing jumps: rows and cards keep their size between states. No duplicate
   information next to a component.
9. Approvals and decisions stay visible after they are made.
10. Before finishing: no example content left, no restyled internals, type check passes.

## Never

- Rebuild a library component from scratch, or fork it when props would do.
- A raw JSON dump, a bare spinner or a browser `confirm()` in an AI UI where a component fits.
- Decorative effects (gradients, clouds, orbits, marquees, text reveals) inside the
  product UI. They belong on marketing pages.
