# Design system

The visual identity shared by every `@guynachshon/components` component. The source of truth is `src/ui-kit.ts`; the values below are copied from it and from the components that use it (`src/agent-shared.ts`, `src/PromptComposer.tsx`, `src/FileUpload.tsx`).

## Principles

- **Quiet hairline surfaces.** Cards and fields are separated from the page by a 0.5px ring and a faint shadow, not by fills or heavy borders. Dividers are 0.5px lines in `--oz-border`.
- **Typography-led hierarchy.** Hierarchy comes from size and weight, not color or decoration. Titles are 14px at weight 500; everything else is 13px or 12px. Secondary text uses `--oz-muted`.
- **Caller-driven content.** Components render what the app passes in. They do not fetch data, own the file list, or pick a model. Actions are async callbacks; components track pending and error state around them.
- **Reduced motion respected.** Every component stops transitions and animations when the OS asks for reduced motion, and when the caller sets `motion={false}` (or `data-motion="off"` on the root).

## Tokens

Components read host variables and fall back to library defaults, so a component renders correctly with no theme at all. Each fallback below is the literal value in `src/ui-kit.ts`.

| Variable | Fallback | Used for |
| --- | --- | --- |
| `--oz-font` | `Inter, "InterVariable", ui-sans-serif, system-ui, -apple-system, sans-serif` | Root font family |
| `--oz-ink` | `rgba(0,0,0,.88)` | Titles, strong text, input text |
| `--oz-muted` | `rgba(0,0,0,.61)` (root text); `rgba(0,0,0,.55)` in component rules | Body text, eyebrows, summaries, status |
| `--oz-border` | `rgba(0,0,0,.08)` | Dividers, textarea ring, hairline rings in components |
| `--oz-subtle` | `rgba(0,0,0,.05)` (buttons, `kbd`); `rgba(0,0,0,.04)` (textarea) | Secondary button fill, inset backgrounds |
| `--oz-surface` | `#fff` (light); `#1c1c1e` (dark) | Card background |
| `--oz-primary` | `#000` | Primary button fill, checkbox accent |
| `--oz-on-primary` | `#fcfcfc` | Text on primary buttons |
| `--oz-focus` | `rgba(0,96,226,.7)` | Keyboard focus ring |
| `--oz-radius-lg` | `14px` | Card radius |
| `--oz-shadow-card` | `0 0 0 .5px rgba(0,0,0,.06), 0 1px 1px -1px rgba(0,0,0,.1), 0 1px 2px 0 rgba(0,0,0,.05)` | Card elevation |
| `--oz-wash` | `rgba(0,0,0,.08)` | Button hover fill |
| `--oz-placeholder` | `rgba(0,0,0,.36)` | Textarea placeholder (set in `PromptComposer`, not in `ui-kit.ts`) |

Notes:

- `--oz-placeholder` is the only token in this table that is not read by `uiKit()`. It is used by `PromptComposer`'s own CSS with the same fallback.
- Status colors are not tokens. They are literal hex values (see Status colors).
- Component-specific variables (for example `--ui-composer-*`) exist inside component CSS. They are not part of the system and should not be themed.

## Typography

| Role | Size / line height | Weight | Color | Where |
| --- | --- | --- | --- | --- |
| Body | 13px / 20px | 400 | `--oz-muted` on the root | Root, paragraphs |
| Title | 14px / 20px | 500 | `--oz-ink` | `h3`, `strong` |
| Secondary | 12px / 16px | 400 | `--oz-muted` | Eyebrows, muted text, summaries, status, `kbd`, badges |
| Button | 13px / 20px (inherited) | 500 | `--oz-ink` | `button` |

- The root sets `font: 13px/20px var(--oz-font, …)` and `-webkit-font-smoothing: antialiased`.
- `overflow-wrap: anywhere` is set on the root so long file names and IDs wrap instead of overflowing.
- `p` has `margin: 6px 0 0`; `h3` and `strong` use the title style above.
- `kbd` uses 12px / 16px in the same family.

## Spacing and radius

Spacing is in pixels and follows what the components use:

- Card header padding `16px 18px 12px`; body rows `12px 18px`; footers `12px 18px`; content areas `0 18px 16px`.
- Inline gaps: `6px` (button groups, action rows), `10px` (header rows), `12px` (step rows and icons).
- Inset blocks: `8px` top margin, `10px 12px` padding.
- Dividers: `border-top: .5px solid var(--oz-border)`.

Radius scale actually used by the kit:

| Radius | Value | Used for |
| --- | --- | --- |
| Card | `--oz-radius-lg`, 14px | `.root` surfaces |
| Field | 10px | Textarea, inset blocks, notice edge |
| Control | 8px | Buttons, send button |
| Tag | 6px | Badges, `kbd` |
| Round | 50% | Step numbers, file icon |

Card width is `max-width: 580px` and `width: 100%`. Composer and upload surfaces set their own max widths (640px and 560px).

## Surfaces

**Cards** (the root of each component):

- `border-radius: var(--oz-radius-lg, 14px)`
- `background: var(--oz-surface, #fff)`
- `box-shadow: var(--oz-shadow-card, …)`: a 0.5px hairline ring, then a 1px ambient shadow, then a 2px contact shadow.
- `overflow-wrap: anywhere`, `box-sizing: border-box`.

The three layers of the default card shadow:

1. `0 0 0 .5px rgba(0,0,0,.06)`: the hairline ring that defines the edge.
2. `0 1px 1px -1px rgba(0,0,0,.1)`: a tight shadow under the edge.
3. `0 1px 2px 0 rgba(0,0,0,.05)`: a faint lift.

**Nested blocks** use a fill rather than a shadow: `--oz-subtle` for inset blocks and step numbers, with `.5px` dividers between rows.

**Floating and inset fields** (see Controls) use a 0.5px ring with no fill change on hover.

## Controls

**Buttons**

- Height `28px`, padding `0 12px`, radius `8px`, weight 500, `font: inherit`, `cursor: pointer`.
- Default (secondary): `background: var(--oz-subtle)`, text `--oz-ink`, no border or outline.
- Hover (enabled only): `background: var(--oz-wash)`.
- Primary (`data-primary` attribute): `background: var(--oz-primary)`, text `--oz-on-primary`. Hover drops to `opacity: .88`.
- Disabled: `opacity: .4`, `cursor: default`. The send button in `PromptComposer` uses a subtle fill and placeholder-colored icon instead.
- Icon buttons (`PromptComposer` send) are 28px squares with a 16px icon.
- Background transition: `background-color 160ms ease`.

**Keyboard focus**

- Buttons, summaries, links, and checkboxes: `outline: 2px solid var(--oz-focus)` with `outline-offset: 2px`, shown on `:focus-visible` only.
- Text inputs and textareas remove the native outline (`outline: none`) and show focus on their container instead (see Inputs).

**Inputs**

- Textarea: `display: block`, `width: 100%`, `min-height: 72px`, `margin-top: 6px`, padding `10px 12px`, radius `10px`, `background: var(--oz-subtle)` (`rgba(0,0,0,.04)` fallback), and a 0.5px ring `box-shadow: 0 0 0 .5px var(--oz-border)`. `resize: vertical`.
- The composer pattern puts the textarea inside a surface container (`background: --oz-surface`, radius 14px, 0.5px ring). On focus, the container gains a 2px ring in `--oz-focus` on top of the hairline: `box-shadow: 0 0 0 .5px var(--oz-border), 0 0 0 2px var(--oz-focus)`. The textarea itself stays unstyled.
- Placeholder color: `--oz-placeholder`.
- Checkboxes: `accent-color: var(--oz-primary)`.

**Disclosure**

- `summary` is 12px `--oz-muted`, `width: fit-content`, `margin-top: 6px`, `cursor: pointer`.

## Status colors

Status is shown with text color (`data-tone` or `data-status` attributes) and, for badges, a tinted background.

| Tone | Text | Badge background | Used for |
| --- | --- | --- | --- |
| Success | `#2f7a52` | `rgba(47,138,91,.12)` | `data-tone=success`, completed upload |
| Error | `#b13d39` | `rgba(194,65,61,.12)` | `data-tone=error`, `role=alert`, failed upload |
| Running | `#2f6fd6` | `rgba(47,111,214,.12)` | `data-tone=running` |
| Notice | `#c9a24a` | (3px inline-start border) | `.ui-agent__notice` |

- `[role=alert]` renders 12px text in the error color with `margin-top: 8px`.
- `[role=status]` renders 12px `--oz-muted`.
- Status colors are literal values, not `--oz-*` tokens. Dark mode does not override them.

## Motion

- **Easing.** The kit's own rules use the CSS keyword `ease`. Component-specific animations use `cubic-bezier(0.32, 0.72, 0.24, 1)` and `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Durations used.** Hover and color changes are 120–160ms (`background-color 160ms ease` on buttons). Reveals and opacity changes are 200–300ms. Decorative status and progress transitions go up to 400ms.
- **Properties.** Transitions name their properties (`background-color`, `color`, `box-shadow`, `opacity`). Avoid `transition: all`.
- **`data-motion="off"`.** Setting `data-motion="off"` on a component root disables all transitions and animations under that root:
  `[data-motion=off] * { transition: none !important; animation: none !important }`. `PromptComposer` and `FileUpload` set this attribute from their `motion` prop (`motion={false}` gives `data-motion="off"`; the default is `"auto"`).
- **`prefers-reduced-motion`.** Inside `@media (prefers-reduced-motion: reduce)`, every descendant of the root has `transition: none !important; animation: none !important`. This applies even when `data-motion` is not set.
- **Runtime checks.** Some components also read `window.matchMedia("(prefers-reduced-motion: reduce)")` in JavaScript to skip timers or animation frames.

## Dark mode

Dark styles apply when an ancestor has the `dark` class or `data-theme="dark"`:

```css
:where(.dark,[data-theme="dark"]) .ui-root { background: var(--oz-surface, #1c1c1e); box-shadow: 0 0 0 .5px rgba(255,255,255,.1); }
```

- `uiKit()` sets this for every card: the surface falls back to `#1c1c1e` and the shadow becomes a light 0.5px ring. The shadow layers are replaced, not added to.
- `:where()` keeps specificity at zero, so a component's own rules and host overrides still win.
- Components with their own dark overrides (for example `PromptComposer`'s composer background `#161618`) set them in the same `:where(...)` form.
- Text and border colors are not redefined in dark mode. Theme them by overriding the `--oz-*` variables on a dark ancestor (see below).

## Theming

Override the `--oz-*` variables on any ancestor. Components inherit them, and no component needs to change.

```css
.my-app {
  --oz-font: "Geist", system-ui, sans-serif;
  --oz-ink: #1a1a1a;
  --oz-muted: rgba(0,0,0,.6);
  --oz-primary: #2b5cff;
  --oz-on-primary: #fff;
  --oz-focus: rgba(43,92,255,.7);
  --oz-radius-lg: 12px;
}
```

- Set variables on the page root or on the component's wrapper. Variables inherit, so one override themes every component inside it.
- Set only what you change. Anything left unset uses the fallback in the Tokens table.
- Keep `--oz-radius-lg` and `--oz-shadow-card` consistent across cards, or the surfaces will not line up.
- Dark themes: set the surface and ink variables on the dark ancestor. The `:where(.dark,…)` rules only supply the default dark card background and shadow; they yield to `--oz-surface` once it is set.

## How components reuse the system

- `uiKit(root)` in `src/ui-kit.ts` returns one CSS string for a root class, such as `uiKit('.ui-agent')`. It covers the card, headings, paragraphs, lists, buttons, focus, inputs, status tones, motion, and dark mode.
- Each component passes its own root class and appends its own rules. `src/agent-shared.ts` exports `agentCss = uiKit('.ui-agent') + …` for the agent components. `PromptComposer` uses `uiKit('.ui-composer')` and `FileUpload` uses `uiKit('.ui-upload')`.
- Rules are scoped to the root class, so a component can be copied alone and still match the rest of the library, and two components on one page do not affect each other.
- Components render their CSS inline in a `<style href="…" precedence="default">` element. The `href` identifies the stylesheet so React deduplicates it across instances.
- To add a component: take `uiKit('.ui-<name>')` as the base, use the existing tokens and the typography and control rules above, and add only the layout rules the component needs. Do not add new `--oz-*` variables.
