# @guynachshon/components

86 React 19 component modules with TypeScript props, self-contained CSS, and a searchable local gallery. Works with standard React apps and Next.js. Tailwind is optional.

## Run the gallery

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Every module has an editable, type-checked example and a copyable usage snippet. `npm run build:gallery` outputs a static site to `gallery-dist/`.

## Add editable components with npx

The CLI copies editable `.tsx` files into your app, plus any required local helpers (`appearance.ts` and, for agent controls, `agent-shared.ts`). Keep those helpers beside the copied components. Use PascalCase or kebab-case names. It refuses to overwrite existing files; choose a different directory to compare an update. It also copies the required copyright/license notice.

Once the package is published to GitHub Packages:

```sh
# Configure once, using an account with read access to the private package.
npm config set @guynachshon:registry https://npm.pkg.github.com --location=user
npm login --scope=@guynachshon --registry=https://npm.pkg.github.com

# Run in your React app.
npx @guynachshon/components list
npx @guynachshon/components add Button TextField
npx @guynachshon/components add date-picker --dir components/ui
```

The default output is `src/components/ui`. Import the copied source:

```tsx
import { Button } from './components/ui/Button';
```

**Before the first publication**, use the local archive. In this library run `npm pack`, then in your app:

```sh
npx --yes --package /absolute/path/to/guynachshon-components-0.1.0.tgz components add Button TextField
```

The CLI does not install or change your app's dependencies. Your app needs React 19 and its React TypeScript types. Node 22.12+ is required for the tooling.

## Install the shared library instead

After the same private registry setup:

```sh
npm install @guynachshon/components
```

```tsx
'use client';

import { Button } from '@guynachshon/components/Button';
import { TextField } from '@guynachshon/components/TextField';

export function ProjectForm() {
  return (
    <form onSubmit={event => event.preventDefault()}>
      <TextField label="Project name" name="name" required />
      <Button type="submit">Save</Button>
    </form>
  );
}
```

Root named exports are also available. Per-module imports keep related components together, e.g. `Card`, `CardHeader`, `CardContent`, and `CardFooter` from `/Card`. The two skeleton variants live in `/Skeleton` and `/SkeletonClean`; root exports call the second variant `SkeletonClean`.

React remains a peer dependency. CSS is embedded and hoisted by React 19 when a component renders; there is no global stylesheet or reset to import. Client directives remain in the published JavaScript. In Next.js, callbacks and local state belong in a client component; server components may render the library's client components with serializable props.

## Content and customization

App-specific data belongs in props: contacts, email bodies, messages, agent prompts, model lists, integration logos, and layer labels. Examples live in `gallery/examples/`, outside the published component code. SVG illustrations are decorative scenes, not backend integrations or calendar applications.

Use `className` and `style` overrides. Composite controls may apply these to their wrapper or overlay; native input props retain their native targets. Shared CSS variables use `--oz-*`, including `--oz-font`, `--oz-ink`, `--oz-muted`, `--oz-surface`, and `--oz-blue`; component-specific `--ui-*` variables offer finer control. Defaults preserve the original styles. Components that include dark styles respond to `.dark` or `[data-theme="dark"]` on an ancestor.

Action callbacks are real application boundaries. Email sending/discarding, decisions, recommendations, tips, and reactions await their callbacks, keep failed actions retryable, and disable actions without handlers. Message playback is controlled by `speaking` and `onSpeak`; the component does not simulate audio. The gallery explicitly labels simulated outcomes.

`CommentThread.onReply(text, message)` provides a stable ID: persist that message ID when updating `messages` to avoid duplicate replies. Incoming messages take precedence over matching local replies. `ProgressTracker` accepts updated step completion values while preserving local changes across equivalent parent rerenders. Use a React `key` when switching between different drafts or independent component sessions so local editing state resets intentionally.

Design geometry, motion timing, icon paths, and ordinary English UI labels remain implementation defaults. This is not a full localization framework or a newly unified design system.

## Development and checks

```sh
npm run typecheck
npm run build
npm test
npm run test:browser
npm run build:gallery
npm run test:consumers
```

Browser tests use installed Google Chrome locally and Playwright Chromium in CI. Run `npx playwright install chromium` for CI. The tests cover all gallery modules, representative keyboard controls, mobile overflow, failed actions, clipboard failure, source extraction, CLI overwrite protection, and server rendering. Consumer fixtures install the actual archive before building Vite and Next.js.

The original downloads remain untouched locally under `components/`. See [the inventory](docs/inventory.md) for the 47 compiled-only candidates excluded from the library. `node scripts/recover.mjs` extracts into a new `.recovered/` directory and refuses an existing output directory; it cannot overwrite maintained sources. Raw downloads and the original acquisition script are excluded from Git and the npm archive.

## Private release

Package metadata targets `guynachshon/components` and `https://npm.pkg.github.com`. No package has been published by this implementation. The repository lookup returned 404; it must exist and be accessible before release.

After creating/accessing the private repository and configuring package-write credentials, run the checks above, update the version, then publish deliberately with `npm publish`. Keep tokens in user configuration or CI secrets, never in this repository. GitHub documents its authentication requirements in [Working with the npm registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry).

[LICENSE](LICENSE) retains the original MIT copyright and permission notice. [NOTICE.md](NOTICE.md) describes third-party material. Branding was removed from maintained component code; original reference downloads were not rewritten.

### Workflow components

Five workflow components share the existing `--oz-*` theme variables and accept `className` / `style`. Add them with the same CLI:

```sh
npx @guynachshon/components add FileUpload CommandMenu PromptComposer ActivityTimeline SourceList
```

The remote command requires the package to be published and your GitHub Packages registry authentication. Until then, use the local tarball command above after `npm pack`.

| Component | App contract |
| --- | --- |
| `FileUpload` | Supply `files` and `onFiles(File[])`. The app owns uploading, IDs, progress, cancellation, and persistence. Optional `onRetry` / `onRemove` can return promises. The picker checks `accept` and `maxSize` for both drops and selection; validate again on your server. Failed batches add nothing automatically. |
| `CommandMenu` | Supply `open`, `onOpenChange`, and items with unique IDs and `onSelect`. Search includes labels, groups, and keywords. Arrow keys skip disabled commands; Enter selects; Escape closes and returns focus. The menu stays open on failure. While a command is pending, selection and dismissal are locked to prevent duplicate actions. Group adjacent items with the same group label. Shortcut labels are display-only; opening shortcuts belong to the app. |
| `PromptComposer` | Supply `value`, `onValueChange`, and `onSend`. Enter sends; Shift+Enter adds a line; IME composition does not send. The component never clears your controlled draft. After successful sending, the app decides whether to clear it, preserving any text typed while waiting. Use `running` / `onStop` for generation cancellation; `toolbar` and `attachments` accept your own controls. |
| `ActivityTimeline` | Supply events with stable IDs, title, status, optional preformatted time / ISO `dateTime`, and expandable details. No simulated progress or timers. |
| `SourceList` | Supply sources with stable IDs, title, optional link, metadata, and preview content. HTTP(S), root-relative, dot-relative, and fragment links are supported; unsupported schemes render as text. Links navigate in the same tab. |

Examples are available in the gallery. These components do not require Tailwind, an AI SDK, an upload service, or any runtime dependency beyond React.

### Agents and AI

Six additional components support reviewing and directing an agent's work. They share the existing visual tokens and do not depend on an AI provider or SDK.

| Component | Behavior and app contract |
| --- | --- |
| `AgentPlan` | A reviewable sequence with expandable details and optional steps. `onStart` receives the plan ID and included step IDs. Required steps are always included. The app owns selection and execution status. |
| `ApprovalRequest` | Shows the destination/scope, consequences, optional acknowledgement, and approve-once/deny actions. Supply a new `requestId` whenever the requested action or scope changes. Authorization must still be enforced by your backend. |
| `AssumptionReview` | Confirm or correct inferred requirements. Failed saves preserve the draft; successful resolution is rendered from app-owned assumptions. Changing an assumption's ID, value, or status replaces that row's editor with the new authoritative data. |
| `AgentRunControls` | Pause/resume/stop/retry controls appropriate to the supplied run status. `canPause` defaults to false. Callback completion means the request was sent, not that the run stopped. Update `status` from backend acknowledgement. |
| `AgentHandoff` | Shows the source, destination, reason, and exact context being transferred. Accept/decline callbacks receive the handoff ID; the app confirms the resulting status. Use a new ID when the handoff context changes. |
| `AgentResult` | Separates the outcome, checks, evidence, and limitations. No confidence scores or inferred success. Artifact and action slots accept your application's links and controls. |

All decision callbacks may be synchronous or asynchronous. Failed requests remain retryable; successful requests lock until the app supplies the appropriate new identity/status. Components do not repeatedly send requests while awaiting acknowledgement. Run controls remount their request state when `runId` or `status` changes. Plans reset when `planId` changes; approvals and handoffs reset when their IDs change. Remount a component to retry an acknowledged request if your backend reports that no state transition occurred. Unmounting or replacing an identity does not cancel an already-dispatched backend request.

The CLI automatically copies `agent-shared.ts` and `appearance.ts` beside these six components. A matching existing helper is reused; a modified helper is never overwritten. For a manual copy, include the helper too. The helper contains the common styles and async request handling, keeping those behaviors consistent across the agent components.

Research rationale and limitations: [Agent component design notes](docs/agent-components.md).

### Visual base and configuration

The 75 recovered modules retain their source CSS (with the upstream token prefix renamed). `npm run audit:visual` compares every recovered CSS block against the local originals in `components/` and writes `docs/visual-audit.json`. This checks styles, not pixel equivalence: gallery content, fonts, viewport, and interaction state also affect appearance.

All eleven original additions now default to a richer treatment inspired by the original illustrations: layered paper and tiles, fine connectors, soft depth, restrained accent color, and short entrance/press motion. Their functional base remains available:

```tsx
<AgentPlan
  {...planProps}
  appearance="rich"           // or "minimal"
  accentColor="#6774e8"
  motion={true}               // false disables decorative animation
  illustration={false}        // omit for default artwork, or pass your own ReactNode
/>
```

These optional props apply to `AgentPlan`, `ApprovalRequest`, `AssumptionReview`, `AgentRunControls`, `AgentHandoff`, `AgentResult`, `FileUpload`, `CommandMenu`, `PromptComposer`, `ActivityTimeline`, and `SourceList`. Compact controls keep their primary task prominent: the command menu, composer, and timeline show artwork only when you supply it. `ComponentAppearance` is exported as a TypeScript type. System reduced-motion preferences always override decorative animation. Artwork never represents backend progress or completion.

The recovered components keep their own APIs and existing motion behavior. Customize their documented props and CSS variables through `style`; the gallery's **Customize source variables** panel lists the variables found in each original. Motion in those components follows their existing reduced-motion handling; the new `motion` prop is not silently added to those APIs. The panel applies preview-only CSS overrides; copy those variables into your component's `style` prop when using them in an app.

Source installation includes `appearance.ts` whenever needed and also `agent-shared.ts` for agent controls. Keep helpers beside the copied components. The CLI discovers helper imports, reuses identical files, and refuses to overwrite edited helpers. All appearance configuration remains local; no font, icon, or image CDN is required.
