# GuoUI 3.0 组件结构参考

本文件列出 `guo-ui-3.css` 提供的全部组件类名、标准 HTML 结构与使用要点。生成页面时直接复用以下结构，不要自创与库冲突的类名。

## 0. 页面骨架与主题

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>站点标题</title>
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
    <!-- 页面内容 -->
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

- `body.guo-body` 提供字体、抗锯齿、环境渐变背景、细滚动条与基础颜色。
- 主题图标：浅色显示月亮、深色显示太阳，可用 `[data-guo-theme="dark"]` 选择器切换两个 SVG 的显隐。
- 布局容器：`<div class="guo-container">…</div>`（最大宽度 1120px，居中，左右 20px 留白）。

## 1. 玻璃表面与卡片

```html
<!-- 通用玻璃工具类（自定义尺寸时使用） -->
<div class="guo-glass">…</div>

<!-- 标准卡片：24px 圆角 -->
<section class="guo-card">
    <div class="guo-card__header">
        <h2 class="guo-card__title">
            <span class="guo-icon-pill" aria-hidden="true"><!-- inline svg --></span>
            卡片标题
        </h2>
        <span class="guo-badge">3</span>
    </div>
    <div class="guo-card__meta">更新于 2 小时前</div>
    <p>正文内容。</p>
</section>

<!-- 紧凑面板：18px 圆角，适合嵌套或侧栏 -->
<section class="guo-card guo-card--compact">…</section>

<!-- 可交互卡片：悬停仅描边高亮 -->
<a class="guo-card guo-card--interactive" href="/post/1">…</a>

<!-- 无内边距卡片（用于铺满图片 / 列表） -->
<section class="guo-card guo-card--flush">…</section>

<!-- 环境柔光（并入背景层，不溢出） -->
<div class="guo-card guo-card--glow-tl">…</div>
<div class="guo-card guo-card--glow-bl">…</div>
```

要点：卡片内边距 24px；`--interactive:hover` 只把边框过渡为强调色 40%，不改位置与大小。

## 2. 图标、磁贴与头像

```html
<!-- 标题图标胶囊：26×26，强调色 14% 底 -->
<span class="guo-icon-pill" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
</span>

<!-- 渐变磁贴：48×48，白色图标；--sm 为 36×36 -->
<span class="guo-icon-tile" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2"/></svg>
</span>
<span class="guo-icon-tile guo-icon-tile--sm">…</span>

<!-- 头像：56px 圆角方块；--sm 28px，--lg 76px；可放 img 或首字母 -->
<span class="guo-avatar">郭</span>
<span class="guo-avatar guo-avatar--sm">郭</span>
<span class="guo-avatar guo-avatar--lg"><img src="avatar.jpg" alt="头像"></span>
```

内联 SVG 推荐属性：`viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`。`.guo-icon-pill` 内 SVG 自动 14px，`.guo-icon-tile` 内自动 52%。图标磁贴、头像与 Logo 均不使用外阴影 / 投影，保持扁平渐变。

## 3. 按钮

```html
<button class="guo-btn guo-btn--primary" type="button">主要操作</button>
<button class="guo-btn guo-btn--gradient" type="button">渐变强调</button>
<button class="guo-btn guo-btn--glass" type="button">玻璃按钮</button>
<button class="guo-btn guo-btn--outline" type="button">描边按钮</button>
<button class="guo-btn guo-btn--ghost" type="button">幽灵按钮</button>
<button class="guo-btn guo-btn--danger" type="button">危险操作</button>

<!-- 尺寸与形态 -->
<button class="guo-btn guo-btn--primary guo-btn--sm">小号 32px</button>
<button class="guo-btn guo-btn--primary guo-btn--lg">大号 44px</button>
<button class="guo-btn guo-btn--gradient guo-btn--pill">胶囊按钮</button>
<button class="guo-btn guo-btn--ghost guo-btn--icon" aria-label="搜索"><svg …></svg></button>
<button class="guo-btn guo-btn--primary" disabled>禁用</button>

<!-- 也可以是链接 -->
<a class="guo-btn guo-btn--gradient guo-btn--pill" href="/subscribe">订阅</a>
```

默认高 38px、圆角 10px、字重 600；所有变体保留 `:focus-visible` 强调色轮廓。悬停只改变背景 / 边框 / 滤镜亮度，不位移。按钮统一不使用投影或彩色发光，仅通过底色、描边与亮度区分层级。

## 4. 表单控件

```html
<div class="guo-field">
    <label class="guo-label" for="email">邮箱</label>
    <input class="guo-input" id="email" type="email" placeholder="you@example.com">
    <span class="guo-hint">仅用于接收文章更新。</span>
</div>

<select class="guo-select"><option>个人博客</option><option>技术笔记</option></select>
<textarea class="guo-textarea" placeholder="写点什么…"></textarea>

<!-- 复选框 / 单选框：直接给 input 加类名 -->
<label><input class="guo-checkbox" type="checkbox" checked> 接收更新</label>
<label><input class="guo-radio" type="radio" name="plan" checked> 公开</label>
<label><input class="guo-radio" type="radio" name="plan"> 私密</label>

<!-- 开关：label 包裹 input + slider -->
<label class="guo-switch">
    <input type="checkbox" checked aria-label="跟随系统深浅色">
    <span class="guo-switch__slider"></span>
</label>
```

输入框高 38px、圆角 11px、背景为文字色 5%；聚焦时边框强调色 60% + `0 0 0 3px` 强调色 14% 光圈。文字色 45% 用于 placeholder。

## 5. 毛玻璃搜索栏

```html
<form class="guo-search" role="search">
    <span class="guo-search__icon" aria-hidden="true"><svg …search…></svg></span>
    <input class="guo-search__input" type="text" placeholder="搜索文章、标签或关键词…" aria-label="搜索">
    <button class="guo-search__btn" type="submit" aria-label="搜索"><svg …arrow…></svg></button>
</form>
```

高约 54px、圆角 20px；`:focus-within` 时出现强调色描边与 4px 光圈。搜索图标与提交按钮也可换成 `<i>` 字体图标（如项目已有图标字体）。

## 6. 导航栏

```html
<nav class="guo-navbar" aria-label="主导航">
    <a class="guo-navbar__brand" href="/">
        <span class="guo-logo-mark">G</span>
        <span>站点名称</span>
    </a>
    <div class="guo-navbar__links">
        <a class="guo-nav-link is-active" href="/" aria-current="page">首页</a>
        <a class="guo-nav-link" href="/posts">文章</a>
        <a class="guo-nav-link" href="/about">关于</a>
    </div>
    <div class="guo-navbar__actions">
        <button class="guo-btn guo-btn--icon guo-btn--ghost guo-btn--sm" data-theme-toggle aria-label="切换主题"><svg …></svg></button>
        <a class="guo-btn guo-btn--gradient guo-btn--sm guo-btn--pill" href="/subscribe">订阅</a>
    </div>
</nav>
```

要点：导航栏自带玻璃底与 20px 圆角；`.guo-nav-link` 激活态用 `.is-active` 或 `aria-current="page"`，也可以用于 `<button>`。移动端可隐藏 `.guo-navbar__links`，改用 `.guo-menu` 下拉承载导航项。

## 7. 下拉菜单

```html
<div style="position: relative;">
    <button class="guo-btn guo-btn--glass guo-btn--sm" type="button"
            data-menu-trigger aria-controls="myMenu" aria-expanded="false">打开菜单</button>
    <div class="guo-menu" id="myMenu" hidden style="position:absolute; top:calc(100% + 8px); left:0; z-index:20;">
        <a class="guo-menu__item" href="/profile"><svg …></svg>个人主页</a>
        <a class="guo-menu__item" href="/posts"><svg …></svg>我的文章</a>
        <div class="guo-menu__divider"></div>
        <button class="guo-menu__item guo-menu__item--danger" type="button"><svg …></svg>退出登录</button>
    </div>
</div>
```

配合少量原生 JS 切换 `hidden` 与 `aria-expanded`，并在点击外部 / 按 Esc 时关闭即可（参考 `assets/starter.html`）。菜单为 15px 圆角、6px 内边距、模糊 28px。

## 8. 标签、徽章与分段控件

```html
<!-- 可点击筛选胶囊 -->
<button class="guo-chip is-active" type="button" aria-pressed="true">全部</button>
<button class="guo-chip" type="button" aria-pressed="false">设计</button>

<!-- 静态标签与计数徽章 -->
<span class="guo-tag">精选</span>
<span class="guo-tag guo-tag--neutral">草稿</span>
<span class="guo-badge">12</span>
<span class="guo-badge guo-badge--neutral">99+</span>

<!-- 分段控件：给容器加 data-segment，JS 切换 .is-active -->
<div class="guo-segment" role="tablist">
    <button class="guo-segment__item is-active" type="button" role="tab" aria-selected="true">日</button>
    <button class="guo-segment__item" type="button" role="tab" aria-selected="false">周</button>
    <button class="guo-segment__item" type="button" role="tab" aria-selected="false">月</button>
</div>
```

## 9. 文章排版（`.guo-prose`）

```html
<div class="guo-prose">
    <h2>小标题</h2>
    <p>正文段落，包含 <a href="#">链接</a>、<strong>加粗</strong> 与 <code class="guo-code-inline">行内代码</code>。</p>
    <blockquote class="guo-quote">一句引用文字。</blockquote>
    <ul><li>列表项一</li><li>列表项二</li></ul>
    <table>
        <thead><tr><th>名称</th><th>说明</th></tr></thead>
        <tbody><tr><td>令牌</td><td>说明文字</td></tr></tbody>
    </table>
    <hr>
</div>
```

自动样式化：`h1–h4`、`p`、`a`、`strong`、`ul/ol/li`、`blockquote`、`code`、`pre`、`img`、`hr`、`table/th/td`。文章外层建议使用 `.guo-card` 提供玻璃底。

### 代码块与复制栏

```html
<div class="guo-code-wrap">
    <div class="guo-code-wrap__bar">
        <span>index.html</span>
        <button class="guo-code-wrap__copy" type="button">
            <svg …copy…></svg><span>复制</span>
        </button>
    </div>
    <pre class="guo-code"><code>&lt;link rel="stylesheet" href="css/guo-ui-3.css"&gt;</code></pre>
</div>
```

`.guo-code` 单独使用也可（不带复制栏时不需 wrap）。深色代码块在两套主题下保持一致。

### 提示条

```html
<div class="guo-callout">
    <span class="guo-callout__icon" aria-hidden="true"><svg …info…></svg></span>
    <span><strong>提示：</strong>默认使用强调色。</span>
</div>
<div class="guo-callout guo-callout--success">…</div>
<div class="guo-callout guo-callout--warning">…</div>
<div class="guo-callout guo-callout--danger">…</div>
```

## 10. Toast 与模态框

```html
<!-- Toast：固定在页面底部居中，JS 切换 .is-visible -->
<div class="guo-toast" id="toast" role="status" aria-live="polite"></div>

<!-- 模态框：原生 dialog -->
<dialog class="guo-modal" id="demoDialog" aria-labelledby="demoTitle">
    <div class="guo-modal__header">
        <h2 class="guo-modal__title" id="demoTitle">模态框标题</h2>
        <button class="guo-modal__close" type="button" data-dialog-close aria-label="关闭"><svg …x…></svg></button>
    </div>
    <div class="guo-modal__body">正文内容，可放表单与说明。</div>
    <div class="guo-modal__footer">
        <button class="guo-btn guo-btn--ghost" type="button" data-dialog-close>取消</button>
        <button class="guo-btn guo-btn--gradient" type="button">确认</button>
    </div>
</dialog>
```

打开：`dialog.showModal()`；关闭：`dialog.close()`；点击遮罩关闭：判断 `event.target === dialog`。Toast 显隐仅使用 `opacity` 与 `visibility` 过渡。

## 11. 顶部渐进模糊（`.guo-topblur`）

```html
<!-- 放在需要模糊的滚动区域或 fixed 容器内，必须为 3 个空 span -->
<div class="guo-topblur is-visible" aria-hidden="true">
    <span></span><span></span><span></span>
</div>
```

- 绝对定位在宿主元素顶部，宽度铺满；高度由 `--guo-topblur-h` 控制（默认 64px）。
- 三层 `<span>` 高度为 100% / 70% / 42%，自带 `blur(14px)` / `blur(8px)` / `blur(3px)` 与渐变透明蒙版。
- 默认 `opacity: 0`；添加 `.is-visible` 淡入，或加 `.guo-topblur--always` 常显。
- 推荐用法：固定定位容器 `position: fixed; inset: 0 0 auto 0; height: 64px; z-index: 30; pointer-events: none;` 包住 `.guo-topblur`，页面 `scrollY > 6` 时给它加 `.is-visible`；悬浮导航栏放在更高 z-index。
- 注意：`.guo-topblur` 自身不产生背景遮罩，宿主与祖先不要加 `background` / `transform` / `opacity`，否则会破坏 `backdrop-filter` 采样。

## 12. 工具类与状态类

| 类名 | 作用 |
| --- | --- |
| `.guo-container` | 最大宽度 1120px 的居中容器 |
| `.guo-title-xl` / `.guo-title` / `.guo-subtitle` | 标题层级 |
| `.guo-eyebrow` | 强调色胶囊眉题 |
| `.guo-muted` | 次要文字色 |
| `.guo-mono` | 等宽数字 / 代码字体 |
| `.guo-link` | 强调色文本链接 |
| `.guo-divider` | 1px 分隔线 |
| `.guo-sr-only` | 仅屏幕阅读器可见 |
| `.is-active` | 激活态（chip / nav-link / segment） |
| `.guo-no-motion` | 给容器关闭所有过渡与动画 |
| `body.guo-body.animation-disabled *` | 全局禁用动效（可选约定） |

## 13. 最小交互脚本（可选）

如果只需要最基础的交互，可直接使用以下原生 JS（主题切换、菜单开合、dialog、toast）：

```js
// 主题切换
document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-theme-toggle]');
    if (!btn) return;
    var root = document.documentElement;
    var next = root.getAttribute('data-guo-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-guo-theme', next);
    try { localStorage.setItem('guo-theme', next); } catch (err) {}
});

// 菜单开合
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

// 弹窗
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
