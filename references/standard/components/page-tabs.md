# L2 组件规格 · 多开页签 PageTabs

> 适用：后台管理框架中，面包屑栏下方的多开页面切换条——用户打开过的页面各占一个标签，可切换、可关闭。  
> 职责：定义 PageTabs **自身**的结构、尺寸、状态、关闭/滚动/更多交互。与侧栏的联动（点菜单开新标签）写在 L3 `rules.md` 第 6 节；页面跳转目标由路由决定，不在本规格。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界（与 Tabs 的区别）

| 项目 | PageTabs（本规格） | Tabs（`tabs.md`） |
|---|---|---|
| 作用 | 在**已打开的多个页面**之间切换 | 在**同一页面内的多个视图**之间切换 |
| 位置 | 框架层，面包屑栏下方、内容区上方 | 内容区内部 |
| 数量 | 可十几个，溢出横向滚动 | 2–6 个，超出要改 Select |
| 关闭 | **每个标签都带 ×**（首页也可关） | 无关闭 |
| 宽度 | 最小 86px，按文字自适应撑开 | 按内容自适应 |
| 选中态 | 白色圆角卡片 + 1px 浅蓝边框 + 左侧 3px 蓝竖条 + 蓝字 + 加粗 | 底部 2px 主色下划线 + 主文本色 + 加粗 |
| 更多菜单 | 标签操作菜单（重新加载/关闭/关闭其他/关闭左侧/关闭右侧/关闭全部） | 无 |
| 职责 | 导航层：切的是"页面" | 视图层：切的是"视图" |

**硬性边界**

- 两者不可混用：页面级切换用 PageTabs，页内分块用 Tabs
- 禁止在一个页面里同时用 PageTabs 和 Tabs 表达同一种切换
- PageTabs 不承载表单提交，标签不是提交按钮

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="page-tabs" role="tablist" aria-label="已打开页面">   ← 页签栏（浅灰底 barBg，高 44px）
  <div class="pt-scroll">                            ← 横向滚动区
    <div class="pt-tab is-active" role="tab"
         aria-selected="true" aria-current="page">
      <span class="pt-label">首页</span>
      <button class="pt-close" aria-label="关闭标签：首页">×</button>   ← 首页也带 ×
    </div>
    <div class="pt-tab" role="tab" aria-selected="false">
      <span class="pt-label">订单详情</span>
      <button class="pt-close" aria-label="关闭标签：订单详情">×</button>
    </div>
    …更多标签
  </div>
  <button class="pt-scroll-btn" aria-label="滚动到末尾">›</button>  ← 右端固定，不被滚走
  <button class="pt-more" aria-label="标签操作" aria-expanded="false">⋯</button>
  <div class="pt-more-menu" role="menu" hidden>                   ← 点击「更多」展开
    <button role="menuitem">重新加载</button>
    <button role="menuitem">关闭</button>
    <button role="menuitem">关闭其他</button>
    <button role="menuitem">关闭左侧</button>
    <button role="menuitem">关闭右侧</button>
    <hr role="separator">                        ← 分隔线
    <button role="menuitem">关闭全部</button>
  </div>
</div>
```

**硬性结构规则**

- 页签栏用 `role="tablist"` + `aria-label="已打开页面"`，每个标签 `role="tab"`
- 当前标签 `aria-selected="true"` + `aria-current="page"`，同时只有一个
- 关闭按钮是独立 `<button>`，带 `aria-label="关闭标签：{页面名}"`，点击不触发标签切换
- **所有标签（含首页）都渲染关闭按钮**，无例外
- 「更多」菜单是 `role="menu"`，内含 6 个 `role="menuitem"` + 1 个 `role="separator"`；默认 `hidden`，`aria-expanded` 同步
- 菜单项顺序固定：重新加载 / 关闭 / 关闭其他 / 关闭左侧 / 关闭右侧 / 分隔线 / 关闭全部
- 滚动箭头与「更多」在滚动区**外部**、栏右端固定，横向滚动时不被带走
- **页签栏内永远至少有 1 个标签**，不允许出现 0 个标签的空栏

---

## 3. 令牌映射表

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 页签栏高度 | `component.pageTabs.height`（独立值） | `44px` |
| 标签最小宽度 | `component.pageTabs.minWidth`（独立值） | `86px` |
| 栏底底色 | `component.pageTabs.barBg`（`color.surface.tab`） | `#F7F9FC` |
| 标签文字字号 | `component.pageTabs.fontSize`（= `typography.role.tabLabel`） | `14px` |
| 未选中文字色 | `component.pageTabs.inactiveFg`（`color.text.secondary`） | `#667085` |
| 选中文字色 | `component.pageTabs.activeFg`（= `component.sidebar.activeFg`） | `#337BF5` |
| 选中卡片底色 | `component.pageTabs.activeBg`（`color.neutral.0`） | `#FFFFFF` |
| 选中卡片边框 | `component.pageTabs.activeBorder`（`color.brand.200`） | `#ADCAFB` |
| 选中卡片圆角 | `component.pageTabs.activeRadius`（`radius.md`） | `6px` |
| 选中字重 | `component.pageTabs.activeFontWeight` | `600` |
| 左侧竖条宽 / 色 | `component.pageTabs.activeBarWidth` / `activeBarColor`（= 侧栏选中竖条） | `3px` / `#337BF5` |
| 标签上下留白 | `component.pageTabs.itemInsetY`（`spacing.1`） | `4px` |
| 悬停底色 | `component.pageTabs.hoverBg`（`color.neutral.100`） | `#F0F4F7` |
| 栏底分隔线 | `component.pageTabs.borderColor` | `#E9EDF2` |
| 标签间距 | `component.pageTabs.tabGap`（`spacing.2`） | `8px` |
| 标签左右内边距 | `component.pageTabs.paddingX`（`spacing.3`） | `12px` |
| 关闭图标尺寸 / 色 / 间距 | `component.pageTabs.iconSize` / `iconFg` / `iconGap` | `16px` / `#667085` / `4px` |
| 滚动箭头 / 更多按钮尺寸 | `component.pageTabs.scrollBtnSize`（= `height`） | `44px` 正方形 |
| 菜单面板宽 | `component.pageTabs.menuWidth` | `140px` |
| 菜单项高度 | `component.pageTabs.menuItemHeight`（= `button.height`） | `36px` |
| 菜单项左右内边距 | `component.pageTabs.menuPaddingX`（`spacing.3`） | `12px` |
| 菜单项文字色 | `component.pageTabs.menuItemFg`（`color.text.primary`） | `#344054` |
| 菜单项悬停底色 | `component.pageTabs.menuItemHoverBg`（`color.surface.hover`） | `#F7F9FC` |
| 菜单分隔线色 | `component.pageTabs.menuDividerColor`（`color.border.subtle`） | `#E9EDF2` |
| 菜单圆角 | `component.pageTabs.menuRadius`（`radius.md`） | `6px` |
| 菜单阴影 | `component.pageTabs.menuShadow`（`shadow.dropdown`） | `0 4px 16px #1a2d451f` |
| 菜单层级 | `component.pageTabs.zIndex`（`layout.zIndex.dropdown`） | `100` |
| 过渡时长 | `component.pageTabs.transition` | `150ms` |

> **宽度规则（等宽感 + 自适应）**：标签设 `min-width: 86px`，宽度按文字内容自适应撑开——2–4 个汉字的短名字标签统一落在 86px 上，视觉上等宽整齐；长名字标签才超出 86px 继续撑宽。**不压缩、不省略文字**，溢出只靠横向滚动解决。  
> **高度独立 44px**：页签栏比 36px 的表单控件高一档；`scrollBtnSize` 引用 `height`，右端两个图标按钮自动跟随保持 44px 正方形。  
> **选中态是"浮起的白卡片"**：栏底浅灰 `barBg`，选中标签是白色圆角卡片 + 1px 浅蓝边框，上下各留 `itemInsetY` 4px、不撑满整栏——靠"浮起"表达选中，而不是满宽染色。  
> **竖条与侧栏共用令牌**：`activeBarWidth` / `activeBarColor` 直接引用 `component.sidebar` 的同名令牌——页签选中与侧栏选中是同一套视觉语言。  
> **选中态五重标记**：白卡片底 + 浅蓝边框 + 左侧蓝竖条 + 蓝字 + 600 字重，不只靠颜色区分。  
> **字号走 `tabLabel`（14px）**，与 Tabs 一致，不走 `controlText`（13px）。

---

## 4. 四种状态

| 状态 | 视觉 | 判定 |
|---|---|---|
| 未选中 | 透明底（露出栏底浅灰）+ 次要文字 + 常规字重 + 无边框 | 默认态 |
| 悬停 | 换 `hoverBg` 浅灰底、文字色不变 | 鼠标移入未选中标签 |
| 选中 | 白色圆角卡片 + 1px 浅蓝边框 + 左侧蓝竖条 + 蓝字 + 600 字重 | 当前标签，`aria-selected="true"` |
| 关闭图标悬停 | 图标底色换 `hoverBg`，图标色不变 | 鼠标移入 ×（所有标签都有此态） |

**禁止**

- 用满宽浅蓝填底表达选中（那是旧版，已废弃）
- 把选中卡片撑满整栏高度（卡片必须上下留白、呈"浮起"卡片感）
- 悬停时改文字色或加粗（悬停只换底色）
- 让标签宽度小于 `minWidth`（86px）
- 用 `tabs.md` 的底部下划线当选中态

---

## 5. 交互

### 5.1 标签交互

| 操作 | 行为 |
|---|---|
| 点标签 | 切到该页面，`aria-selected` / `aria-current` 同步，内容区加载对应页面 |
| 点 × | 关闭该标签，自动切到相邻标签（优先右侧，无右侧则左侧）；**首页同样可关** |
| 关空保护 | 当最后一个标签被关闭（无论是不是首页），**立即自动重建「首页」标签并选中**，页签栏不允许出现 0 个标签 |
| 点滚动箭头 | 横向滚动到末尾；再点回到开头（两端循环） |
| 打开新页面（点侧栏） | 若该页已有标签则切到它，否则新增标签并选中 |
| 切换顶部一级模块 | 页签栏清空并重建首页标签（联动规则见 `rules.md` 第 6 节） |
| 键盘 ← → | 在标签间移动并切换 |
| Home / End | 跳到第一个 / 最后一个标签 |
| Esc | 关闭「更多」菜单 |

### 5.2 「更多」操作菜单

点「⋯」展开标签操作菜单（`role="menu"`），菜单项固定六项 + 一条分隔线：

| 菜单项 | 行为 | 禁用条件 |
|---|---|---|
| 重新加载 | 只刷新当前页内容，不改变标签、不关闭 | 无 |
| 关闭 | 关掉当前标签并切相邻（**首页同样可关**） | 无（永远有当前标签） |
| 关闭其他 | 保留当前标签，关掉其余全部标签 | 除当前外无其他标签 |
| 关闭左侧 | 关掉当前标签左侧的所有标签 | 当前标签左侧无标签 |
| 关闭右侧 | 关掉当前标签右侧的所有标签 | 当前标签右侧无标签 |
| ─ 分隔线 ─ | 视觉分组，不可点 | — |
| 关闭全部 | 关掉全部标签，关空后自动重建首页标签并选中 | 仅剩 1 个标签时禁用（关完仍是首页，等于无变化） |

**禁止**

- 把「更多」做成页签跳转列表（跳转已由横向滚动承担；此菜单只做操作）
- 关闭标签时不切换选中（留下无选中状态）
- 让页签栏出现 0 个标签（关空必须重建首页）
- 压缩标签宽度、省略文字（溢出只靠滚动解决）
- 菜单项无可用目标时不置灰（会让用户点了没反应）
- 横向滚动时把右端固定的箭头和「更多」一起滚走

---

## 6. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 与 `tabs.md` 明确分工：切页面 vs 切视图 | 用 PageTabs 做页内分块，或用 Tabs 做多开页面 |
| 选中态 = 白卡片 + 浅蓝边框 + 竖条 + 蓝字 + 600 | 只染个蓝色，或用满宽浅蓝填底 |
| 选中卡片上下留白、浮在栏底上 | 卡片撑满整栏高度 |
| 竖条令牌引用侧栏同名令牌 | 单独造一个 3px 值 |
| 高度取 `component.pageTabs.height`（44px，独立值） | 复用 button.height 的 36px，或另造高度 |
| 标签设 `minWidth` 86px + 内容自适应 | 压缩标签宽度或省略文字；让标签窄于 86px |
| 「更多」= 标签操作菜单（6 项 + 分隔线） | 把「更多」做成页签跳转列表 |
| 菜单项无可用目标时置灰禁用 | 菜单项永远可点、点了没反应 |
| 所有标签（含首页）都带 × | 给首页做特殊处理、隐藏它的 × |
| 关空后自动重建首页并选中 | 让页签栏出现 0 个标签 |
| 关闭后自动切相邻页 | 关掉后无选中态 |
| 所有数值引用令牌 | 硬编码 `#ADCAFB`、`140px`、`86px` |

---

## 7. 自检清单

- [ ] 与 `tabs.md` 职责不混：本组件切的是**页面**，不是页内视图
- [ ] 页签栏 `role="tablist"` + `aria-label`，标签 `role="tab"`，同时只有 1 个 `aria-selected="true"`
- [ ] 高度 = `component.pageTabs.height`（44px，独立值），栏底 1px `borderColor` 分隔线
- [ ] 标签 `min-width` = `component.pageTabs.minWidth`（86px），宽度按内容自适应，不压缩不省略
- [ ] 栏底是 `barBg` 浅灰，选中标签是白卡片（`activeBg` + `activeBorder` 浅蓝边框 + `activeRadius` 圆角），上下留 `itemInsetY` 4px、不撑满整栏
- [ ] 选中态 = 白卡片 + 浅蓝边框 + 左侧 3px 蓝竖条 + 蓝字 + 600 字重；竖条令牌引用侧栏同名令牌
- [ ] 右端滚动箭头 / 更多按钮 `scrollBtnSize` = `height`（44px 正方形）
- [ ] **所有标签（含首页）都有关闭按钮**且带 `aria-label`
- [ ] 点 × 关闭后自动切相邻标签，不会留下无选中状态
- [ ] **关空后自动重建「首页」标签并选中**，页签栏任何时刻至少 1 个标签
- [ ] 「更多」是操作菜单，含 重新加载 / 关闭 / 关闭其他 / 关闭左侧 / 关闭右侧 / 分隔线 / 关闭全部 共 6 项 + 1 分隔线
- [ ] 菜单项无可用目标时正确置灰禁用；`aria-expanded` 同步
- [ ] 溢出横向滚动，标签宽度不压缩、文字不省略；滚动箭头与「更多」在滚动区外固定
- [ ] 键盘 ←→ / Home / End 可切换，Esc 关菜单
- [ ] 与侧栏、面包屑的联动符合 `rules.md` 第 6 节
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · PageTabs v1.3** · 2026-12-08  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md` 第 6 节 · 区分：`components/tabs.md`
