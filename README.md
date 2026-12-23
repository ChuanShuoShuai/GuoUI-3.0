# GuoUI 3.0 · 柔和毛玻璃视觉标准

中文 | [English](README.en.md)

**GuoUI 3.0** 是一套面向个人博客、个人主页与内容站点的开源 UI 视觉标准：半透明毛玻璃表面、单一强调色、圆润的圆角梯度与克制的动效。纯 CSS、零依赖，支持浅色 / 深色主题与移动端，适合直接嵌入任意静态博客或手写 HTML 页面。

> 本仓库**只开源 UI 标准本身**（样式库、设计规范、中英文 AI Agent Skills 与 Demo），不包含任何闭源桌面系统的业务逻辑、脚本、配置或数据。

<p align="center">
  <img src="assets/preview-light.png" alt="GuoUI 3.0 浅色模式首页示例" width="49%">
  <img src="assets/preview-dark.png" alt="GuoUI 3.0 深色模式首页示例" width="49%">
</p>

## 特性

- **柔和毛玻璃**：`blur(28px) saturate(160%)` + 155° 高光渐变 + 细描边 + 轻量投影，浅色通透、深色克制
- **单一强调色**：默认 `#187aff`，所有激活 / 悬停 / 描边层级由 `color-mix()` 从强调色派生，改两个变量即可换肤
- **主题自适应**：跟随系统外观，也可通过 `<html data-guo-theme="light|dark">` 手动切换，内置首屏防闪烁方案
- **完整博客组件**：导航栏、玻璃搜索栏、按钮、表单、开关、筛选胶囊、下拉菜单、卡片、图标磁贴、文章排版、代码块、提示条、Toast、原生 `<dialog>` 模态框
- **标志性效果**：顶部三层渐进高斯模糊（`.guo-topblur`）与并入背景层的卡片环境柔光
- **克制动效**：只过渡颜色 / 背景 / 边框 / 阴影 / 透明度，禁止悬停上浮与缩放；自动尊重 `prefers-reduced-motion`
- **零依赖**：无框架、无外部字体、无图标库、无 CDN 请求，离线可用
- **中英文 AI Agent Skills**：内置两套可直接安装到 TRAE / Claude Code / Cursor 等工具的技能包，让 AI 按 GuoUI 3.0 规范生成页面

## 目录结构

```text
.
├── css/
│   └── guo-ui-3.css            # 独立 UI 样式库（唯一核心文件）
├── demo/
│   ├── index.html              # 个人博客首页示例
│   ├── post.html               # 文章详情页示例
│   ├── components.html         # 组件一览
│   ├── demo.css                # Demo 页面布局样式
│   └── demo.js                 # Demo 交互脚本（主题 / 搜索筛选 / Toast / 弹窗等）
├── skills/
│   ├── guo-ui-3-zh/            # 中文 AI Agent Skill（自包含）
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── design-tokens.md
│   │   │   └── components.md
│   │   └── assets/
│   │       ├── guo-ui-3.css
│   │       └── starter.html
│   └── guo-ui-3-en/            # 英文 AI Agent Skill（自包含）
│       ├── SKILL.md
│       ├── references/
│       └── assets/
├── assets/                     # README 预览图
├── index.html                  # 根入口，自动跳转到 demo/
├── LICENSE                     # MIT
└── README.md / README.en.md
```

## 快速开始

### 1. 引入样式库

把 `css/guo-ui-3.css` 复制到你的站点，例如 `css/guo-ui-3.css`：

```html
<link rel="stylesheet" href="css/guo-ui-3.css">
```

### 2. 设置页面骨架

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>我的博客</title>
    <!-- 首屏前确定主题，避免闪烁；不写这行也会自动跟随系统 -->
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
                你好，GuoUI 3.0
            </h2>
            <p class="guo-muted">柔和的毛玻璃，从一张卡片开始。</p>
            <button class="guo-btn guo-btn--gradient" type="button">开始阅读</button>
        </section>
    </main>
</body>
</html>
```

`body.guo-body` 自带柔和渐变环境背景，毛玻璃才有内容可透。完整起步模板见 [`skills/guo-ui-3-zh/assets/starter.html`](skills/guo-ui-3-zh/assets/starter.html)（英文版为 [`skills/guo-ui-3-en/assets/starter.html`](skills/guo-ui-3-en/assets/starter.html)）。

### 3. 组合组件

全部组件类名、HTML 结构与变体见：

- 中文：[`skills/guo-ui-3-zh/references/components.md`](skills/guo-ui-3-zh/references/components.md)
- English：[`skills/guo-ui-3-en/references/components.md`](skills/guo-ui-3-en/references/components.md)

## 主题与换肤

默认强调色为 `#187aff`。覆盖下面两个变量即可整体换色（建议悬停色比强调色略深）：

```css
:root {
    --guo-accent: #10b981;
    --guo-accent-hover: #0b8f66;
}
```

常用令牌：

| 令牌 | 浅色 | 深色 | 说明 |
| --- | --- | --- | --- |
| `--guo-accent` | `#187aff` | 继承 | 强调色、链接与主按钮 |
| `--guo-glass-bg` | `rgba(255,255,255,.46)` | `rgba(30,30,36,.46)` | 玻璃表面底色 |
| `--guo-glass-border` | `rgba(255,255,255,.62)` | `rgba(255,255,255,.14)` | 玻璃细描边 |
| `--guo-glass-shadow` | `0 12px 30px rgba(15,23,42,.13)` | `0 12px 30px rgba(0,0,0,.38)` | 卡片投影 |
| `--guo-radius-2xl` | `24px` | 继承 | 主卡片圆角 |
| `--guo-blur` | `28px` | 继承 | 玻璃模糊半径 |

完整令牌表、派生色用法与排版规范见 [`design-tokens.md`](skills/guo-ui-3-zh/references/design-tokens.md)。

## AI Agent Skills

仓库提供中英文两套**自包含**的 AI Agent Skill，每套都带有完整的 `SKILL.md`、规范参考文档、可复制到项目的 `guo-ui-3.css` 与起步模板 `starter.html`：

- 中文技能：[`skills/guo-ui-3-zh/SKILL.md`](skills/guo-ui-3-zh/SKILL.md)（`name: guo-ui-3-zh`）
- English skill：[`skills/guo-ui-3-en/SKILL.md`](skills/guo-ui-3-en/SKILL.md)（`name: guo-ui-3-en`）

### 安装

把对应的整个技能文件夹复制到你的 AI 工具的 skills 目录，例如：

```text
# TRAE / Claude Code 常见技能目录（按你使用的工具选择）
~/.claude/skills/guo-ui-3-zh/
~/.trae/skills/guo-ui-3-zh/
```

或直接将该文件夹作为项目级 skill 放到项目目录中（具体目录以所用工具的文档为准）。

### 使用

安装后在对话中提到 GuoUI 3.0，或直接描述需求即可触发，例如：

- 中文：「用 GuoUI 3.0 给我的个人博客做一个首页和文章页」
- English: "Redesign my personal blog with GuoUI 3.0 glassmorphism style"

技能会引导 AI 复制样式库、套用设计令牌与组件结构，并按自检清单检查主题、响应式与无障碍表现。

## Demo

打开 [`demo/index.html`](demo/index.html) 即可本地预览（无需服务器，直接双击也能运行）：

| 页面 | 内容 |
| --- | --- |
| [`demo/index.html`](demo/index.html) | 个人博客首页：悬浮渐进模糊导航、玻璃搜索栏、文章卡片、标签筛选与实时搜索、个人资料 / 时钟 / 阅读列表侧栏、订阅区块、Toast 与关于弹窗 |
| [`demo/post.html`](demo/post.html) | 文章详情页：封面、`.guo-prose` 排版、带复制按钮的代码块、表格、提示条、作者卡片与上一篇 / 下一篇 |
| [`demo/components.html`](demo/components.html) | 组件一览：令牌色板与圆角、按钮、表单、导航 / 菜单 / 胶囊 / 分段、图标与卡片、排版与提示条、Toast / 模态框、渐进模糊与环境柔光 |

<p align="center">
  <img src="assets/preview-components.png" alt="GuoUI 3.0 组件一览页面" width="100%">
</p>

<p align="center">
  <img src="assets/preview-components-full.png" alt="GuoUI 3.0 组件一览完整长图" width="100%">
</p>

**GitHub Pages**：仓库根目录的 `index.html` 会自动跳转到 `demo/`，在仓库 Settings → Pages 中选择 `main` 分支根目录即可获得在线演示。Demo 也支持浅色 / 深色切换与移动端布局。

## 浏览器支持

依赖 `backdrop-filter`、`color-mix()`、CSS 自定义属性与 `mask-image`：

- Chrome / Edge 111+
- Safari 16.2+
- Firefox 113+

不支持 `backdrop-filter` 的浏览器会自动降级为更不透明的纯色表面。

## 设计原则

1. **内容是主角**：玻璃只负责托住内容，不喧宾夺主。
2. **一个强调色**：所有交互层级由强调色派生的浅底与细描边表达。
3. **圆润但不夸张**：24px 主卡片、18px 紧凑面板、10–12px 控件、999px 胶囊。
4. **克制的动效**：只过渡颜色、背景、边框、阴影与透明度，不做上浮 / 缩放 / 旋转。
5. **令牌驱动**：深浅主题只是替换 CSS 变量，不重写组件。

## 贡献

欢迎通过 Issue 或 Pull Request 反馈问题、补充组件或改进文档。提交前请确保：

- 不引入外部依赖与构建步骤（保持纯 CSS / 原生 JS）
- 新样式只使用 `--guo-*` 令牌并同时适配浅色、深色主题
- 不添加装饰性位移 / 缩放动画
- 如修改了 `css/guo-ui-3.css`，同步更新两套 Skill 内的 `assets/guo-ui-3.css`

## 许可证

[MIT](LICENSE) © GuoUI Authors
