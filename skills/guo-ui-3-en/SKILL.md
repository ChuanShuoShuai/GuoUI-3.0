---
name: guo-ui-3-en
description: Design, generate, or restyle personal blogs, homepages, and content sites with the GuoUI 3.0 soft glass visual standard. Use when the user mentions GuoUI, GuoUI 3.0, soft glassmorphism, frosted glass blog UI, personal blog redesign, a unified UI standard, or asks for a glassmorphism visual system for a static blog or personal website.
---

# GuoUI 3.0 Soft Glass Visual Standard (English Skill)

GuoUI 3.0 is a lightweight, restrained, open-source UI standard for personal blogs and content sites. It holds content on translucent frosted-glass surfaces, expresses hierarchy and interaction through a single accent color, and keeps reading calm.

## Visual Pillars

- **Glass surfaces**: `rgba(255, 255, 255, 0.46)` in light / `rgba(30, 30, 36, 0.46)` in dark, layered with a 155° highlight gradient, a fine light border, `blur(28px) saturate(160%)`, and a soft shadow.
- **Single accent color**: default `#187aff` (`--guo-accent`). Active states use an accent 12%–15% tint with an 18%–22% inner ring; hover uses a 10%–14% tint. Override the CSS variables to rebrand.
- **Radius scale**: 24px primary cards, 18px compact panels, 15px callouts and menus, 10–12px controls, 999px pills.
- **Restrained motion**: transition only color, background, border, shadow, and opacity (160–300ms). Never add hover lifts, scaling, or rotation. Always respect `prefers-reduced-motion`.
- **Flat icons & buttons**: icon tiles, avatars, logo marks, and buttons use no colored drop shadows — rely on fills, gradients, and borders; reserve shadows for cards, panels, menus, and overlays.
- **Zero dependencies**: pure CSS plus optional vanilla JS. No external fonts, icon fonts, or frameworks; draw icons with inline SVG.

## When to Use

- Building or restyling a personal blog, homepage, article page, archive, portfolio, or content landing page;
- The user names GuoUI / GuoUI 3.0 / soft glassmorphism / frosted glass style;
- A static site needs unified design tokens, theme switching, and polished components.

Not a fit: heavily decorative marketing pages or dense admin dashboards. If such a page is requested, keep GuoUI tokens and surfaces and state the adaptation explicitly.

## Workflow

1. **Clarify**: page type, interface language, tech stack (plain static / Hexo / Hugo / Astro / VitePress), and whether a light/dark toggle is needed.
2. **Add the stylesheet**: copy `assets/guo-ui-3.css` into the user's project (e.g. `css/guo-ui-3.css`) and reference it with `<link rel="stylesheet">`. Never guess a CDN URL and never rewrite or trim the tokens.
3. **Start from the skeleton**: use `assets/starter.html`, keep `<body class="guo-body">`, and add `.guo-topblur` + `.guo-navbar` when a floating header is wanted. Control themes via `<html data-guo-theme="light|dark">`; inline a tiny pre-paint script that reads `localStorage` to avoid flashes.
4. **Compose pages**: prefer existing `.guo-*` classes from `references/components.md`. Custom layout CSS must only reference `--guo-*` tokens — no hard-coded colors, radii, or shadows.
5. **Shape content**: organize around blog needs (nav, hero/search, article cards, sidebar panels, subscribe block, footer). Write in the user's language with realistic copy; do not invent private personal data.
6. **Self-check & deliver**: verify against the checklist below, output complete runnable files, and tell the user how to preview and change the accent/theme.

## Core Tokens Cheat Sheet

Full reference: `references/design-tokens.md`.

| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| `--guo-accent` | `#187aff` | inherited | Accent, links, primary action |
| `--guo-text` | `#1a1a1a` | `#e8e8ec` | Body and headings |
| `--guo-text-secondary` | `#666666` | `white / 62%` | Secondary copy |
| `--guo-glass-bg` | `white / 46%` | `30,30,36 / 46%` | Glass fill |
| `--guo-glass-border` | `white / 62%` | `white / 14%` | Glass border |
| `--guo-glass-shadow` | `0 12px 30px rgba(15,23,42,.13)` | `0 12px 30px rgba(0,0,0,.38)` | Card shadow |
| `--guo-radius-2xl` | `24px` | inherited | Primary card radius |
| `--guo-blur` | `28px` | inherited | Glass blur |

## Component Cheat Sheet

Full markup: `references/components.md`.

- Surfaces: `.guo-glass`, `.guo-card`, `.guo-card--compact`, `.guo-card--interactive`, `.guo-card--glow-tl` / `--glow-bl`
- Icons & avatars: `.guo-icon-pill`, `.guo-icon-tile`, `.guo-avatar`
- Buttons: `.guo-btn` + `--primary` / `--gradient` / `--glass` / `--outline` / `--ghost` / `--danger` / `--icon` / `--sm` / `--lg` / `--pill`
- Forms: `.guo-field`, `.guo-input`, `.guo-textarea`, `.guo-select`, `.guo-search`, `.guo-checkbox`, `.guo-radio`, `.guo-switch`
- Navigation & menus: `.guo-navbar`, `.guo-nav-link`, `.guo-menu`, `.guo-menu__item`
- Tags & pills: `.guo-chip`, `.guo-tag`, `.guo-badge`, `.guo-segment`
- Content: `.guo-prose`, `.guo-quote`, `.guo-code`, `.guo-code-wrap`, `.guo-callout`
- Feedback: `.guo-toast`, `dialog.guo-modal` (native dialog)
- Effects: `.guo-topblur` (three `<span>` layers), `body.guo-body` ambient background

## Design Rules

**Do**

- Give the page color depth: `body.guo-body` ships a soft ambient gradient so the glass has something to refract. Custom backgrounds should stay low-saturation and gentle.
- Express active/hover with accent tints plus fine borders — never position or size shifts.
- Use `--guo-text` for body copy and `--guo-text-secondary` for supporting text so both themes stay legible.
- Keep visible `:focus-visible` states on every interactive control; prefer native `<dialog class="guo-modal">` for modals.
- Make layouts work down to 320px: collapse navigation into a `.guo-menu` dropdown, stack grids on narrow screens, and avoid horizontal scrolling.

**Don't**

- Don't mix multiple accent colors or flood the page with high-saturation gradients.
- Don't add hover translate, scale, or rotation animations to buttons or cards.
- Don't add colored drop shadows or outer glows to icon tiles, avatars, logo marks, or buttons; reserve shadows for cards, panels, menus, and overlays.
- Don't hard-code white/black backgrounds or fixed text colors; use tokens so dark mode works.
- Don't pull in external fonts, icon fonts, UI frameworks, or CDNs; use inline SVG icons with `stroke="currentColor"`.
- Don't mix in private selectors from host projects or other systems; this library uses only the `.guo-*` prefix and is an independent standard.

## Self-Check

- [ ] Opens via double-click or a static server with no console errors and no external network requests
- [ ] Light / dark switching works and text contrast remains readable
- [ ] No horizontal overflow at 375px / 768px / 1280px; nav and menus usable
- [ ] Every interactive control is keyboard reachable with a visible focus ring
- [ ] Custom CSS uses only `--guo-*` tokens, no stray magic colors
- [ ] No decorative hover lift / scale animations anywhere
- [ ] Icon tiles, avatars, logo marks, and buttons have no outer drop shadows or colored glows
- [ ] Delivery explains file layout and how to preview locally

## Reference Files

- `references/design-tokens.md` — full token tables, derived colors, typography, elevation, motion, and accessibility rules
- `references/components.md` — HTML structure, class variants, and usage notes for every component
- `assets/guo-ui-3.css` — complete stylesheet ready to copy into a project
- `assets/starter.html` — runnable starter page with theme toggle and floating header
