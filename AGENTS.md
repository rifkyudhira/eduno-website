# Repository instructions

Eduno is a website design portfolio project by **Maulana Rifky**, built with dependency-free static HTML, CSS, and JavaScript. Keep that architecture unless the user asks otherwise.

## Before page work

1. **Read `design.md` first**, then inspect `tokens.css`, relevant `styles.css` rules, and `components/ui.js`.
2. Use `styleguide.html` as the live component reference and inspect existing local assets.
3. Map the work to the guide's atomic hierarchy. Reuse tokens, atoms, molecules, and organism markup. Use `EdunoUI` for dynamic shared controls/cards and `EdunoMotion` for reusable entrances.
4. Load foundations before styles and shared scripts before page code. New pages get their own controller; do not import homepage-specific `app.js` just to obtain components.
5. Preserve the latest approved conventions. User requests take precedence; when one changes a shared convention, update `design.md`, shared code, and examples together.

## Mandatory review after an initial new page

**After the first complete implementation, verify the page against `design.md` before declaring it complete.**

- Run `npm run check` and fix failures.
- Inspect desktop, tablet, and mobile widths specified in the guide.
- Verify fonts, line height, tracking, containers, spacing, media geometry, radii, surface themes, button/link states, and motion/staggering.
- Exercise links, controls, forms, navigation, and dialogs; preserve semantic names and keyboard operation.
- Check missing assets, horizontal overflow, runtime errors, and reduced motion. Static checks do not replace browser review.
- Fix in-scope mismatches. Report components reused, actual checks performed, intentional exceptions, and any blocked verification. Never claim a blocked check passed.

This review needs no additional approval. Continue through implementation and verification within the user's authorized scope.

## Shared-code conventions

- Foundation values belong in `tokens.css`; avoid competing page-specific design values.
- Extend shared variants rather than copying button/card implementations.
- Preserve shared label/icon alignment and synchronized primary sweeps.
- Reuse supplied assets; do not replace them with generic imagery or screenshots as page content.
- Add no dependencies for routine layout, components, or animation.
- Keep README framed as Maulana Rifky's website design portfolio project. Do not invent awards, clients, credentials, or production functionality.
