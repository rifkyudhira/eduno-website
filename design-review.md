# Shared design system — initial review

Scope: extraction of homepage foundations, shared UI constructors, shared motion, documentation, and the live component reference. Reviewed against `design.md` on 13 December 2026.

## Integration

- Homepage article cards and their secondary actions now use `EdunoUI.articleCard` / `EdunoUI.button`.
- All existing primary sweeps use the extracted shared initializer.
- Homepage and component reference use the same `tokens.css`, `styles.css`, UI library, and motion controller.
- The reference demonstrates buttons, text links, section headings, statistics, subject links, benefit cards, a quote card, an article card, and social cards.
- The homepage retains its static semantic content and its existing page-specific behavior.

## Checks performed

| Check | Result |
| --- | --- |
| `npm run check` | Passed: JavaScript syntax and static design contract for both HTML pages |
| Desktop, 1440px | Shared typography and theme variants inspected; no horizontal overflow |
| Tablet, 834px | Shared card grids and homepage feature geometry inspected; no horizontal overflow |
| Mobile, 390px | Cards stack, controls fit, feature media stays square; no horizontal overflow |
| Typography | Apfel roles 500/400/700, 130% leading, 2% tracking confirmed in computed styles |
| Local imagery | No broken image elements found in either page |
| Primary buttons | One sweep overlay per control; light surfaces use dark sweep, dark surfaces use white sweep |
| Secondary controls | Surface-aware resting text/icon colors; shared markup and styles preserved |
| Pricing | `EDUNO10` updates monthly total to Rp117,000 |
| Articles | Category replacement and shared article action open the corresponding dialog |
| Dialogs | Close behavior retained after extraction |
| Mobile menu | Opens/closes; column layout preserved during exit; no transient horizontal overflow |
| Runtime logs | No captured error-level messages on either page |
| Reduced motion | Shared CSS and preference-handling paths reviewed statically; preference emulation was not available through the browser controls used |

## Corrections made during review

Form controls now explicitly inherit the tracking token. The mobile menu remains a column while its closing transition runs. These bring the implementation into alignment with the documented conventions.

## Intentional exceptions

The internal reference page uses a simplified header and demonstration copy. Those exceptions are recorded in `design.md`; component appearance and state behavior remain shared. Account access and payment processing remain portfolio previews.

Future pages need their own review; this record does not certify subsequent changes.
