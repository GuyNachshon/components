---
name: guynachshon-components
description: Use when building React UI with the @guynachshon/components library, adding one of its components to a project with the CLI, choosing a component for a screen (chat, agents, forms, tables, feedback, navigation, cards, motion), or wiring its props for accessibility and styling.
---

# @guynachshon/components

A typed React 19 component library. Each component is a single self-contained file with its own styles, and the CLI copies the source into your app so you can edit it.

## When to use

- The user asks for a UI piece this library covers (a button, a form field, a data table, a chat composer, an agent timeline, an empty state, a toast).
- The project is React 19 (or Next.js App Router) and the user wants components that match the library's look.
- Do not use it for a design system the project already owns. Map to the existing components instead.

## Install

Copy components into the project (never overwrites existing files):

```bash
npx @guynachshon/components list
npx @guynachshon/components add Button TextField Select [--dir src/components/ui]
```

Import from the package, or from the copied files if you added them:

```tsx
import { Button, TextField, Select } from "@guynachshon/components";
```

Peer dependencies: `react` and `react-dom` ^19.

## Rules

1. **Copy the source, then use it.** `add` copies the component files into the project. Edit the copies when the design needs to change. Do not fork the package.
2. **Pass caller data only.** Components take the data you pass in. Do not invent sample rows, fixtures, names, or mock agents in product code. Sample data belongs in stories or tests, not in the component.
3. **`className` and `style` go to the root element.** Use them for layout (margins, width, grid placement). Use the documented props for variants and sizes instead of overriding internals.
4. **`motion` (default `true`) controls decorative animation.** Components that take it turn their extra motion off with `motion={false}`. Components without the prop follow `prefers-reduced-motion` in CSS.
5. **`"use client"`.** Most components are client components and carry the directive. In the Next.js App Router, import them from a client boundary or let the file's directive handle it. Keep data fetching in server components and pass results in as props.
6. **Keep the component's own props.** Components wrap native elements where it makes sense (`ButtonProps` extends `button` attributes, `TextFieldProps` extends `input`), so `onClick`, `disabled`, `name`, `aria-*` and `ref` work as usual.

## How to pick a component

**Chat and agents**
- Composing and sending: `ChatComposer`, `PromptComposer`, `FileUpload`
- Messages and tool calls: `MessageText` (`MessageActions`), `ToolCallCard`, `ToolCallGroup`, `ReasoningSummary`, `ResponseStream`, `ThinkingLoader`
- Human-in-the-loop: `ApprovalCard`, `ApprovalRequest`, `DecisionCard`, `PermissionRequest`, `AgentRunControls`
- Agent state and timelines: `AgentTrail`, `AgentTree`, `AgentTeam`, `AgentBoard`, `AgentOverview`, `MissionTimeline`
- Comments: `CommentThread`, `CommentsPanel`

**Inputs and forms**
- Text: `TextField`, `TextArea`, `NumberInput`, `OtpInput`, `TagInput`
- Choice: `Select`, `Combobox`, `Checkbox`, `Switch`, `ToggleGroup`, `SegmentedControl`, `Rating`
- Date and time: `DatePicker`, `DateRangePicker`, `TimePicker`, `Calendar`
- Other: `ColorPicker`, `Dropzone`, `FileUpload`
- Layout around a control: `FormField` (adds label, hint, error and ids to any control)

**Data display**
- Tables and lists: `DataTable`, `TreeView`, `Pagination`
- Status and identity: `Badge`, `Avatar`, `AvatarGroup`, `Kbd`, `CodeBlock`
- Numbers: `StatCard`, `KpiChart`, `TrendChart`, `UsageMeter`, `ChangeSummary`, `NumberTicker`

**Feedback**
- Messages: `Toaster` and `toast`, `NotificationStack`
- Loading: `Spinner`, `Skeleton`, `Loading`, `ProgressTracker`, `ProgressPill`
- Empty and hints: `EmptyState`, `Tooltip`

**Navigation and overlays**
- Movement: `Breadcrumb`, `SideFolder`, `ScrollArea`
- Menus: `DropdownMenu`, `ContextMenu`, `Popover`, `HoverCard`
- Modal: `Dialog`, `AlertDialog`

**Cards**
- `Card` with `CardHeader`, `CardContent`, `CardFooter`
- Content cards: `ProjectCard`, `ExperimentCard`, `PricingPlans`, `TestimonialWall`

**Buttons**
- `Button`, `IconButton`

**Motion and backgrounds**
- Backgrounds: `GridBackground`, `FrostCloud`, `GlowCloud`, `GradientFloor`, `ApricotGradient`, `IrisGradient`, `LagoonGradient`
- Text: `GradientText`, `TextReveal`, `ShimmerText` (from `Skeleton`), `NumberTicker`
- Surfaces: `TiltCard`, `BlurCrossfade`

**Recovered originals**
- `AgentPlanOriginal`, `CommandMenuOriginal`, `SkeletonClean` (with `Loading`), and the other `*Original` exports are the components restored from the source designs. Use them when a visual match to the original matters. Otherwise prefer the current component of the same purpose.

## Common prop patterns

- **Controlled and uncontrolled.** Components with a `value` prop are controlled. `defaultValue` sets the start value when uncontrolled. `onChange` receives the new value. Example: `Select` takes `value` / `defaultValue` and `onChange(value, option)`.
- **Field chrome.** Form fields share `label`, `hint`, `error`, `optional`, `size` (`sm` | `md` | `lg`), and `disabled`. A set `error` replaces the hint and marks the field invalid.
- **Open state.** Overlays take `open` with `onOpenChange`, or leave it out and manage their own state.
- **Slots.** `icon`, `iconRight`, `prefix`, `suffix`, `action`, `footer` take any node, usually an inline SVG.
- **Confirm actions.** `AlertDialog` takes `confirmLabel`, `cancelLabel`, `danger`, and `onConfirm`. Return a promise from `onConfirm` to keep the dialog open with a busy button until it settles.

## Accessibility notes

- Pass a visible `label` to fields. Use `aria-label` only when there is no visible label. `FormField` wires `id`, `aria-describedby`, `aria-invalid`, and `aria-required` for you.
- `Spinner` announces its `label` as a status. Leave `label` out when nearby text already says what is loading.
- `Tooltip` takes exactly one focusable child. Keyboard focus shows it at once.
- `AlertDialog` gives focus to its cancel button, so a destructive action is never the default.
- `Avatar` reads its status out after the name. `Toaster` takes a `label` for its notification region, and `Pagination` is a `nav` that accepts `aria-label`.
- `Card` with `interactive` makes the whole card a click target through its title link or button. Put `aria-current` or `aria-pressed` on that title element when it shows a selection.
- `EmptyState` and `Skeleton` should not be the only signal for an important state. Pair them with text.

## Quick reference

| Component | Key props |
| --- | --- |
| `Button` | `variant` (`primary` · `secondary` · `ghost` · `destructive`), `size` (`sm` · `md` · `lg`), `loading`, `icon`, `iconRight` |
| `IconButton` | Icon-only button; pair with `Tooltip` for its label |
| `Card` | `as`, `interactive`, `selected`; with `CardHeader` (`title`, `description`, `icon`, `action`, `titleAs`), `CardContent`, `CardFooter` |
| `TextField` | `label`, `hint`, `error`, `prefix`, `suffix`, `size`, `optional`, `clearable`, `copyable`, `counter`, `onClear`, `inputClassName` |
| `TextArea` | Same field chrome as `TextField` for multi-line text |
| `Select` | `options` (`value`, `label`, `description`, `icon`, `disabled`), `value`, `defaultValue`, `onChange`, `placeholder`, `label`, `hint`, `error`, `name`, `required` |
| `DatePicker` | `value`, `defaultValue`, `onChange(date)`, `min`, `max`, `isDateDisabled`, `locale`, `weekStartsOn`, `label`, `error`, `name` |
| `Switch` | `label`, `description`, `placement` (`start` · `end`), `size` (`sm` · `md`) |
| `TagInput` | `value`, `onChange(tags)`, `validate`, `normalize`, `splitOnSpace`, `max`, `avatar`, `name` |
| `FormField` | Wraps any control: `label`, `hint`, `error`, `required`, `optional`, `counter`, `htmlFor`, and `children` as an element or a function of control props |
| `DataTable` | `title`, `icon`, `columns`, and caller-owned rows with `onRowsChange` to commit edits |
| `Pagination` | `page`, `onPageChange`, `total` or `pageCount`, `pageSize`, `pageSizes`, `onPageSizeChange`, `compact` |
| `Badge` | `tone` (`neutral` · `info` · `success` · `warning` · `danger` · `purple`), `size`, `dot`, `live`, `icon`, `count`, `max` |
| `Avatar` | `name`, `src`, `size` (`20` · `24` · `32` · `40`), `shape`, `status`, `kind` (`person` · `agent`), `seed`, `working` |
| `AvatarGroup` | `max`, `size`, `total` |
| `Dialog` | `footer`, `closeOnBackdrop`, `closeButton`, `closeLabel` |
| `AlertDialog` | `confirmLabel`, `cancelLabel`, `onConfirm`, `onCancel`, `danger` |
| `Tooltip` | `content`, `shortcut`, `side`, `align`, `offset`, `delay`, `disabled`, `open`, `onOpenChange`; `children` is one element |
| `Toaster` | `position`, `inline`, `id`, `duration`, `visibleToasts`, `expand`, `hotkey`, `closeButton`, `label`; call `toast(...)` to show one |
| `Spinner` | `size` (px), `label` |
| `Skeleton` | `width`, `height`, `radius`, `circle` |
| `EmptyState` | `title`, `text`, `action`, `icon`, `bare`, `tall` |
| `ToolCallCard` | `name`, `summary`, `status`, `args`, `result`, `error`, `startedAt`, `duration`, `openOnError`, `onRetry` |
| `ApprovalCard` | `title`, `description`, `risk` (`low` · `medium` · `high`), `details`, `preview`, `motion` |
| `DecisionCard` | `decisions`, `onDecide(id, answer)`, `onLater`, `motion` |
| `ChatComposer` | `placeholder`, `models`, `onSend(message, { model })`, `dictation`, approval and app pickers |
| `MessageText` / `MessageActions` | `actions`, `versions`, `onCopy`, `onRegenerate`, `regenerating`, `onFeedback(kind, reason)`, `onSpeak`, `quiet` |
| `AgentTrail` | `steps`, `title`, `agent`, `expanded`, `onExpandedChange`, `motion` |

For any component not in this table, open its `src/<Name>.tsx` file and read the exported props type. Each prop has a doc comment.
