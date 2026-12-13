# Eduno — Maulana Rifky’s Website Design Portfolio

**Eduno is a website design portfolio project by Maulana Rifky.** It explores a bright, approachable identity for an education platform, pairing clear content hierarchy with expressive student imagery and carefully paced interactions.

The project translates a Figma homepage into a responsive website and reusable design system. Orange calls to action, teal accents, deep purple sections, and Apfel Grotezk typography give the experience its character.

## Design and experience

- Responsive hero, student statistics, subjects, education benefits, learning features, testimonials, pricing, articles, and contact footer.
- Full-bleed illustrations balanced with a shared text container.
- Primary-button color sweeps, secondary-button fills, and full-width animated text-link underlines.
- Staggered entrances, eased image reveals, and reduced-motion support.
- Shared components organized using an atomic design perspective.

This is a portfolio implementation, not a connected education service. Account access and payments are previews. Pricing demonstrates monthly/yearly selection and the `EDUNO10` preview discount. Enrollment actions open an information dialog with an email destination.

## Explore locally

Requirements: Python 3 and Node.js/npm. No package installation or build step is required.

```sh
npm start
```

- Homepage: [localhost:3002](http://localhost:3002/)
- Live design system: [localhost:3002/styleguide.html](http://localhost:3002/styleguide.html)

## Design system

Read [design.md](design.md) for typography, colors, spacing, layout, components, interaction states, motion, and page-review conventions.

- `tokens.css` owns local fonts and design foundations.
- `styles.css` defines shared visual patterns, responsive layouts, and interaction styles.
- `components/ui.js` provides DOM constructors for buttons, links, headings, statistics, subject links, benefit cards, quotes, articles, and social cards.
- `components/motion.js` provides reusable entrance and content-update animations.

`AGENTS.md` requires future agents to read the design system before page work and verify an initial page against it before finishing.

## Project structure

```text
index.html               Homepage composition
app.js                   Homepage navigation, pricing, subjects, articles, dialogs
tokens.css               Shared design tokens and local fonts
styles.css               Visual system and responsive compositions
components/              Shared UI and motion controllers
assets/                  Supplied logos, illustrations, icons, and Apfel fonts
styleguide.html          Live component reference
styleguide.js            Shared-component examples
styleguide.css           Reference-page composition only
design.md                Atomic design system and verification criteria
AGENTS.md                Agent implementation and review instructions
scripts/check-design.mjs Static design-contract checks
```

## Validation

```sh
npm run check
```

This runs JavaScript syntax checks and a static audit of page structure, local resources, and design-system wiring. Visual review at desktop, tablet, and mobile widths remains required; automated checks alone do not certify appearance or accessibility.

See [design-review.md](design-review.md) for the initial shared-system review and the checks performed after extraction.

## Assets and reference

The visual starting point is the supplied [Figma design](https://www.figma.com/design/I0ko0VSNqyBYCIUTPKKF2v/PRODUCTIVE-TIME-?node-id=198-41), refined through implementation reviews. Supplied SVG artwork and local Apfel fonts are reused directly. The hero uses a local derivative that clips thin export-edge artifacts; its original source is retained.

Missing article photos and testimonial portraits use text-led editorial cards and initials. Demonstration content and pricing illustrate the portfolio concept.
