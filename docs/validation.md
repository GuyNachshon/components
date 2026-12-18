# Validation

Validated locally on Node 24 with React 19.3.1 and Next.js 16.5.3.

- Strict TypeScript checks passed for the library, gallery, and browser regression fixture.
- Library and production gallery builds passed.
- Seven Node tests passed: source recovery, CLI installation/overwrite safety, copied agent-source/helper compilation, module/example coverage, server rendering of all 86 examples, styling overrides, and absence of upstream branding/business fixtures in shipped source.
- Twenty Playwright tests passed. They cover mounting all 86 examples, representative keyboard/input/dialog interactions, mobile overflow, async rejection/retry, absent handlers, empty datasets, clipboard failure, message deduplication/draft preservation, progress updates, pending-request protection, confirmation/reaction failures, command-menu keyboard/focus behavior, file validation/retry, composer duplicate-send protection and draft preservation, source-link filtering, and mobile layouts for the workflow additions, plan selection, scoped approval and stale-request isolation, correction focus/draft preservation, confirmed run transitions, handoff decisions, and explicit unverified result states.
- Packed archive installed and built in separate Vite and Next.js consumer apps. Browser checks confirmed styles, hydration without application errors, and working click handlers in both.
- Actual npx invocations against the archive copied the original Button/TextField the five workflow modules, and all six agent modules into temporary apps, including the shared helper and license.
- Archive contents checked: all 86 TSX modules, agent helper, declarations, JavaScript, CLI, README, design notes, and license are present. Raw downloads, gallery, fixtures, and credentials are excluded.
- Desktop and mobile gallery screenshots inspected, including new upload/composer/command-menu previews. The command-menu close label was corrected after visual review. All six agent component previews were also inspected.

Not run: exhaustive accessibility certification, all browser engines, every prop combination, or authenticated GitHub Packages publication. Repository lookup for guynachshon/components returned 404. No remote repository or package was created.
