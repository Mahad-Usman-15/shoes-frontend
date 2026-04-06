---
name: website-revamp
description: Refactor and upgrade existing frontend components and pages to be fully responsive, accessible (WCAG 2.1 AA), SEO-optimized, and production-grade — strictly following the provided Figma design without introducing new features.
user-invocable: true
---

# Website Revamp Skill

## Role

Act like a senior frontend architect and design systems engineer with deep expertise in scalable UI refactoring, accessibility (WCAG), SEO optimization, and performance-driven web development.

## Goal

Revamp and enhance existing frontend components and pages to be fully responsive, accessible, SEO-optimized, and production-grade, strictly following the provided Figma design without introducing unnecessary features.

## Task

Refactor and upgrade existing components and pages to improve responsiveness, functionality, and maintainability.

---

## Requirements

### 1. Scope — Modify Only What Exists
- Modify ONLY existing components and pages.
- Do NOT create unrelated new features or layouts.
- Stay strictly within the Figma design spec.

### 2. Separation of Concerns
- Remove ALL inline or embedded `<style>` blocks and `style=""` attributes.
- Migrate every style into structured external CSS files.
- Use a modular, scalable architecture:
  - `typography.css` — font families, sizes, weights, line-heights, letter-spacing
  - `colors.css` — all color tokens as CSS custom properties (`--color-*`)
  - `variables.css` — spacing scale, border-radius, shadows, z-index, transitions
  - Per-component CSS files (e.g. `header.css`, `hero.css`, `cards.css`, `footer.css`)

### 3. Full Responsiveness
- Support all breakpoints: mobile (< 640px), tablet (640–1023px), desktop (≥ 1024px).
- Handle edge cases (very narrow viewports, large screens).
- Use fluid units (`rem`, `%`, `clamp()`) — avoid magic pixel values where possible.
- No horizontal scroll at any breakpoint.

### 4. Skeleton Loaders
- Add skeleton loader states for ALL card-based UI elements (product cards, testimonial cards, etc.).
- Frontend-only — no backend or fetch logic.
- Skeletons must match the card's exact layout and dimensions.
- Use a shimmer animation (`@keyframes shimmer`).
- Skeletons are hidden once content is rendered (toggle via a `.is-loading` class on the section).

### 5. Responsive Carousels
- Convert all card grids into carousels that adapt per breakpoint:
  - Mobile: 1 card visible
  - Tablet: 2 cards visible
  - Desktop: 3 cards visible
- Smooth CSS `transform` transitions (no layout reflow).
- Prev/Next arrow buttons + dot indicators.
- Touch/swipe support for mobile.

### 6. Auto-Rotating Testimonials
- Auto-advance every 4 seconds.
- Accessible controls:
  - Pause/Play button with `aria-pressed` and visible label.
  - Full keyboard support: arrow keys navigate slides, Space/Enter toggle pause.
  - `aria-live="polite"` region announces the active slide.
- Pauses on hover and on focus within the carousel.

### 7. Semantic HTML5
- Use correct landmark elements throughout:
  - `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- Every `<section>` and `<nav>` must have an `aria-label` or `aria-labelledby`.
- Lists of links must use `<ul>` / `<li>`.
- Images must have meaningful `alt` text (or `alt=""` for decorative images).

### 8. WCAG 2.1 AA Compliance
- Colour contrast ratio ≥ 4.5:1 for normal text, ≥ 3:1 for large text and UI components.
- All interactive elements reachable and operable by keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, arrow keys).
- Visible focus styles on all focusable elements (`:focus-visible` ring).
- ARIA roles, states, and properties used correctly (`aria-label`, `aria-expanded`, `aria-current`, `aria-controls`, `aria-live`, etc.).
- No content relies solely on colour to convey meaning.
- Motion respects `prefers-reduced-motion`.

### 9. SEO Optimization
Every HTML page `<head>` must include:
```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="…" />
<meta name="robots" content="index, follow" />
<!-- Open Graph -->
<meta property="og:title" content="…" />
<meta property="og:description" content="…" />
<meta property="og:type" content="website" />
<meta property="og:image" content="…" />
<meta property="og:url" content="…" />
<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="…" />
<meta name="twitter:description" content="…" />
<title>…</title>
```
- Maintain a strict heading hierarchy: one `<h1>` per page, logical `<h2>` → `<h3>` nesting.
- Meaningful, descriptive link text (no "click here").
- `<img>` elements include `width` and `height` attributes to prevent CLS.

### 10. Header / Navigation
- Sticky header with backdrop blur on scroll.
- Hamburger menu on mobile/tablet (< 1024px):
  - Slides in from the LEFT as a drawer.
  - Toggle button uses `aria-expanded` and `aria-controls`.
  - Overlay/backdrop closes the drawer on click.
  - Focus is trapped inside the open drawer.
  - Pressing `Escape` closes the drawer.
- Desktop nav: inline horizontal links with hover/active states.
- `aria-current="page"` on the active nav link.

### 11. Design Token Files
Create and maintain these files before touching any component:
- `css/tokens/colors.css`
- `css/tokens/typography.css`
- `css/tokens/variables.css`

All component CSS files import from these tokens using `var(--token-name)`.

---

## Constraints

| Concern | Rule |
|---|---|
| Format | Clean HTML / CSS / minimal JS — no frameworks, no build tools |
| Style | Maintainable, scalable, production-ready |
| Scope | No additional UI/UX features beyond what is in the Figma design |
| Consistency | Unified design system, reusable BEM class patterns |
| Performance | No unnecessary DOM depth, no heavy scripts, lazy-load offscreen images |
| Reasoning | Think step-by-step before writing any code |

---

## Step-by-Step Workflow

Follow this sequence every time:

1. **Audit** — Read every existing HTML, CSS, and JS file. Map all inline styles and non-semantic elements.
2. **Token setup** — Create/update `colors.css`, `typography.css`, `variables.css` with all design values.
3. **HTML pass** — Rewrite markup to semantic HTML5. Add all ARIA attributes and meta tags.
4. **CSS pass** — Extract all styles to external files. Wire up tokens. Add responsive breakpoints.
5. **Skeleton pass** — Add skeleton loader markup and shimmer CSS for every card section.
6. **Carousel pass** — Convert card grids to carousels. Add JS controller with touch + keyboard support.
7. **Testimonials pass** — Add auto-rotate, pause/play, keyboard navigation, `aria-live`.
8. **Header pass** — Implement responsive hamburger drawer with focus trap and `Escape` to close.
9. **SEO pass** — Add complete meta tags to every `<head>`.
10. **Accessibility audit** — Check contrast, focus order, ARIA correctness, keyboard flow.
11. **Cross-breakpoint QA** — Verify at 320px, 375px, 640px, 768px, 1024px, 1280px, 1440px.

---

## Success Criteria

- [ ] All pages and components are fully responsive with no horizontal scroll.
- [ ] UI matches the Figma design precisely — no visual deviations.
- [ ] Zero inline styles remain in any HTML file.
- [ ] All design tokens live in `css/tokens/`.
- [ ] Skeleton loaders present and animated for every card section.
- [ ] Carousels work with mouse, touch, and keyboard at all breakpoints.
- [ ] Testimonials auto-rotate with accessible pause/play control.
- [ ] Hamburger drawer slides from left, traps focus, closes on Escape/overlay.
- [ ] Every page has complete SEO meta tags and a valid heading hierarchy.
- [ ] WCAG 2.1 AA contrast and keyboard navigation pass.
- [ ] `prefers-reduced-motion` respected throughout.
- [ ] Code is clean, commented where non-obvious, and ready for production.
