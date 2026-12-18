# Validation

Validated locally on Node 24 with React 19.3.1 and Next.js 16.5.3.

- Strict TypeScript checks passed for the library, gallery, and browser regression fixture.
- Library and production gallery builds passed.
- Six Node tests passed: source recovery, CLI installation/overwrite safety, module/example coverage, server rendering of all 80 examples, styling overrides, and absence of upstream branding/business fixtures in shipped source.
- Fourteen Playwright tests passed. They cover mounting all 80 examples, representative keyboard/input/dialog interactions, mobile overflow, async rejection/retry, absent handlers, empty datasets, clipboard failure, message deduplication/draft preservation, progress updates, pending-request protection, confirmation/reaction failures, command-menu keyboard/focus behavior, file validation/retry, composer duplicate-send protection and draft preservation, source-link filtering, and mobile layouts for the five additions.
- Packed archive installed and built in separate Vite and Next.js consumer apps. Browser checks confirmed styles, hydration without application errors, and working click handlers in both.
- Actual npx invocations against the archive copied the original Button/TextField and all five new modules into temporary apps, including the license.
- Archive contents checked: all 80 TSX modules, declarations, JavaScript, CLI, README, and license are present. Raw downloads, gallery, fixtures, and credentials are excluded.
- Desktop and mobile gallery screenshots inspected, including new upload/composer/command-menu previews. The command-menu close label was corrected after visual review.

Not run: exhaustive accessibility certification, all browser engines, every prop combination, or authenticated GitHub Packages publication. Repository lookup for guynachshon/components returned 404. No remote repository or package was created.
