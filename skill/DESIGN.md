# Design system

The look every `@guynachshon/components` component shares, and the `--oz-` tokens
that theme it. Values are the fallbacks written in the component CSS (`src/*.tsx`,
`src/*-original.ts`, `src/ui-kit.ts`). With no tokens set, every component renders
with these defaults.

## Principles

- **Quiet hairline surfaces.** A 0.5px ring and a faint two-layer shadow lift a card
  off the page, with no heavy borders or fills. Nested blocks use a gray fill instead
  of another shadow.
- **Type does the hierarchy.** Size and weight separate levels, and color doesn't. Labels
  and titles use weight 500; there is almost no bold.
- **Gray by default, color for status.** Text, counts and progress are ink and gray.
  Blue, green, amber and red mean running, done, waiting and failed, and appear in
  badges, dots and bars only.
- **Small and dense.** 12–13px text, 28px controls, 4–8px gaps. It reads like a
  well-made desktop app, not a landing page.
- **Motion explains a change.** Things glide to their new place and fade in. One
  moving thing per area. Every component stops animating under
  `prefers-reduced-motion`, and most also take `motion={false}`.
- **Caller data only.** Components render what the app passes in. They don't fetch,
  don't invent content and don't simulate progress.

## Tokens

Set any of these on an ancestor (usually `:root` or the app's wrapper) and every
component inside that reads it follows. Leave a token unset and each component
keeps its own tuned default for light and dark.

**Type and shape**

| Token | Default | Used for |
| --- | --- | --- |
| `--oz-font` | `"Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | Every component |
| `--oz-font-mono` | `ui-monospace, "SF Mono", Menlo, monospace` | Code, IDs, keys, tool names |
| `--oz-radius-sm` | `5px` | Chips, tags, keys, menu rows |
| `--oz-radius` | `7px` | Controls: fields, buttons, selects |
| `--oz-radius-lg` | `10px` (`14px` in the `uiKit` cards) | Cards, panels, menus, dialogs |
| `--oz-ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | Enter, glide and morph animations |

**Surfaces and text** (light / dark)

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `--oz-ink` | `rgba(0,0,0,.88)` | `rgba(255,255,255,.9)` | Titles, labels, input text |
| `--oz-muted` | `rgba(0,0,0,.61)` | `rgba(255,255,255,.62)` | Body and secondary text |
| `--oz-placeholder` | `rgba(0,0,0,.27)` | `rgba(255,255,255,.28)` | Placeholders, the faintest text |
| `--oz-surface` | `#ffffff` | `#1c1c1e` | Cards and fields |
| `--oz-subtle` | `rgba(0,0,0,.03)`–`.05` | `rgba(255,255,255,.04)` | Gray layers, chip fills, hover washes |
| `--oz-overlay` | `#ffffff` | `#1b1b1e` | Menus, popovers, dialogs |
| `--oz-border` | `rgba(0,0,0,.06)` | `rgba(255,255,255,.08)` | Hairlines at rest |
| `--oz-border-strong` | `rgba(0,0,0,.1)` | `rgba(255,255,255,.2)` | Edges on hover and focus |
| `--oz-primary` | `rgba(0,0,0,.88)` | `rgba(255,255,255,.9)` | Primary buttons, checked controls, send |
| `--oz-on-primary` | `#fcfcfc` | `#161618` | Text and icons on the primary fill |
| `--oz-focus` | `rgba(0,96,226,.7)` | `rgba(77,141,255,.8)` | Keyboard focus ring |
| `--oz-shadow-card` | `0 0 0 .5px rgba(0,0,0,.06), 0 1px 1px -1px rgba(0,0,0,.1), 0 1px 2px 0 rgba(0,0,0,.05)` | `0 0 0 .5px rgba(255,255,255,.1), 0 1px 2px 0 rgba(0,0,0,.4)` | Edge and lift of cards |
| `--oz-shadow-popover` | `0 0 0 .5px rgba(0,0,0,.08), 0 12px 28px -10px rgba(0,0,0,.16), 0 1px 2px 0 rgba(0,0,0,.05)` | `0 0 0 .5px rgba(255,255,255,.12), 0 12px 28px -10px rgba(0,0,0,.6)` | Menus and dialogs above the page |

**Status** (light / dark)

| Token | Light | Dark | Meaning |
| --- | --- | --- | --- |
| `--oz-info` | `#0070d6` | `#4fb0fe` | Running, live |
| `--oz-success` | `#1e8a4f` | `#7dcf9f` | Done, connected |
| `--oz-warning` | `#b25e00` | `#ffb35c` | Needs attention, waiting for you |
| `--oz-danger` | `#c4320a` | `#ff8a7a` | Failed, destructive |
| `--oz-info-soft` | `rgba(1,144,254,.1)` | `rgba(79,176,254,.14)` | Info badge background |
| `--oz-success-soft` | `rgba(95,200,138,.14)` | `rgba(125,207,159,.14)` | Success badge background |
| `--oz-warning-soft` | `rgba(242,138,46,.12)` | `rgba(242,161,92,.14)` | Warning badge background |
| `--oz-danger-soft` | `rgba(240,68,56,.1)` | `rgba(255,107,95,.14)` | Error badge background |

**Palette** for dots, bars, charts and category colors: `--oz-blue` `#0190fe`,
`--oz-green` `#5fc88a`, `--oz-amber` `#e8b000`, `--oz-orange` `#f28a2e`, `--oz-red`
`#f04438`, `--oz-pink` `#ee3e9e`, `--oz-purple` `#a651f0`, `--oz-teal` `#13b3a0`,
`--oz-cyan` `#14b3f0`. Several components keep the same palette color in dark mode,
and others lighten it.

### Which components read the tokens

About 220 of the 266 components read them. Each reference file says which on its
`Theming:` line. The ones with fixed colors are mostly artwork:

- **Effects:** the gradients and clouds, `GridBackground`, `BlurCrossfade`, `GradientText`, `TextReveal`, `TiltCard`,
  `CoverFlow`, `GlowKeyboard`, `LogoCluster`, `ModelWheel`, `EnrichmentOrbit`,
  `IntegrationBeam`.
- **Scenes and illustrations:** `AgentTeam`, `AgentMode`, `GhostedChat`,
  `InspectAgentCard`, `InspectComposer`, `IntegrationFlow`, `IntegrationGrid`,
  `LeadSourcing`, `OutreachBranches`, `ProjectFlow`, `TeamInvite`, `WorldMap`,
  `RegionDach`, `VoiceCapture`, `VoiceOrb`.
- **Small primitives with their own grays:** `Spinner`, `Skeleton`, `ShimmerText`,
  `NumberTicker`, `ProgressPill`, `SideFolder`, `LayerStack`, `TabOverload`,
  `EmptyCalendar`, `ModelMenu`, `AgentRecap`.

Re-theme those through their own props, or leave them as they are. A component reads
a token when its CSS, or a local module it imports, contains `var(--oz-`.

## Typography

| Role | Size / line height | Weight | Color |
| --- | --- | --- | --- |
| Body | 13px / 20px | 400 | `--oz-muted` |
| Title, label | 13–14px / 20px | 500 | `--oz-ink` |
| Secondary, meta | 12px / 16px | 400–500 | `--oz-muted` |
| Small (badges, keys, axis labels) | 11px / 14–16px | 500 | `--oz-muted` |
| Code and IDs | 12px / 16px, `--oz-font-mono` | 400 | `--oz-ink` |

- Fonts are antialiased (`-webkit-font-smoothing: antialiased`), and numbers that change
  use `font-variant-numeric: tabular-nums` so they don't shift.
- Long names and IDs wrap (`overflow-wrap: anywhere`) and never overflow a card.
- Weight 600 is rare; don't add bold for emphasis.

## Spacing, size and shape

- **Gaps:** 2, 4, 6, 8, 10 and 12px. 6 and 8 are the most common, inside rows and between controls.
- **Card padding:** 12–18px. Card headers commonly use `16px 18px 12px`, and rows `12px 18px`.
- **Control heights:** 28px default, 24px small, 32px large. Icons are 16px, or 12–14px in dense rows.
- **Radius:** 5px chips and keys, 7px controls, 10px cards and menus, and 50% for avatars and dots.
- **Dividers:** `.5px solid var(--oz-border)`.
- **Width:** cards fill their container (`width: 100%`). Most set a `max-width` that fits
  their content, so place them in a grid column instead of stretching them.

## Surfaces

- **Card:** `--oz-surface` background, `--oz-radius-lg` corners, `--oz-shadow-card`.
- **Nested block:** `--oz-subtle` fill with no shadow, and 0.5px dividers between rows.
- **Overlay** (menu, popover, dialog): `--oz-overlay` background with
  `--oz-shadow-popover`, and a dimmed backdrop for modal dialogs only.
- **Field:** a 0.5px ring that becomes `--oz-border-strong` on hover. On focus, the field
  or its container gains a 2px `--oz-focus` ring.

## Interaction

- **Focus:** `outline: 2px solid var(--oz-focus)` with a 2px offset, on
  `:focus-visible` only. Selectable rows use an inset ring. Never remove focus without
  replacing it.
- **Hover:** a `--oz-subtle` wash, or a step up in border strength. No lift or scale on
  hover inside product UI.
- **Disabled:** `opacity: .4` and `cursor: default`.
- **Keyboard:** menus, lists and trees move with the arrow keys, Escape closes, and
  ⌘/Ctrl+Enter confirms where a component documents it.

## Motion

| Change | Duration | Easing |
| --- | --- | --- |
| Hover and color changes | 140–160ms | `ease` |
| Reveals, fades, menus opening | 200–300ms | `--oz-ease` |
| Layout glides and morphs | 240–400ms | `--oz-ease` |

- Transitions name their properties (`opacity`, `transform`, `background-color`);
  there's no `transition: all`.
- `motion={false}` (or `data-motion="off"` on the root) turns off decorative motion.
  `prefers-reduced-motion: reduce` turns off transitions and animations everywhere.
- Live values (timers, streamed text) update in place without animating the layout.

## Dark mode

Add the class `dark` or `data-theme="dark"` to any ancestor, such as `<html>`.
Components switch through `:where(.dark, [data-theme="dark"])` rules. `:where()` keeps
specificity at zero, so your own rules still win.

Components built on `uiKit` (`src/ui-kit.ts`) fall back to private `--_oz-*`
variables that the kit defines once for light and once for dark, so an unset token
still switches. A token you set always wins over them.

## Theming

Brand the components through the tokens in the app's global CSS. Set only what you
change.

```css
:root {
  --oz-font: "Geist", ui-sans-serif, system-ui, sans-serif;
  --oz-primary: #2b5cff;
  --oz-on-primary: #ffffff;
  --oz-focus: rgba(43, 92, 255, .7);
  --oz-radius-lg: 12px;
}
:where(.dark, [data-theme="dark"]) {
  --oz-primary: #7d9bff;
  --oz-on-primary: #0b0f1a;
  --oz-focus: rgba(125, 155, 255, .8);
}
```

- **Set the dark value too.** A token set only on `:root` also wins in dark mode, so give
  every color token a value under the dark selector, or point it at a variable that
  already switches.
- **`--oz-muted` covers two text levels.** Many components draw body text and fainter
  meta text from it with different defaults (`.61` and `.45`). Setting it gives both the
  same color, so set it only when the brand needs it.
- **Contrast:** keep `--oz-ink` and `--oz-muted` at 4.5:1 or more on `--oz-surface`,
  `--oz-on-primary` at 4.5:1 on `--oz-primary`, and `--oz-focus` at 3:1 against the page.
- **From shadcn/ui:** map `--primary` to `--oz-primary`, `--primary-foreground` to
  `--oz-on-primary`, `--ring` to `--oz-focus`, `--border` to `--oz-border`,
  `--background` to `--oz-surface`, `--foreground` to `--oz-ink`, and
  `--muted-foreground` to `--oz-muted`. Wrap the values in `hsl()` or `oklch()` as the
  theme stores them.
- Component-specific variables (`--ui-<name>-*`) are internal. Don't theme through them.

## Building a new component in this style

Start from `uiKit('.ui-<name>')` in `src/ui-kit.ts`. It returns the card, headings,
buttons, focus, inputs, status tones, motion and dark mode, scoped to the root class.
Add only the layout the component needs, read colors and radii through the `--oz-`
tokens above with their defaults as fallbacks, and don't add new `--oz-` names.
Inject the CSS with `<style href="oz-<name>" precedence="default">` so React
deduplicates it across instances.
