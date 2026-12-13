# Eduno design system

The design contract for Eduno, a website design portfolio project by **Maulana Rifky**. Read this document before building or changing a page. It describes the approved homepage, including refinements made after the Figma reference.

Use atomic design: **foundations → atoms → molecules → organisms → templates → pages**. Preserve the friendly education identity, clear hierarchy, generous spacing, and controlled motion.

## Sources of truth

| File | Responsibility |
| --- | --- |
| `tokens.css` | Local fonts, colors, spacing, shapes, layout, and motion tokens |
| `styles.css` | Shared component states, responsive rules, homepage compositions |
| `components/ui.js` | Reusable native DOM constructors, exposed as `EdunoUI` |
| `components/motion.js` | Shared entrances and content transitions, exposed as `EdunoMotion` |
| `index.html`, `app.js` | Homepage composition and page-specific behavior |
| `styleguide.html` | Live examples on light and dark surfaces |
| `AGENTS.md` | Required implementation and verification workflow |

The latest explicit user request takes precedence. If it changes a reusable convention, update this guide, the shared implementation, and relevant live examples together. Do not silently fork a component for one page.

## Foundations

### Identity and color

Bright, welcoming education design: light editorial areas, deep purple feature sections, teal learning accents, orange calls to action. Reuse provided imagery before introducing new assets.

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#f6f6f6` | Main background |
| `--ink` | `#181818` | Text and dark primary hover sweep |
| `--purple` | `#291747` | Dark education and lesson sections |
| `--violet` | `#6824d7` | Selected controls and feature accents |
| `--teal` | `#19d4b5` | Highlights and selected subject chips |
| `--orange` | `#e39116` | Calls to action, outlines, contact accents |
| `--muted` | `#646464` | Supporting text on light surfaces |

White cards and mint testimonial surfaces are existing secondary surfaces. Use `data-theme="dark"` on a new dark surface to adapt its controls. Use `data-theme="light"` or existing light card classes to reset controls inside a dark section.

### Page metadata and writing

Use `assets/favicon-eduno.png` as the favicon, Apple touch icon, and square social preview. Public page metadata uses the deployed origin `https://eduno-website.pages.dev`, with a unique title, description, canonical URL, Open Graph tags, and a summary social card. Keep the internal style guide `noindex, follow`. The sitemap lists public landing pages only. Structured data must describe the actual portfolio website without invented reviews, credentials, or production services.

Do not use em dashes in titles, descriptions, or visible site copy. Use natural sentences, commas, or colons instead.

### Typography

Self-host Apfel Grotezk from `assets/fonts/`. Do not add a font provider or synthesize weights.

| Role | Face / weight | Scale |
| --- | --- | --- |
| H1 | Mittel / `500` | `clamp(44px, 4.45vw, 72px)` |
| H2 | Mittel / `500` | `clamp(34px, 4.1vw, 64px)` |
| H3 | Mittel / `500` | `26px` |
| Feature heading | Mittel / `500` | `clamp(32px, 3.25vw, 48px)` |
| Body | Regular / `400` | `18px`; compact supporting copy `16px` |
| Button / action label | Fett / `700` | Primary `17px`, secondary `15px`, compact secondary `14px` |
| Navigation | Mittel / `500` | `14px`, uppercase |
| Metadata | Regular / `400` | `13–16px` |

**All text uses 130% line height (`--leading: 1.3`) and 2% tracking (`--tracking: .02em`).** Do not reintroduce negative tracking or competing line heights.

Existing responsive refinements in `styles.css` govern smaller widths: mobile H1 `clamp(40px, 7.5vw, 58px)`, section H2 `38px`, feature H2 `36px`, and body `16–17px`. Allow natural wrapping on new pages.

### Layout, spacing, and shapes

- Shared text/card container: `.content-width`, **1280px maximum**, centered.
- Existing header and hero have a separate **1600px** maximum; do not use that as the default text measure.
- `.section-pad`: `72px 24px` desktop; `60px 24px` tablet; `48px 20px` mobile; `88px` vertical padding on wide desktop.
- Spacing tokens: `4, 8, 12, 16, 20, 24, 32, 40, 48, 72, 88px`. Prefer these existing intervals.
- Buttons: `8px` radius. Soft internal surfaces: `16px`. Cards: `24px`. Strokes: `2px`. Chips: fully rounded.
- Breakpoints: mobile `≤760px`; tablet `761–1100px`; desktop `1101–1599px`; wide desktop `≥1600px`.
- Three-column grids stack on mobile. Feature rows become a single column with imagery first. Avoid horizontal page overflow.

### Assets and media geometry

- Header logo: `logo eduro.svg`. Footer wordmark: `eduno big footer.svg`. Never rebuild the logo with text or CSS shapes.
- Hero: `homepage-image-clean.svg`; original `homepage image.svg` remains intact. The derivative clips thin export-edge artifacts.
- Hero stats: three columns, square outer corners, background full bleed to the right viewport edge.
- Brand rings: centered on `.brand` at every breakpoint, **50% opacity**, mobile scale `.7`.
- Benefits background: `top left.svg` and `right bottom.svg` in matching corners.
- Feature media: square wrappers, `object-fit: cover`, full bleed. Concepts image: only bottom-right corner rounded `24px`. Mobile-access image: only top-left corner rounded `24px`.
- Feature copy stays within 1280px text bounds while media extends to the viewport edges.
- Footer wordmark: `120%` width, approximately `10%` off each side, bottom clipped.
- Preserve supplied subject, statistic, benefit, quotation, social, and action artwork and proportions. The action arrow is `arrow  button ic.svg` (two spaces after “arrow”).

## Atoms

### Assets and icons

`EdunoUI.asset(filename)` resolves a supplied asset relative to the shared script, including from nested pages. `EdunoUI.icon(filename, size = 28, alt = '')` returns an image. Use empty alt for decoration and descriptive alt for meaningful imagery.

Action labels use `.control-label`. Keep its optical offset and the arrow's matching offset. Action icons must not inherit margins from unrelated location imagery.

### Primary button

`EdunoUI.button({ label, href?, onClick?, type?, target? })`

Orange background, dark text and arrow, 18px vertical / 20px horizontal padding, 54px minimum height. Hover lifts 3px and sweeps left to right, changing background and foreground along the same clipped edge:

- Light surface: dark sweep with orange text/icon.
- Dark surface: white sweep with orange text/icon.

The decorative `.button-sweep` is `aria-hidden`. Constructors initialize it automatically; for static HTML call `EdunoUI.enhancePrimaryButtons(root)` once.

### Secondary button

`EdunoUI.button({ label, variant: 'secondary', size?: 'small', href?, onClick? })`

Transparent background, 2px orange outline, dark label/icon on light surfaces and white label/icon on dark surfaces. Hover lifts 3px and fills orange with white text and icon. Default class: `.button-outline`; small variant: `.button-soft`.

Discount-action exception: 12px vertical / 18px horizontal padding, 48px minimum height, 10px gap, no shrinking. Its input takes the remaining width.

### Text link

`EdunoUI.textLink({ label, href, target? })`

Orange Fett label and supplied arrow. Hover underline sweeps left to right across **label, gap, and icon together**. Use one full-width pseudo-element, not text-only decoration.

### Semantics and interaction

Use links for navigation and buttons for actions. Set button types in forms, give controls meaningful names, and wire real destinations/handlers. Preserve keyboard activation, Escape dismissal, native dialog behavior, and ARIA state updates.

The current approved design suppresses separate keyboard-focus outlines and focus-triggered hover effects. Preserve that user choice unless asked to change it; do not describe it as an accessibility certification.

## Molecules

Constructors return native DOM elements and insert text props as text, not HTML. Page controllers own data and behavior.

| Constructor | Props | Pattern |
| --- | --- | --- |
| `sectionHeading` | `title, description?, id?` | Centered H2 with optional copy |
| `stat` | `label, value, icon` | 45px icon, label, value; inside `.stats` |
| `subjectLink` | `label, href, icon, onClick?` | 28px artwork and subject; inside `.subject-strip` |
| `benefitCard` | `title, description, icon` | Gradient icon bar, H3, body |
| `quoteCard` | `quote, name, affiliation` | Quote, initial avatar, attribution |
| `articleCard` | `tag, title, author, intro, href? / onRead?` | Editorial banner, metadata, copy, secondary action |
| `socialCard` | `label, detail, href, icon, iconPosition?, target?` | Contact card; icon position `start` or `end` |

Social cards all start transparent with an orange outline and orange icon tile. Hover turns the card orange, icon tile black, and copy dark. Instagram has no special persistent state; social cards do not lift.

## Organisms

Compose molecules with existing markup and CSS wrappers:

| Organism | Classes / responsibilities |
| --- | --- |
| Header | `.site-header`, `.brand`, `.menu-toggle`, `#navigation`; expanded state, outside click, Escape |
| Benefits | `.benefits.section-pad`, heading, `.benefit-grid.content-width` |
| Testimonials | `.testimonials.section-pad`, heading, `.testimonial-grid.content-width` |
| Learning features | `.feature-row`, optional `.feature-reverse`, `.feature-media`, `.feature-copy` |
| Pricing | `.pricing-layout.content-width`, `.plan-benefits`, `.price-card`, `.discount-form`, `.total-box` |
| Lessons | `.lessons.section-pad`, `.lesson-chips`, `.lesson-description`, primary action; use `aria-pressed` |
| Articles | `.articles.section-pad`, `.article-tabs`, `.article-grid.content-width`; uses shared `articleCard` |
| Footer | `.contact-top`, `.social-grid`, `.footer-links`, `.footer-wordmark-clip` |

These are reusable compositions, not custom elements. Header, pricing, lesson, and dialog business behavior in `app.js` remains homepage-specific. Do not import the whole homepage controller into a new page.

## Templates and pages

Use this order, adjusting relative paths for nested pages:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="styles.css">
<script src="components/ui.js" defer></script>
<script src="components/motion.js" defer></script>
<script src="your-page.js" defer></script>
```

Use semantic landmarks, one page H1, and labeled sections. Page-specific CSS is for composition, not copies of shared buttons, fonts, colors, or cards.

```js
const section = document.querySelector('#learning');
section.append(EdunoUI.sectionHeading({
  title: 'Build your next chapter', id: 'learning-title',
  description: 'Find a learning path that works for you.'
}));
section.setAttribute('aria-labelledby', 'learning-title');
const cards = document.createElement('div');
cards.className = 'benefit-grid content-width';
cards.append(EdunoUI.benefitCard({
  title: 'Understand the concept',
  description: 'Connect ideas, then put them into practice.',
  icon: 'Don’t Just Memorize.svg'
}));
section.append(cards);
EdunoUI.enhancePrimaryButtons();
EdunoMotion.init();
```

If an existing variant cannot express a reusable requirement, extend the shared implementation and document it. The internal style guide has a simplified header as an intentional template exception.

## Motion

Call `EdunoMotion.init()` after initial rendering. After adding content call `observe(container)`; before replacing observed content call `forget(container)`. `animateContent(element)` provides an eased price/description update.

| Behavior | Timing |
| --- | --- |
| Standard hover | 450ms ease-in-out |
| Navigation / underline | 550ms ease-in-out |
| Primary sweep | 650ms ease-in-out |
| Card movement | 650ms ease-out |
| Reveal opacity / movement | 800ms / 1000ms ease-out; mobile movement 850ms |
| Stagger | 90ms increments, capped at 360ms |
| Feature image | 1500ms ease-out, scale 1.045 → 1 |
| Dialog entrance / exit | 500ms ease-out / 280ms ease-in |

Curves: `--ease-in: cubic-bezier(.4,0,1,1)`, `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-in-out: cubic-bezier(.4,0,.2,1)`. Entrances happen once. Avoid bouncy springs, constant floating, scroll hijacking, and long interaction delays. Animate opacity, transforms, or clip-path rather than layout dimensions. Reduced motion disables transitions/movement; content stays visible without JavaScript.

## Required initial-page verification

1. Before implementation, read this guide and map the page to existing atoms, molecules, and organisms.
2. Run `npm run check` after the first complete version. It checks syntax and static integration, **not** visual fidelity.
3. Inspect the new page at desktop 1440px, tablet 834px, and mobile 390px. Let entrances settle and check document width for overflow.
4. Verify Apfel roles, 130% leading, 2% tracking, text-container bounds, spacing, exact assets/crops, radii, and light/dark themes.
5. Exercise primary/secondary hover states, full-width text-link underlines, menus, forms, tabs, dialogs, actual destinations, and keyboard functionality. Check reduced motion when the environment supports it.
6. Compare with `styleguide.html`, fix in-scope mismatches, and report blocked checks honestly.
7. In the completion report state the components reused, checks actually performed, and intentional exceptions. New conventions require corresponding shared-code and guide updates.
