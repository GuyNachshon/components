# Review checklist

Run this before you finish any task that uses `@guynachshon/components`. Copy it into
your response, check every line against the code you wrote, and fix each failure.
Mark a line n/a when it can't apply. Then run it again. Stop when every line passes
or you have told the user why one cannot.

## 1. Automated sweeps

Run these from the project root, adjusting `src/` and the copy folder to the
project. An error message is not a pass. Each hit is a fix unless the user asked for it.

```bash
# Copied component files stay as they came: change props and content, not the files
git diff --stat -- src/components/ui

# Example content copied from a reference and left in (add the names you used)
grep -rnE "Acme|Lorem|John Doe|example\.com" src --include="*.tsx" | grep -v components/ui

# Restyling a component from outside
grep -rnE "\.ui-[a-z]+|--ui-[a-z]+-" src --include="*.css" --include="*.scss" --include="*.tsx" | grep -v components/ui

# Tokens set for light only: every color token on :root needs a dark value too
grep -rn -- "--oz-" src --include="*.css"

# Classes or helpers you removed must have no users left
grep -rn "<removed class or function name>" src
```

Then run the project's type check (`tsc --noEmit` or its build), and its lint script if it has one.

## 2. Review

```
Review:
Choice
- [ ] Every spot uses the component the Decision rules name
- [ ] Nothing hand-built is left next to the component that replaced it (old spinner, old JSON, old buttons)
- [ ] One way in for the whole app: package imports or copied files, not both
- [ ] No decorative effect inside product UI

Props and data
- [ ] Only props from references/items/<Name>.md (or the source's props type); tsc passes
- [ ] Statuses, timers, costs, steps and labels come from real app state, not example data
- [ ] Labels name what really happens (no "Searching the web" in an app that doesn't search)
- [ ] Costs and tokens are each node's own, not pre-summed; times in milliseconds
- [ ] Callbacks do the real thing (approve calls the backend, regenerate regenerates) or are left out

Look and motion
- [ ] The component's own CSS is untouched; className and style only place it
- [ ] One animated component per area; none side by side
- [ ] Colors stay quiet: no colored dots, rings or backgrounds added around components
- [ ] No duplicate information (a progress bar next to a component that shows progress)
- [ ] No extra card or border around a component that already is a card
- [ ] The component sits on the page's grid; no margins added inside it

States
- [ ] Loading: the component's own running state, or skeletons in the real layout
- [ ] Empty: the page shows a next step (EmptyState) instead of an empty component
- [ ] Error: failed calls show as failed in the component, with the message
- [ ] Decisions stay visible after they are made (approved, denied, edited)
- [ ] Dark mode: components switch with the app (class "dark" or data-theme="dark" on an ancestor)
- [ ] Brand: colors, font and radius come from --oz- tokens, each color with a dark value

Accessibility
- [ ] Keyboard handling, labels and reduced motion are the component's own, not overridden
- [ ] Components that need a name got one (label on fields, aria-label on icon buttons and segmented controls)
- [ ] Focus is visible on every control, and text keeps 4.5:1 contrast after theming
```
