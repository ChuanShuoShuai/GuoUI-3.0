# GuoUI 3.0 · Soft Glass Visual Standard

[中文](README.md) | English

**GuoUI 3.0** is an open-source UI visual standard for personal blogs, homepages, and content sites: translucent frosted-glass surfaces, a single accent color, a soft radius scale, and restrained motion. Pure CSS, zero dependencies, light/dark themes, and responsive by default — drop it into any static blog or hand-written HTML page.

> This repository **open-sources the UI standard only** (stylesheet, design references, Chinese & English AI Agent Skills, and a demo). It contains no business logic, scripts, configuration, or data from any closed-source desktop system.

<p align="center">
  <img src="assets/preview-light.png" alt="GuoUI 3.0 blog demo in light mode" width="49%">
  <img src="assets/preview-dark.png" alt="GuoUI 3.0 blog demo in dark mode" width="49%">
</p>

## Features

- **Soft frosted glass**: `blur(28px) saturate(160%)` + 155° highlight gradient + fine border + light shadow — airy in light mode, restrained in dark mode
- **One accent color**: defaults to `#187aff`; every active / hover / ring tier is derived with `color-mix()` from the accent, so rebranding takes two variables
- **Theme aware**: follows the system preference, or lock it with `<html data-guo-theme="light|dark">`; ships an anti-flash first-paint pattern
- **Complete blog components**: navbar, glass search bar, buttons, forms, switches, filter chips, dropdown menus, cards, gradient icon tiles, prose typography, code blocks, callouts, toast, and native `<dialog>` modals
- **Signature effects**: three-layer progressive top blur (`.guo-topblur`) and card ambient glow merged into background layers
- **Restrained motion**: transitions limited to color / background / border / shadow / opacity — no hover lifts or scaling; respects `prefers-reduced-motion`
- **Zero dependencies**: no frameworks, external fonts, icon fonts, or CDN requests; works offline
- **Bilingual AI Agent Skills**: two self-contained skill packages ready for TRAE / Claude Code / Cursor and similar tools, so AI assistants can build pages to the GuoUI 3.0 standard

## Repository Layout

```text
.
├── css/
│   └── guo-ui-3.css            # Standalone stylesheet (the single core file)
├── demo/
│   ├── index.html              # Personal blog home demo
│   ├── post.html               # Article page demo
│   ├── components.html         # Component gallery
│   ├── demo.css                # Demo-only layout styles
│   └── demo.js                 # Demo interactions (theme / filter / toast / dialogs)
├── skills/
│   ├── guo-ui-3-zh/            # Chinese AI Agent Skill (self-contained)
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── design-tokens.md
│   │   │   └── components.md
│   │   └── assets/
│   │       ├── guo-ui-3.css
│   │       └── starter.html
│   └── guo-ui-3-en/            # English AI Agent Skill (self-contained)
│       ├── SKILL.md
│       ├── references/
│       └── assets/
├── assets/                     # README preview images
├── index.html                  # Root entry, redirects to demo/
├── LICENSE                     # MIT
└── README.md / README.en.md
```

## Quick Start

### 1. Add the stylesheet

Copy `css/guo-ui-3.css` into your site, e.g. `css/guo-ui-3.css`:

```html
<link rel="stylesheet" href="css/guo-ui-3.css">
```

### 2. Set up the page skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Blog</title>
    <!-- Set the theme before first paint to avoid flashes; omit to follow the system -->
    <script>
        (function () {
            try {
                var t = localStorage.getItem('guo-theme');
                if (t !== 'dark' && t !== 'light') {
                    t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                }
                document.documentElement.setAttribute('data-guo-theme', t);
            } catch (e) {}
        })();
    </script>
    <link rel="stylesheet" href="css/guo-ui-3.css">
</head>
<body class="guo-body">
    <main class="guo-container">
        <section class="guo-card">
            <h2 class="guo-card__title">
                <span class="guo-icon-pill" aria-hidden="true">✦</span>
                Hello, GuoUI 3.0
            </h2>
            <p class="guo-muted">Soft frosted glass starts with a single card.</p>
            <button class="guo-btn guo-btn--gradient" type="button">Start reading</button>
        </section>
    </main>
</body>
</html>
```

`body.guo-body` ships a soft ambient gradient so the glass has color depth to refract. See the full starter at [`skills/guo-ui-3-en/assets/starter.html`](skills/guo-ui-3-en/assets/starter.html) (Chinese: [`skills/guo-ui-3-zh/assets/starter.html`](skills/guo-ui-3-zh/assets/starter.html)).

### 3. Compose components

All component classes, HTML structures, and variants:

- English: [`skills/guo-ui-3-en/references/components.md`](skills/guo-ui-3-en/references/components.md)
- 中文：[`skills/guo-ui-3-zh/references/components.md`](skills/guo-ui-3-zh/references/components.md)

## Themes and Rebranding

The default accent is `#187aff`. Override two variables to rebrand (keep the hover a little darker):

```css
:root {
    --guo-accent: #10b981;
    --guo-accent-hover: #0b8f66;
}
```

Common tokens:

| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| `--guo-accent` | `#187aff` | inherited | Accent, links, primary actions |
| `--guo-glass-bg` | `rgba(255,255,255,.46)` | `rgba(30,30,36,.46)` | Glass fill |
| `--guo-glass-border` | `rgba(255,255,255,.62)` | `rgba(255,255,255,.14)` | Fine glass border |
| `--guo-glass-shadow` | `0 12px 30px rgba(15,23,42,.13)` | `0 12px 30px rgba(0,0,0,.38)` | Card shadow |
| `--guo-radius-2xl` | `24px` | inherited | Primary card radius |
| `--guo-blur` | `28px` | inherited | Glass blur radius |

Full token tables, derived color recipes, typography, and motion rules live in [`design-tokens.md`](skills/guo-ui-3-en/references/design-tokens.md).

## AI Agent Skills

The repository includes two **self-contained** AI Agent Skills (Chinese and English). Each folder carries `SKILL.md`, reference docs, a copy of `guo-ui-3.css` ready to paste into a project, and a `starter.html` template:

- Chinese skill: [`skills/guo-ui-3-zh/SKILL.md`](skills/guo-ui-3-zh/SKILL.md) (`name: guo-ui-3-zh`)
- English skill: [`skills/guo-ui-3-en/SKILL.md`](skills/guo-ui-3-en/SKILL.md) (`name: guo-ui-3-en`)

### Install

Copy the relevant skill folder into your AI tool's skills directory, for example:

```text
# Typical skill folders (pick the one for your tool)
~/.claude/skills/guo-ui-3-en/
~/.trae/skills/guo-ui-3-en/
```

Or add the folder as a project-level skill in your workspace (follow your tool's documentation for exact paths).

### Use

Once installed, mention GuoUI 3.0 or describe the task:

- English: "Redesign my personal blog with GuoUI 3.0 glassmorphism style"
- 中文：「用 GuoUI 3.0 给我的个人博客做一个首页和文章页」

The skill guides the assistant to copy the stylesheet, apply the design tokens and component structures, and verify themes, responsiveness, and accessibility against a self-check list.

## Demo

Open [`demo/index.html`](demo/index.html) locally — no server required, double-clicking works:

| Page | Contents |
| --- | --- |
| [`demo/index.html`](demo/index.html) | Personal blog home: floating progressive-blur navbar, glass search bar, article cards, tag filter + live search, profile / clock / reading list sidebar, subscribe block, toast and about dialog |
| [`demo/post.html`](demo/post.html) | Article page: cover, `.guo-prose` typography, code block with copy button, table, callouts, author card and prev/next links |
| [`demo/components.html`](demo/components.html) | Component gallery: tokens & radii, buttons, forms, nav / menus / chips / segments, icons & cards, prose & callouts, toast / modal, progressive blur & ambient glow |

<p align="center">
  <img src="assets/preview-components.png" alt="GuoUI 3.0 component gallery page" width="100%">
</p>

<p align="center">
  <img src="assets/preview-components-full.png" alt="GuoUI 3.0 component gallery full page" width="100%">
</p>

**GitHub Pages**: the root `index.html` redirects to `demo/`; in Settings → Pages choose the `main` branch root to publish the live demo. The demo also supports light/dark switching and mobile layouts.

## Browser Support

Relies on `backdrop-filter`, `color-mix()`, CSS custom properties, and `mask-image`:

- Chrome / Edge 111+
- Safari 16.2+
- Firefox 113+

Browsers without `backdrop-filter` gracefully fall back to more opaque solid surfaces.

## Design Principles

1. **Content first**: glass holds the content; it never steals the show.
2. **One accent**: every interaction tier is built from accent-derived tints and fine rings.
3. **Round but not loud**: 24px primary cards, 18px compact panels, 10–12px controls, 999px pills.
4. **Restrained motion**: transition only color, background, border, shadow, and opacity — no lifts, scaling, or rotation.
5. **Token-driven**: themes swap CSS variables instead of rewriting components.

## Contributing

Issues and pull requests are welcome. Before submitting, please make sure:

- No external dependencies or build steps are introduced (stay pure CSS / vanilla JS)
- New styles only use `--guo-*` tokens and work in both light and dark themes
- No decorative movement / scale animations are added
- If `css/guo-ui-3.css` changes, sync it to both skills' `assets/guo-ui-3.css`

## License

[MIT](LICENSE) © GuoUI Authors
