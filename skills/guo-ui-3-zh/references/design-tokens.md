# GuoUI 3.0 设计令牌规范

本文档是 `guo-ui-3.css` 的令牌参考。生成页面时优先直接使用现成类名；必须手写样式时，只引用这里的 `--guo-*` 变量，不写死颜色、圆角与阴影。

## 1. 颜色令牌

### 1.1 核心令牌（浅色 / 深色）

| 令牌 | 浅色默认值 | 深色默认值 | 说明 |
| --- | --- | --- | --- |
| `--guo-accent` | `#187aff` | 继承 | 唯一强调色：链接、激活态、主操作、图标强调 |
| `--guo-accent-hover` | `#0066dd` | 继承 | 强调色悬停 / 按下 |
| `--guo-accent-contrast` | `#ffffff` | 继承 | 强调色底上的文字色 |
| `--guo-text` | `#1a1a1a` | `#e8e8ec` | 标题与正文 |
| `--guo-text-secondary` | `#666666` | `rgba(255,255,255,.62)` | 辅助说明、元信息、占位说明 |
| `--guo-glass-bg` | `rgba(255,255,255,.46)` | `rgba(30,30,36,.46)` | 玻璃表面底色 |
| `--guo-glass-gradient` | 155° 白色高光渐变 | 155° 低透明白色渐变 | 叠在玻璃底色上的高光层 |
| `--guo-glass-border` | `rgba(255,255,255,.62)` | `rgba(255,255,255,.14)` | 玻璃细描边 |
| `--guo-glass-highlight` | `rgba(255,255,255,.62)` | `rgba(255,255,255,.10)` | 顶部 1px 内高光 |
| `--guo-glass-shadow` | `0 12px 30px rgba(15,23,42,.13)` | `0 12px 30px rgba(0,0,0,.38)` | 主卡片投影 |
| `--guo-menu-bg` | `rgba(255,255,255,.78)` | `rgba(30,30,36,.86)` | 下拉 / 上下文菜单 |
| `--guo-modal-bg` | `rgba(255,255,255,.86)` | `rgba(28,28,34,.88)` | 模态框底色 |
| `--guo-page-bg` | `#eef3fc` | `#0d1017` | 页面环境底色 |
| `--guo-page-image` | 4 层低饱和径向渐变 | 更低透明度径向渐变 | 页面环境背景 |

### 1.2 强调色派生用法

不要新增强调色。所有强调层级都通过 `color-mix()` 从 `--guo-accent` 派生：

| 语义 | 写法 | 典型场景 |
| --- | --- | --- |
| 激活底 | `color-mix(in srgb, var(--guo-accent) 13%, transparent)` | 导航激活、筛选胶囊、分段选中 |
| 激活描边 | `color-mix(in srgb, var(--guo-accent) 22%, transparent)` | 激活态内描边 `inset 0 0 0 1px` |
| 悬停底 | `color-mix(in srgb, var(--guo-accent) 10%, transparent)` | 导航 / 图标按钮悬停 |
| 图标胶囊底 | `color-mix(in srgb, var(--guo-accent) 14%, transparent)` | `.guo-icon-pill` |
| 聚焦光圈 | `color-mix(in srgb, var(--guo-accent) 14%, transparent)` | 输入框 `box-shadow: 0 0 0 3px` |
| 焦点轮廓 | `color-mix(in srgb, var(--guo-accent) 55%, transparent)` | `outline: 2px solid` + `outline-offset: 2px` |
| 标签文字 / 底色 | `color-mix(in srgb, var(--guo-accent) 12%, transparent)` | `.guo-tag` |
| 渐变磁贴 | 起：`color-mix(in srgb, var(--guo-accent) 78%, #fff)`，止：`color-mix(in srgb, var(--guo-accent) 88%, #10265c)` | `.guo-icon-tile`、`.guo-logo-mark`、`.guo-avatar` |

### 1.3 中性色派生用法

| 语义 | 写法 | 典型场景 |
| --- | --- | --- |
| 微弱填充 | `color-mix(in srgb, var(--guo-text) 4%, transparent)` | 引用底、列表项悬停 |
| 轻填充 | `color-mix(in srgb, var(--guo-text) 5%, transparent)` | 输入框、标签云、分段容器 |
| 边框 | `color-mix(in srgb, var(--guo-text) 8–10%, transparent)` | 分隔线、输入框描边 |
| 次要文字 | `color-mix(in srgb, var(--guo-text) 60%, transparent)` | 弱化说明文字 |
| 占位符 | `color-mix(in srgb, var(--guo-text) 45%, transparent)` | `placeholder` |

## 2. 圆角令牌

| 令牌 | 值 | 典型用途 |
| --- | --- | --- |
| `--guo-radius-xs` | `8px` | 菜单关闭按钮、标注 |
| `--guo-radius-sm` | `10px` | 默认按钮、图标按钮 |
| `--guo-radius-md` | `12px` | 导航链接、小号按钮、列表项 |
| `--guo-radius-lg` | `15px` | 图标磁贴、菜单容器 |
| `--guo-radius-xl` | `18px` | 紧凑面板、引用块 |
| `--guo-radius-2xl` | `24px` | 主卡片、横幅、页面容器块 |
| `--guo-radius-pill` | `999px` | 胶囊、标签、徽章、Toast、开关 |

## 3. 阴影与模糊

| 令牌 | 值 | 用途 |
| --- | --- | --- |
| `--guo-shadow-sm` | `0 2px 10px rgba(15,23,42,.05)` / 深色 `rgba(0,0,0,.22)` | 紧凑面板 |
| `--guo-shadow-float` | `0 6px 20px rgba(15,23,42,.10)` / 深色 `rgba(0,0,0,.35)` | 搜索栏、悬浮胶囊 |
| `--guo-shadow-md` | `0 8px 24px rgba(15,23,42,.14)` / 深色 `rgba(0,0,0,.42)` | 导航栏、菜单、悬停卡片 |
| `--guo-shadow-lg` | `0 12px 36px rgba(15,23,42,.20)` / 深色 `rgba(0,0,0,.50)` | 模态框 |
| `--guo-glass-shadow` | 主卡片投影（见 1.1） | `.guo-card` |
| `--guo-blur` | `28px` | 主玻璃表面模糊半径 |
| `--guo-saturate` | `160%` | 玻璃表面饱和度增强 |
| — | `blur(30px) saturate(160%)` | 搜索栏 |
| — | `blur(28px) saturate(160%)` | 导航栏、菜单、模态框 |
| — | `blur(24px) saturate(160%)` | Toast |
| — | `blur(18px) saturate(150%)` | 紧凑面板、玻璃按钮 |

**渐进模糊（`.guo-topblur`）**：高度由 `--guo-topblur-h` 控制（默认 64px），三个子 `<span>` 依次为 100% / 70% / 42% 高度，对应 `blur(14px)` / `blur(8px)` / `blur(3px)` 与自下渐隐的透明蒙版；不含背景遮罩。

**层级约定**：投影只用于卡片、面板、搜索栏、菜单、弹窗等容器；图标磁贴、头像、Logo、按钮与勾选控件不添加外阴影或彩色发光（输入框聚焦光圈属于无障碍状态，予以保留）。

## 4. 字体与排版

- 正文字体栈：`--guo-font-sans`（系统字体：SF Pro / Segoe UI / PingFang SC / Microsoft YaHei 等）
- 等宽字体栈：`--guo-font-mono`（SF Mono / Cascadia Code / JetBrains Mono / Consolas）
- 基础字号 `15px`，行高 `1.6`；正文区 `.guo-prose` 字号 `15.5px`，行高 `1.85`
- 大标题 `.guo-title-xl`：`clamp(2rem, 5vw, 3.25rem)` / `700` / `letter-spacing: -0.03em`
- 区块标题 `.guo-title`：`1.5rem` / `650` / `-0.02em`
- 副标题 `.guo-subtitle`：`1.02rem` / 常规字重 / 次要文字色
- 眉题 `.guo-eyebrow`：`12px` / `600` / 强调色 12% 胶囊底
- 卡片标题 `.guo-card__title`：`1.04rem` / `600` / `-0.01em`
- 数字读数（时钟、温度、统计）：`font-variant-numeric: tabular-nums`，大号使用 `600` 字重与 `-1px` 字距
- 标题统一使用负字距（`-0.01em` 至 `-0.03em`），正文保持默认字距

## 5. 间距与布局（推荐）

| 场景 | 推荐值 |
| --- | --- |
| 页面内容最大宽度 | `1120px`（`.guo-container`，左右留白 ≥20px，手机 ≥14px） |
| 卡片内边距 | 主卡片 `24px`；紧凑面板 `18px 20px` |
| 卡片间距 | `14–16px`（列表）；`24px`（主栅格） |
| 标题与正文间距 | `8–14px` |
| 表单字段间距 | `6px`（标签 / 控件 / 提示）；字段之间 `10px` |
| 侧栏宽度 | 桌面 `320px`，≤960px 切换为单列 |

## 6. 动效规范

- 令牌：`--guo-ease: cubic-bezier(0.4, 0, 0.2, 1)`，`--guo-dur-fast: 0.16s`，`--guo-dur: 0.2s`，`--guo-dur-slow: 0.3s`
- **允许**：`color`、`background-color`、`border-color`、`box-shadow`、`filter`（仅亮度微调）、`opacity` 的过渡
- **禁止**：悬停 / 聚焦时的 `transform`、`translate`、`scale`、旋转；自动播放的装饰动画
- **例外**：`switch` 滑块位移、对话框淡入、Toast 显隐属于功能性反馈，可保留
- `prefers-reduced-motion: reduce` 时由样式库自动关闭过渡与动画；也可给容器添加 `.guo-no-motion`
- 全局关闭动画时可用 `body.guo-body.animation-disabled * { animation-duration: 0s !important; transition-duration: 0s !important; }`

## 7. 主题约定

1. 默认 `:root` 为浅色令牌。
2. 手动深色：`:root[data-guo-theme="dark"]` 或 `<html data-guo-theme="dark">`。
3. 未设置 `data-guo-theme` 时跟随 `prefers-color-scheme: dark`；设置 `data-guo-theme="light"` 可强制浅色。
4. 首屏防闪烁：在 `<head>` 中、样式表之前放置小段内联脚本，读取 `localStorage` 并写入 `data-guo-theme`。
5. 修改强调色只需覆盖两个变量（同时更新 `--guo-accent` 与 `--guo-accent-hover`）：

```css
:root {
    --guo-accent: #10b981;
    --guo-accent-hover: #0b8f66;
}
```

## 8. 兼容性与无障碍

- 依赖现代特性：`backdrop-filter`、`color-mix()`、CSS 自定义属性、`mask-image`。支持 Chrome / Edge 111+、Safari 16.2+、Firefox 113+。
- 不支持 `backdrop-filter` 时样式库会把主要玻璃组件降级为更不透明的纯色底。
- 正文与次要文字在两套主题下均保持清晰对比；避免在强调色底上使用浅灰文字。
- 交互控件必须保留键盘可达性：按钮用 `<button>`，链接用 `<a>`，复选框 / 单选框 / 开关使用原生 `<input>`，模态框使用 `<dialog>`。
- 图标为纯装饰时添加 `aria-hidden="true"`；仅图标的按钮提供 `aria-label`。
