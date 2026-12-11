# L2 组件规格 · 面包屑栏 BreadcrumbBar

> 适用：通用型管理后台框架第二层右列、位于顶部导航栏之下、内容区之上的全局栏。  
> 职责：定义 BreadcrumbBar **自身**的结构、尺寸、位置、折叠触发器。面包屑自身样式归 `components/breadcrumb.md`；面包屑与侧栏当前项的一致性归 L3 `rules.md` 第 6 节。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。  
> **注意**：本组件原名 Topbar（顶栏），因框架上方新增全局导航栏（Navbar）而降级改名。旧名不再使用。  
> **布局**：导航栏全宽在最上；其下方左侧是侧栏、右侧是本栏 + 内容区，**两者左右并排、顶边同高**，本栏不通栏。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 承载折叠触发器 + 当前页完整层级路径（面包屑），作为内容区顶部的定位栏 |
| 不适用 | 品牌 logo、一级主导航、用户信息、搜索/通知（归 `components/navbar.md`）；页面标题、主操作、Tab 栏、筛选（归内容区） |
| 位置 | 第二层右列；上接导航栏，左邻侧栏，下接内容区；**只覆盖内容区宽度，不通栏** |
| 组成 | 左区（触发器 + 完整面包屑路径） |
| 变体 | 一种样式 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<header class="breadcrumb-bar" aria-label="页面路径栏">
  <div class="bb-left">
    <button class="bb-trigger" aria-label="收起侧栏" aria-expanded="true" aria-controls="sidebar">
      <svg class="bb-trigger-icon" aria-hidden="true"></svg>   ← 三横线
    </button>
    <nav class="breadcrumb" aria-label="面包屑">…</nav>          ← 完整路径，样式归 breadcrumb.md
  </div>
</header>
```

**硬性结构规则**

- 面包屑栏用 `<header aria-label="页面路径栏">`，左区用 flex
- 左区顺序固定：**触发器 → 完整面包屑路径**，禁止调换或插入其他元素
- 触发器是 `<button>`，必须写 `aria-label` 与 `aria-expanded`（侧栏当前状态）、`aria-controls="sidebar"`；图标 `aria-hidden="true"`
- 面包屑用 `<nav aria-label="面包屑">`，自身样式完全归 `components/breadcrumb.md`，本栏不改其配色
- 左列侧栏与本栏等高（同为 `layout.breadcrumbBarHeight`），两栏顶边对齐；本栏紧贴侧栏右边缘

---

## 3. 令牌映射表

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 高度 | `component.breadcrumbBar.height`（`layout.breadcrumbBarHeight`） | `44px` |
| 底色 | `component.breadcrumbBar.bg` | `#F0F4F7` |
| 底部分隔线 | `component.breadcrumbBar.borderColor`（`1px`） | `#E9EDF2` |
| 左右内边距 | `component.breadcrumbBar.paddingX` | `20px` |
| 触发器尺寸 | `component.breadcrumbBar.triggerSize` | `36px`（正方形） |
| 触发器图标尺寸 | `component.breadcrumbBar.triggerIconSize` | `16px` |
| 触发器图标色 | `component.breadcrumbBar.triggerIconFg` | `#667085` |
| 触发器与路径间距 | `component.breadcrumbBar.triggerGap` | `24px` |
| 定位 | sticky 吸顶，`layout.zIndex.sticky` | `10` |
| 过渡 | `component.breadcrumbBar.transition` | `150ms` |

> **高度 44px = 侧栏项高 `component.sidebar.itemHeight`**——左列侧栏首项与本栏顶部同高，是左右并排布局的对齐基准。  
> **底色是页面底色 `#F0F4F7`，不是白色**——靠底部 1px 分隔线与内容区分隔，与上方的白色导航栏形成上下分层。禁止做成白底。

---

## 4. 折叠触发器

| 部位 | 规则 |
|---|---|
| 位置 | 面包屑栏**最左侧**，紧贴侧栏右边缘；侧栏折叠后触发器位置不变 |
| 尺寸 | `36px` 正方形（复用 `component.button.height`） |
| 形态 | 纯图标按钮，**text + neutral**（无底色、无边框） |
| 图标 | 三横线，`16px`，色 `component.breadcrumbBar.triggerIconFg`（`#667085`） |
| 悬停 | 图标色换 `color.text.primary`，底色换 `color.surface.hover` |
| 按下 | 同悬停，不另加深 |
| 禁用 | 不存在禁用态（全局常驻功能） |

- 触发器属于**面包屑栏**、不属侧栏——侧栏折叠后它仍在最左侧、位置不变，否则折叠后无法展开回来
- 图标必须用三横线（汉堡），禁止用箭头或其他变体——全系统同一含义用同一图标
- 触发器**不在导航栏**（导航栏放 logo/菜单/用户，折叠控制放这里，两段职责分离）

### 4.1 与侧栏的对齐关系

| 部位 | 规则 |
|---|---|
| 顶边 | 与侧栏顶边同高，均紧贴导航栏下方 |
| 左边 | 紧贴侧栏右边缘，不覆盖侧栏；本栏宽度 = 内容区宽度 |
| 折叠后 | 侧栏 220px → 56px，本栏左边缘随之右移、宽度自适应；高度、底色、内容、触发器位置不变 |

- 本栏**不通栏**——只覆盖内容区，左列侧栏始终可见

---

## 5. 交互与键盘

| 操作 | 行为 |
|---|---|
| 点击触发器 | 侧栏在 `220px` / `56px` 间切换，`aria-expanded` 同步更新，`aria-label` 在「收起侧栏 / 展开侧栏」间切换 |
| 点击面包屑上级 | 跳转对应层级（行为归 `breadcrumb.md`） |
| Tab | 焦点顺序：触发器 → 面包屑各项 |

**禁止**

- 面包屑栏换行或横向滚动（内容超长时用省略号 + Tooltip）
- 在本栏放 logo / 菜单 / 用户 / 搜索 / 通知
- 把本栏拉成通栏、覆盖左列侧栏
- 触发器位置随侧栏折叠而移动或消失

---

## 6. 面包屑配色

本栏只留位，不改写 `components/breadcrumb.md` 的配色。可点项默认用 `color.text.secondary`，悬停时用 `color.brand.500`；在本栏底色上仍使用主色，不换深蓝档。

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 高度 44px = 侧栏项高 = 侧栏顶部行高 | 用 64px（那是导航栏的高度） |
| 底色 = 页面底色 + 底部 1px 分隔线 | 做成白底（会与导航栏混成一片） |
| 左区固定：触发器 → 完整面包屑，紧贴侧栏右边缘、不通栏 | 拉成通栏覆盖侧栏，或调换左区顺序 |
| 与侧栏顶边同高、左右并排 | 放到侧栏上方、上下堆叠 |
| 触发器 36px 正方形、text + neutral、三横线 | 给触发器加底色、边框或圆角 |
| 触发器归本栏，折叠后位置不变 | 把触发器移到侧栏或导航栏 |
| 面包屑样式归 `breadcrumb.md`，本栏不改写 | 在本栏里重新定义面包屑配色 |
| 所有数值引用令牌 | 硬编码 `44px`、`#F0F4F7` |

---

## 8. 自检清单

- [ ] 面包屑栏是 `<header aria-label="页面路径栏">`，位于导航栏之下、内容区之上，**只覆盖右列、不通栏**
- [ ] 与左侧侧栏左右并排、顶边同高（44px）
- [ ] 高度 = `component.breadcrumbBar.height`（44px），**未用 64px**
- [ ] 底色 = `component.breadcrumbBar.bg`（`#F0F4F7`，页面底色），**未做成白底**
- [ ] 底部 1px `component.breadcrumbBar.borderColor` 分隔线
- [ ] 左右内边距 = `component.breadcrumbBar.paddingX`（20px）
- [ ] sticky 吸顶，z-index = `layout.zIndex.sticky`
- [ ] 栏内固定顺序 = 触发器 → 完整面包屑路径，未插入其他元素
- [ ] 触发器在栏最左侧、紧贴侧栏右边缘，**不在侧栏内、不在导航栏内**
- [ ] 触发器 `36px` 正方形、text + neutral、三横线 `16px`，带 `aria-label` / `aria-expanded` / `aria-controls`
- [ ] 未放 logo / 主导航 / 用户 / 搜索 / 通知 / 页面标题
- [ ] 面包屑样式来自 `components/breadcrumb.md`，本栏未改其配色
- [ ] 面包屑栏未换行、未横向滚动
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · BreadcrumbBar v1.2** · 2026-12-08（改右列布局、触发器与完整路径归位；原 Topbar v1.0 降级改名）  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 上接：`components/navbar.md` · 左邻：`components/sidebar.md` · 面包屑：`components/breadcrumb.md`
