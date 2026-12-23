---
name: guo-ui-3-zh
description: 使用 GuoUI 3.0 柔和毛玻璃视觉标准设计、生成或改造个人博客、个人主页与内容站点界面。当用户提到 GuoUI、GuoUI 3.0、柔和毛玻璃、玻璃拟态、个人博客美化、统一 UI 标准，或希望为静态博客 / 个人网站套用一套玻璃质感视觉规范时使用本技能。
---

# GuoUI 3.0 柔和毛玻璃视觉标准（中文技能）

GuoUI 3.0 是一套轻量、克制、面向个人博客与内容站点的开源 UI 标准：用半透明毛玻璃表面托住内容，用单一强调色表达层级与交互，让阅读保持安静。

## 视觉核心

- **玻璃表面**：浅色 `rgba(255, 255, 255, 0.46)` / 深色 `rgba(30, 30, 36, 0.46)`，叠加 155° 高光渐变、细白描边、`blur(28px) saturate(160%)` 与柔和投影。
- **单一强调色**：默认 `#187aff`（`--guo-accent`）。激活态用强调色 12%–15% 浅底 + 18%–22% 内描边；悬停用 10%–14% 浅底；强调色可通过覆盖 CSS 变量整体替换。
- **圆角梯度**：主卡片 24px，紧凑面板 18px，提示与菜单 15px，控件 10–12px，胶囊 999px。
- **克制动效**：只过渡颜色、背景、边框、阴影与透明度（160–300ms）。禁止悬停上浮、缩放、旋转等装饰动画。自动尊重 `prefers-reduced-motion`。
- **扁平图标与按钮**：图标磁贴、头像、Logo 与按钮不使用彩色投影 / 外阴影，仅靠填色、渐变和描边区分层级；投影只保留在卡片、面板、菜单等容器上。
- **零依赖**：纯 CSS + 可选原生 JS；不引入外部字体、图标库或框架；图标使用内联 SVG。

## 何时使用

- 制作或美化个人博客、个人主页、文章页、归档页、作品集、内容型落地页；
- 用户点名 GuoUI / GuoUI 3.0 / 柔和毛玻璃 / 玻璃拟态风格；
- 需要为已有静态站点统一主题令牌、主题切换与组件样式。

不适用：重装饰的营销页、需要复杂数据表格的后台系统（如必须使用，保留 GuoUI 的令牌与玻璃表面，但另行说明）。

## 工作流程

1. **确认需求**：页面类型、界面语言、技术栈（纯静态 / Hexo / Hugo / Astro / VitePress 等）以及是否需要深浅主题切换。
2. **引入样式库**：把 `assets/guo-ui-3.css` 复制到用户项目的样式目录（如 `css/guo-ui-3.css`）并用 `<link rel="stylesheet">` 引入。不要猜 CDN 地址，不要重写或精简令牌。
3. **搭建骨架**：以 `assets/starter.html` 为起点，`<body class="guo-body">`；需要悬浮导航时使用 `.guo-topblur` + `.guo-navbar`。手动主题通过 `<html data-guo-theme="light|dark">` 控制，首屏前用内联脚本读取 `localStorage` 避免闪烁（参考 starter）。
4. **组合页面**：优先使用 `references/components.md` 中已有组件类名；自定义布局样式只引用 `--guo-*` 令牌，不写死颜色 / 圆角 / 阴影。
5. **组织内容**：按博客场景组织（导航、Hero / 搜索、文章卡片、侧栏卡片、订阅区、页脚）。使用用户的语言与真实文案，不编造个人隐私信息。
6. **自检并交付**：按下方清单验证后输出完整可运行文件，并告诉用户如何打开、如何修改强调色与主题。

## 核心令牌速查

完整说明见 `references/design-tokens.md`。

| 令牌 | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--guo-accent` | `#187aff` | 继承 | 强调色、链接、主按钮 |
| `--guo-text` | `#1a1a1a` | `#e8e8ec` | 正文与标题 |
| `--guo-text-secondary` | `#666666` | `white / 62%` | 次要信息 |
| `--guo-glass-bg` | `white / 46%` | `30,30,36 / 46%` | 玻璃底色 |
| `--guo-glass-border` | `white / 62%` | `white / 14%` | 玻璃描边 |
| `--guo-glass-shadow` | `0 12px 30px rgba(15,23,42,.13)` | `0 12px 30px rgba(0,0,0,.38)` | 卡片投影 |
| `--guo-radius-2xl` | `24px` | 继承 | 主卡片圆角 |
| `--guo-blur` | `28px` | 继承 | 玻璃模糊 |

## 组件速查

详细 HTML 结构见 `references/components.md`。

- 表面：`.guo-glass`、`.guo-card`、`.guo-card--compact`、`.guo-card--interactive`、`.guo-card--glow-tl` / `--glow-bl`
- 图标与头像：`.guo-icon-pill`、`.guo-icon-tile`、`.guo-avatar`
- 按钮：`.guo-btn` + `--primary` / `--gradient` / `--glass` / `--outline` / `--ghost` / `--danger` / `--icon` / `--sm` / `--lg` / `--pill`
- 表单：`.guo-field`、`.guo-input`、`.guo-textarea`、`.guo-select`、`.guo-search`、`.guo-checkbox`、`.guo-radio`、`.guo-switch`
- 导航与菜单：`.guo-navbar`、`.guo-nav-link`、`.guo-menu`、`.guo-menu__item`
- 标签：`.guo-chip`、`.guo-tag`、`.guo-badge`、`.guo-segment`
- 内容：`.guo-prose`、`.guo-quote`、`.guo-code`、`.guo-code-wrap`、`.guo-callout`
- 反馈：`.guo-toast`、`dialog.guo-modal`（原生 dialog）
- 效果：`.guo-topblur`（3 层 `<span>` 渐进模糊）、`body.guo-body` 环境背景

## 设计红线

**应该做**

- 让页面有色彩层次：`body.guo-body` 自带柔和渐变环境背景，玻璃才有内容可透；自定义背景时保留柔和、低饱和的渐变或壁纸。
- 激活 / 悬停状态统一用强调色浅底 + 细描边表达，不做位置与尺寸变化。
- 正文使用 `--guo-text`，次要说明使用 `--guo-text-secondary`，确保浅色与深色都清晰可读。
- 所有交互元素保留 `:focus-visible` 可见焦点；弹窗优先用原生 `<dialog class="guo-modal">`。
- 移动端（≥320px）可用：导航可折叠为 `.guo-menu` 下拉，网格在窄屏过渡为单列，不出现横向滚动。

**禁止事项**

- 不要在同一页面混用多个强调色，或用高饱和渐变铺满整个背景。
- 不要给按钮、卡片添加 hover 上浮、缩放、旋转等装饰动画。
- 不要给图标磁贴、头像、Logo 与按钮添加彩色投影或外阴影；阴影仅用于卡片、面板、菜单等容器。
- 不要写死纯白 / 纯黑背景或固定文字颜色，必须使用令牌以适配深色模式。
- 不要引入外部字体、图标字体、UI 框架或 CDN 依赖；图标用内联 SVG（`stroke="currentColor"`）。
- 不要混入宿主项目或其他系统的私有类名 / 选择器；本库只使用 `.guo-*` 前缀，是独立标准。

## 自检清单

- [ ] 直接双击或静态服务器打开均正常，无控制台错误、无外部网络依赖
- [ ] 浅色与深色主题切换正常，文字对比度可读
- [ ] 375px / 768px / 1280px 宽度下无横向溢出，导航与菜单可用
- [ ] 键盘 Tab 可访问全部交互元素，焦点清晰可见
- [ ] 自定义 CSS 只使用 `--guo-*` 令牌，没有散落的魔法色值
- [ ] 全文没有 hover 上浮 / 缩放类装饰动画
- [ ] 图标磁贴、头像、Logo 与按钮没有外阴影 / 彩色投影
- [ ] 交付时说明文件结构与本地预览方式

## 参考文件

- `references/design-tokens.md`：完整令牌表、派生色用法、排版、阴影、动效与无障碍规范
- `references/components.md`：各组件的 HTML 结构、类名变体与使用要点
- `assets/guo-ui-3.css`：可直接复制到项目的完整样式库
- `assets/starter.html`：可直接打开的起步模板（含主题切换与悬浮导航）
