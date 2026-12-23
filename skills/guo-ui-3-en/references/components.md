# GuoUI 3.0 Component Reference

This file lists every class provided by `guo-ui-3.css`, its canonical HTML, and usage notes. Reuse these structures directly when generating pages; do not invent conflicting class names.

## 0. Page Skeleton and Theme

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Site title</title>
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
    <!-- page content -->
    <script>
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-theme-toggle]');
            if (!btn) return;
            var root = document.documentElement;
            var next = root.getAttribute('data-guo-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-guo-theme', next);
            try { localStorage.setItem('guo-theme', next); } catch (err) {}
        });
    </script>
</body>
</html>
```

- `body.guo-body` supplies font stack, font smoothing, ambient gradient backdrop, thin pill scrollbars, and base colors.
- Theme icon swap: show the moon in light mode and the sun in dark mode using a `[data-guo-theme="dark"]` selector to toggle the two SVGs.
- Layout container: `<div class="guo-container">…</div>` (max width 1120px, centered, 20px inline padding).

## 1. Glass Surfaces and Cards

```html
<!-- Glass utility for custom-sized surfaces -->
<div class="guo-glass">…</div>

<!-- Standard card: 24px radius -->
<section class="guo-card">
    <div class="guo-card__header">
        <h2 class="guo-card__title">
            <span class="guo-icon-pill" aria-hidden="true"><!-- inline svg --></span>
            Card title
        </h2>
        <span class="guo-badge">3</span>
    </div>
    <div class="guo-card__meta">Updated 2 hours ago</div>
    <p>Body content.</p>
</section>

<!-- Compact panel: 18px radius, for nested or sidebar use -->
<section class="guo-card guo-card--compact">…</section>

<!-- Interactive card: border highlight on hover only -->
<a class="guo-card guo-card--interactive" href="/post/1">…</a>

<!-- Flush card (media / list inside) -->
<section class="guo-card guo-card--flush">…</section>

<!-- Ambient accent glow (merged into background layers, no overflow) -->
<div class="guo-card guo-card--glow-tl">…</div>
<div class="guo-card guo-card--glow-bl">…</div>
```

Notes: card padding is 24px; `--interactive:hover` only transitions the border to accent 40% — no position or size change.

## 2. Icons, Tiles, and Avatars

```html
<!-- Header icon pill: 26×26, accent 14% fill -->
<span class="guo-icon-pill" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
</span>

<!-- Gradient tile: 48×48, white glyph; --sm is 36×36 -->
<span class="guo-icon-tile" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2"/></svg>
</span>
<span class="guo-icon-tile guo-icon-tile--sm">…</span>

<!-- Avatar: 56px rounded square; --sm 28px, --lg 76px; accepts text or img -->
<span class="guo-avatar">G</span>
<span class="guo-avatar guo-avatar--sm">G</span>
<span class="guo-avatar guo-avatar--lg"><img src="avatar.jpg" alt="Avatar"></span>
```

Recommended inline SVG attributes: `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`. SVGs inside `.guo-icon-pill` scale to 14px; inside `.guo-icon-tile` they scale to 52%. Icon tiles, avatars, and logo marks use no outer shadows — keep them flat with their gradient fills.

## 3. Buttons

```html
<button class="guo-btn guo-btn--primary" type="button">Primary action</button>
<button class="guo-btn guo-btn--gradient" type="button">Gradient accent</button>
<button class="guo-btn guo-btn--glass" type="button">Glass button</button>
<button class="guo-btn guo-btn--outline" type="button">Outline button</button>
<button class="guo-btn guo-btn--ghost" type="button">Ghost button</button>
<button class="guo-btn guo-btn--danger" type="button">Danger action</button>

<!-- Sizes and shapes -->
<button class="guo-btn guo-btn--primary guo-btn--sm">Small 32px</button>
<button class="guo-btn guo-btn--primary guo-btn--lg">Large 44px</button>
<button class="guo-btn guo-btn--gradient guo-btn--pill">Pill button</button>
<button class="guo-btn guo-btn--ghost guo-btn--icon" aria-label="Search"><svg …></svg></button>
<button class="guo-btn guo-btn--primary" disabled>Disabled</button>

<!-- Works as link too -->
<a class="guo-btn guo-btn--gradient guo-btn--pill" href="/subscribe">Subscribe</a>
```

Default height 38px, radius 10px, weight 600; every variant keeps an accent `:focus-visible` outline. Hover changes only background / border / brightness filter — no movement. Buttons never use drop shadows or colored glows; hierarchy comes from fills, borders, and brightness only.

## 4. Form Controls

```html
<div class="guo-field">
    <label class="guo-label" for="email">Email</label>
    <input class="guo-input" id="email" type="email" placeholder="you@example.com">
    <span class="guo-hint">Only used for post updates.</span>
</div>

<select class="guo-select"><option>Personal blog</option><option>Tech notes</option></select>
<textarea class="guo-textarea" placeholder="Write something…"></textarea>

<!-- Checkbox / radio: apply class directly to the input -->
<label><input class="guo-checkbox" type="checkbox" checked> Email me updates</label>
<label><input class="guo-radio" type="radio" name="plan" checked> Public</label>
<label><input class="guo-radio" type="radio" name="plan"> Private</label>

<!-- Switch: label wraps input + slider -->
<label class="guo-switch">
    <input type="checkbox" checked aria-label="Follow system theme">
    <span class="guo-switch__slider"></span>
</label>
```

Inputs are 38px tall, 11px radius, with a text-color 5% fill. Focus adds an accent 60% border plus a `0 0 0 3px` accent 14% glow. Placeholder uses text 45%.

## 5. Glass Search Bar

```html
<form class="guo-search" role="search">
    <span class="guo-search__icon" aria-hidden="true"><svg …search…></svg></span>
    <input class="guo-search__input" type="text" placeholder="Search posts, tags, keywords…" aria-label="Search">
    <button class="guo-search__btn" type="submit" aria-label="Search"><svg …arrow…></svg></button>
</form>
```

About 54px tall with a 20px radius; `:focus-within` adds an accent border and 4px ring. The icon and submit button can also host `<i>` glyphs if the host project already ships an icon font.

## 6. Navbar

```html
<nav class="guo-navbar" aria-label="Primary navigation">
    <a class="guo-navbar__brand" href="/">
        <span class="guo-logo-mark">G</span>
        <span>Site name</span>
    </a>
    <div class="guo-navbar__links">
        <a class="guo-nav-link is-active" href="/" aria-current="page">Home</a>
        <a class="guo-nav-link" href="/posts">Posts</a>
        <a class="guo-nav-link" href="/about">About</a>
    </div>
    <div class="guo-navbar__actions">
        <button class="guo-btn guo-btn--icon guo-btn--ghost guo-btn--sm" data-theme-toggle aria-label="Toggle theme"><svg …></svg></button>
        <a class="guo-btn guo-btn--gradient guo-btn--sm guo-btn--pill" href="/subscribe">Subscribe</a>
    </div>
</nav>
```

The navbar brings its own glass fill and 20px radius. `.guo-nav-link` activates via `.is-active` or `aria-current="page"` and also works on `<button>`. On mobile, hide `.guo-navbar__links` and move links into a `.guo-menu` dropdown.

## 7. Dropdown Menu

```html
<div style="position: relative;">
    <button class="guo-btn guo-btn--glass guo-btn--sm" type="button"
            data-menu-trigger aria-controls="myMenu" aria-expanded="false">Open menu</button>
    <div class="guo-menu" id="myMenu" hidden style="position:absolute; top:calc(100% + 8px); left:0; z-index:20;">
        <a class="guo-menu__item" href="/profile"><svg …></svg>Profile</a>
        <a class="guo-menu__item" href="/posts"><svg …></svg>My posts</a>
        <div class="guo-menu__divider"></div>
        <button class="guo-menu__item guo-menu__item--danger" type="button"><svg …></svg>Sign out</button>
    </div>
</div>
```

Pair with a few lines of vanilla JS to toggle `hidden` and `aria-expanded`, closing on outside click or Escape (see `assets/starter.html`). Menu: 15px radius, 6px padding, 28px blur.

## 8. Chips, Tags, Badges, and Segmented Control

```html
<!-- Clickable filter chips -->
<button class="guo-chip is-active" type="button" aria-pressed="true">All</button>
<button class="guo-chip" type="button" aria-pressed="false">Design</button>

<!-- Static tags and count badges -->
<span class="guo-tag">Featured</span>
<span class="guo-tag guo-tag--neutral">Draft</span>
<span class="guo-badge">12</span>
<span class="guo-badge guo-badge--neutral">99+</span>

<!-- Segmented control: JS toggles .is-active -->
<div class="guo-segment" role="tablist">
    <button class="guo-segment__item is-active" type="button" role="tab" aria-selected="true">Day</button>
    <button class="guo-segment__item" type="button" role="tab" aria-selected="false">Week</button>
    <button class="guo-segment__item" type="button" role="tab" aria-selected="false">Month</button>
</div>
```

## 9. Article Typography (`.guo-prose`)

```html
<div class="guo-prose">
    <h2>Subheading</h2>
    <p>Body paragraph with an <a href="#">inline link</a>, <strong>bold text</strong>, and <code class="guo-code-inline">inline code</code>.</p>
    <blockquote class="guo-quote">A pull quote.</blockquote>
    <ul><li>First item</li><li>Second item</li></ul>
    <table>
        <thead><tr><th>Name</th><th>Description</th></tr></thead>
        <tbody><tr><td>Token</td><td>Description text</td></tr></tbody>
    </table>
    <hr>
</div>
```

Automatically styled: `h1–h4`, `p`, `a`, `strong`, `ul/ol/li`, `blockquote`, `code`, `pre`, `img`, `hr`, `table/th/td`. Wrap articles in `.guo-card` for the glass surface.

### Code Block with Copy Bar

```html
<div class="guo-code-wrap">
    <div class="guo-code-wrap__bar">
        <span>index.html</span>
        <button class="guo-code-wrap__copy" type="button">
            <svg …copy…></svg><span>Copy</span>
        </button>
    </div>
    <pre class="guo-code"><code>&lt;link rel="stylesheet" href="css/guo-ui-3.css"&gt;</code></pre>
</div>
```

`.guo-code` also works standalone without the wrapper/copy bar. The dark code block stays consistent across both themes.

### Callouts

```html
<div class="guo-callout">
    <span class="guo-callout__icon" aria-hidden="true"><svg …info…></svg></span>
    <span><strong>Note:</strong> uses the accent color by default.</span>
</div>
<div class="guo-callout guo-callout--success">…</div>
<div class="guo-callout guo-callout--warning">…</div>
<div class="guo-callout guo-callout--danger">…</div>
```

## 10. Toast and Modal

```html
<!-- Toast: fixed bottom-center, toggle .is-visible -->
<div class="guo-toast" id="toast" role="status" aria-live="polite"></div>

<!-- Modal: native dialog -->
<dialog class="guo-modal" id="demoDialog" aria-labelledby="demoTitle">
    <div class="guo-modal__header">
        <h2 class="guo-modal__title" id="demoTitle">Modal title</h2>
        <button class="guo-modal__close" type="button" data-dialog-close aria-label="Close"><svg …x…></svg></button>
    </div>
    <div class="guo-modal__body">Body content — forms and notes welcome.</div>
    <div class="guo-modal__footer">
        <button class="guo-btn guo-btn--ghost" type="button" data-dialog-close>Cancel</button>
        <button class="guo-btn guo-btn--gradient" type="button">Confirm</button>
    </div>
</dialog>
```

Open with `dialog.showModal()`, close with `dialog.close()`, and close on backdrop click when `event.target === dialog`. Toast visibility transitions only `opacity` and `visibility`.

## 11. Progressive Top Blur (`.guo-topblur`)

```html
<!-- Place inside a scroll area or fixed wrapper; exactly 3 empty spans -->
<div class="guo-topblur is-visible" aria-hidden="true">
    <span></span><span></span><span></span>
</div>
```

- Absolutely positioned at the host's top edge, full width; height from `--guo-topblur-h` (default 64px).
- The three `<span>` layers are 100% / 70% / 42% tall with `blur(14px)` / `blur(8px)` / `blur(3px)` and bottom-fading transparent masks.
- Defaults to `opacity: 0`; add `.is-visible` to fade in, or `.guo-topblur--always` to stay visible.
- Recommended setup: a fixed wrapper `position: fixed; inset: 0 0 auto 0; height: 64px; z-index: 30; pointer-events: none;` around `.guo-topblur`; toggle `.is-visible` when `scrollY > 6`; place the floating navbar at a higher z-index.
- Note: `.guo-topblur` adds no background overlay. Avoid `background`, `transform`, or `opacity` on the host and ancestors, which would break `backdrop-filter` sampling.

## 12. Utilities and State Classes

| Class | Purpose |
| --- | --- |
| `.guo-container` | Centered container, max width 1120px |
| `.guo-title-xl` / `.guo-title` / `.guo-subtitle` | Type scale |
| `.guo-eyebrow` | Accent pill eyebrow label |
| `.guo-muted` | Secondary text color |
| `.guo-mono` | Monospace / tabular readouts |
| `.guo-link` | Accent inline link |
| `.guo-divider` | 1px divider |
| `.guo-sr-only` | Screen-reader-only text |
| `.is-active` | Active state (chip / nav-link / segment) |
| `.guo-no-motion` | Disable all transitions and animations in a subtree |
| `body.guo-body.animation-disabled *` | Optional global motion kill switch |

## 13. Minimal Interaction Script (optional)

For basic pages, reuse this vanilla JS (theme toggle, menu, dialog, toast):

```js
// Theme toggle
document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-theme-toggle]');
    if (!btn) return;
    var root = document.documentElement;
    var next = root.getAttribute('data-guo-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-guo-theme', next);
    try { localStorage.setItem('guo-theme', next); } catch (err) {}
});

// Dropdown menus
document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-menu-trigger]');
    if (trigger) {
        var menu = document.getElementById(trigger.getAttribute('aria-controls'));
        var open = menu.hidden;
        menu.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
        return;
    }
    if (!e.target.closest('.guo-menu')) {
        document.querySelectorAll('.guo-menu').forEach(function (m) { m.hidden = true; });
    }
});

// Dialogs
document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-dialog-open]');
    if (opener) {
        var dlg = document.getElementById(opener.getAttribute('data-dialog-open'));
        if (dlg && dlg.showModal) dlg.showModal();
    }
    var closer = e.target.closest('[data-dialog-close]');
    if (closer) {
        var parent = closer.closest('dialog');
        if (parent) parent.close();
    }
});

// Toast
var toastTimer;
window.guoToast = function (text, el) {
    el = el || document.querySelector('.guo-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2400);
};
```
