# GuoUI 3.0 Design Token Reference

This document is the token reference for `guo-ui-3.css`. When generating pages, prefer existing component classes; if custom CSS is needed, reference only `--guo-*` variables — never hard-code colors, radii, or shadows.

## 1. Color Tokens

### 1.1 Core Tokens (light / dark)

| Token | Light default | Dark default | Purpose |
| --- | --- | --- | --- |
| `--guo-accent` | `#187aff` | inherited | Single accent: links, active states, primary actions, icon highlights |
| `--guo-accent-hover` | `#0066dd` | inherited | Accent hover / pressed |
| `--guo-accent-contrast` | `#ffffff` | inherited | Text on accent fills |
| `--guo-text` | `#1a1a1a` | `#e8e8ec` | Headings and body copy |
| `--guo-text-secondary` | `#666666` | `rgba(255,255,255,.62)` | Captions, meta, hints |
| `--guo-glass-bg` | `rgba(255,255,255,.46)` | `rgba(30,30,36,.46)` | Glass fill |
| `--guo-glass-gradient` | 155° white highlight gradient | 155° low-alpha white gradient | Highlight layer over glass fill |
| `--guo-glass-border` | `rgba(255,255,255,.62)` | `rgba(255,255,255,.14)` | Fine glass border |
| `--guo-glass-highlight` | `rgba(255,255,255,.62)` | `rgba(255,255,255,.10)` | 1px top inner highlight |
| `--guo-glass-shadow` | `0 12px 30px rgba(15,23,42,.13)` | `0 12px 30px rgba(0,0,0,.38)` | Primary card shadow |
| `--guo-menu-bg` | `rgba(255,255,255,.78)` | `rgba(30,30,36,.86)` | Dropdown / context menus |
| `--guo-modal-bg` | `rgba(255,255,255,.86)` | `rgba(28,28,34,.88)` | Modal fill |
| `--guo-page-bg` | `#eef3fc` | `#0d1017` | Ambient page base |
| `--guo-page-image` | 4 low-saturation radial gradients | Lower-alpha radial gradients | Ambient page backdrop |

### 1.2 Derived Accent Usage

Never introduce a second accent. Build every accent tier with `color-mix()` from `--guo-accent`:

| Semantic | Recipe | Typical use |
| --- | --- | --- |
| Active fill | `color-mix(in srgb, var(--guo-accent) 13%, transparent)` | Active nav, filter chips, segment selection |
| Active ring | `color-mix(in srgb, var(--guo-accent) 22%, transparent)` | Active inner ring `inset 0 0 0 1px` |
| Hover fill | `color-mix(in srgb, var(--guo-accent) 10%, transparent)` | Nav / icon button hover |
| Icon pill fill | `color-mix(in srgb, var(--guo-accent) 14%, transparent)` | `.guo-icon-pill` |
| Focus glow | `color-mix(in srgb, var(--guo-accent) 14%, transparent)` | Input `box-shadow: 0 0 0 3px` |
| Focus outline | `color-mix(in srgb, var(--guo-accent) 55%, transparent)` | `outline: 2px solid` + `outline-offset: 2px` |
| Tag tint | `color-mix(in srgb, var(--guo-accent) 12%, transparent)` | `.guo-tag` |
| Gradient tile | from `color-mix(in srgb, var(--guo-accent) 78%, #fff)` to `color-mix(in srgb, var(--guo-accent) 88%, #10265c)` | `.guo-icon-tile`, `.guo-logo-mark`, `.guo-avatar` |

### 1.3 Derived Neutral Usage

| Semantic | Recipe | Typical use |
| --- | --- | --- |
| Whisper fill | `color-mix(in srgb, var(--guo-text) 4%, transparent)` | Quote background, row hover |
| Light fill | `color-mix(in srgb, var(--guo-text) 5%, transparent)` | Inputs, tag clouds, segment track |
| Border | `color-mix(in srgb, var(--guo-text) 8–10%, transparent)` | Dividers, input borders |
| Secondary text | `color-mix(in srgb, var(--guo-text) 60%, transparent)` | De-emphasized copy |
| Placeholder | `color-mix(in srgb, var(--guo-text) 45%, transparent)` | `::placeholder` |

## 2. Radius Tokens

| Token | Value | Typical use |
| --- | --- | --- |
| `--guo-radius-xs` | `8px` | Close buttons, small marks |
| `--guo-radius-sm` | `10px` | Default and icon buttons |
| `--guo-radius-md` | `12px` | Nav links, small buttons, list rows |
| `--guo-radius-lg` | `15px` | Icon tiles, menu containers |
| `--guo-radius-xl` | `18px` | Compact panels, quotes |
| `--guo-radius-2xl` | `24px` | Primary cards, banners, page blocks |
| `--guo-radius-pill` | `999px` | Pills, tags, badges, toast, switches |

## 3. Elevation and Blur

| Token | Value | Purpose |
| --- | --- | --- |
| `--guo-shadow-sm` | `0 2px 10px rgba(15,23,42,.05)` / dark `rgba(0,0,0,.22)` | Compact panels |
| `--guo-shadow-float` | `0 6px 20px rgba(15,23,42,.10)` / dark `rgba(0,0,0,.35)` | Search bar, floating pills |
| `--guo-shadow-md` | `0 8px 24px rgba(15,23,42,.14)` / dark `rgba(0,0,0,.42)` | Navbar, menus, hovered cards |
| `--guo-shadow-lg` | `0 12px 36px rgba(15,23,42,.20)` / dark `rgba(0,0,0,.50)` | Modals |
| `--guo-glass-shadow` | Primary card shadow (see 1.1) | `.guo-card` |
| `--guo-blur` | `28px` | Primary glass blur radius |
| `--guo-saturate` | `160%` | Glass saturation boost |
| — | `blur(30px) saturate(160%)` | Search bar |
| — | `blur(28px) saturate(160%)` | Navbar, menus, modals |
| — | `blur(24px) saturate(160%)` | Toast |
| — | `blur(18px) saturate(150%)` | Compact panels, glass buttons |

**Progressive blur (`.guo-topblur`)**: height from `--guo-topblur-h` (default 64px). Its three `<span>` children are 100% / 70% / 42% tall with `blur(14px)` / `blur(8px)` / `blur(3px)` and bottom-fading transparent masks; no background overlay.

**Elevation rule**: shadows belong to containers such as cards, panels, search bars, menus, and modals only. Icon tiles, avatars, logo marks, buttons, and checked controls use no outer drop shadows or colored glows (input focus rings are an accessibility state and stay).

## 4. Typography

- Sans stack: `--guo-font-sans` (system UI: SF Pro / Segoe UI / PingFang SC / Microsoft YaHei, etc.)
- Mono stack: `--guo-font-mono` (SF Mono / Cascadia Code / JetBrains Mono / Consolas)
- Base size `15px`, line-height `1.6`; `.guo-prose` uses `15.5px` / `1.85`
- Display `.guo-title-xl`: `clamp(2rem, 5vw, 3.25rem)` / `700` / `letter-spacing: -0.03em`
- Section title `.guo-title`: `1.5rem` / `650` / `-0.02em`
- Subtitle `.guo-subtitle`: `1.02rem` / regular / secondary color
- Eyebrow `.guo-eyebrow`: `12px` / `600` / accent 12% pill
- Card title `.guo-card__title`: `1.04rem` / `600` / `-0.01em`
- Numeric readouts (clock, temperature, stats): `font-variant-numeric: tabular-nums`; large readouts use weight `600` with `-1px` tracking
- Headings always use negative tracking (`-0.01em` to `-0.03em`); body keeps default tracking

## 5. Spacing and Layout (recommended)

| Scenario | Value |
| --- | --- |
| Max content width | `1120px` (`.guo-container`, side padding ≥20px, ≥14px on phones) |
| Card padding | `24px` primary; `18px 20px` compact |
| Card gap | `14–16px` lists; `24px` main grid |
| Title-to-body gap | `8–14px` |
| Form spacing | `6px` label / control / hint; `10px` between fields |
| Sidebar width | `320px` desktop; single column at ≤960px |

## 6. Motion

- Tokens: `--guo-ease: cubic-bezier(0.4, 0, 0.2, 1)`, `--guo-dur-fast: 0.16s`, `--guo-dur: 0.2s`, `--guo-dur-slow: 0.3s`
- **Allowed**: transitions on `color`, `background-color`, `border-color`, `box-shadow`, `filter` (brightness only), `opacity`
- **Forbidden**: hover/focus `transform`, `translate`, `scale`, rotation; autoplaying decorative animations
- **Exceptions**: switch knob translation, dialog fade-in, and toast visibility are functional feedback and allowed
- Under `prefers-reduced-motion: reduce` the library disables transitions and animations automatically; `.guo-no-motion` disables them per container
- Optional global kill switch: `body.guo-body.animation-disabled * { animation-duration: 0s !important; transition-duration: 0s !important; }`

## 7. Theme Convention

1. `:root` holds light tokens by default.
2. Manual dark: `:root[data-guo-theme="dark"]` — set on `<html>`.
3. Without `data-guo-theme`, dark is picked up from `prefers-color-scheme: dark`; `data-guo-theme="light"` forces light.
4. Anti-flash: place a tiny inline script in `<head>` before stylesheets to read `localStorage` and write `data-guo-theme`.
5. Rebrand by overriding two variables (update both):

```css
:root {
    --guo-accent: #10b981;
    --guo-accent-hover: #0b8f66;
}
```

## 8. Compatibility and Accessibility

- Uses modern features: `backdrop-filter`, `color-mix()`, CSS custom properties, `mask-image`. Supported in Chrome / Edge 111+, Safari 16.2+, Firefox 113+.
- Without `backdrop-filter`, the library falls back to more opaque solid fills for major glass components.
- Body and secondary text keep readable contrast in both themes; avoid light grey text on accent fills.
- Keep controls keyboard accessible: `<button>` for actions, `<a>` for links, native `<input>` for checkbox / radio / switch, native `<dialog>` for modals.
- Decorative icons need `aria-hidden="true"`; icon-only buttons need `aria-label`.
