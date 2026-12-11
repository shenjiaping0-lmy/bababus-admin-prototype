# L2 组件规格 · 顶部导航栏 Navbar

> 适用：通用型管理后台框架最上层、通栏全宽的全局导航栏。  
> 职责：定义 Navbar **自身**的结构、分区、一级主导航、右侧全局区。顶部一级与侧栏二级的分工写在 L3 `rules.md` 第 6 节；下方面包屑栏见 `components/breadcrumb-bar.md`；面包屑与侧栏当前项一致性见 L3 第 6 节。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 承载全系统品牌标识、一级模块导航、全局入口（搜索/通知/用户） |
| 不适用 | 二级及以下导航（用侧栏）、层级路径（用面包屑栏）、页内视图切换（用 Tabs）、页面标题与主操作（属内容区） |
| 位置 | 框架最上层，通栏全宽（覆盖侧栏与内容区之上）；其下方分左右两列：左列侧栏、右列面包屑栏（触发器 + 完整路径）+ 内容区，面包屑栏紧贴侧栏右侧、两列顶边同高 |
| 组成 | DOM 顺序为 logo + 一级主导航 + 右全局区；布局上 logo 与菜单抱团靠左成左组、右全局区靠右成右组（两组两端对齐） |
| 层级 | **只放一级模块**（3–6 个）；禁止二级下拉、禁止三级 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<header class="navbar" aria-label="全局导航">
  <a class="navbar-logo" href="#" aria-label="返回首页">
    <img src="…" alt="系统标识">          ← 品牌 logo
  </a>

  <nav class="navbar-nav" aria-label="一级模块">
    <a class="nav-link" href="#">工作台</a>
    <a class="nav-link is-active" href="#" aria-current="page">业务管理</a>  ← 当前模块
    <a class="nav-link" href="#">数据分析</a>
    <a class="nav-link" href="#">系统设置</a>
  </nav>

  <div class="navbar-right">
    <button class="navbar-icon-btn" aria-label="搜索">…</button>
    <button class="navbar-icon-btn" aria-label="通知">…</button>
    <div class="navbar-user" role="button" tabindex="0" aria-label="用户菜单">
      <span class="navbar-avatar" aria-hidden="true">沈</span>
      <span class="navbar-username">沈佳萍</span>
      <svg class="navbar-caret" aria-hidden="true"></svg>
    </div>
  </div>
</header>
```

**硬性结构规则**

- 导航栏用 `<header aria-label="全局导航">`，内部包成**两组**用 flex 两端对齐（`justify-content: space-between`）：**左组 = logo + 一级主导航**，**右组 = 右全局区**
- DOM 顺序固定：**logo → 一级主导航 → 右全局区**，禁止调换或插入其他段；logo 与菜单抱团靠左、菜单不居中，右全局区靠右
- logo 用 `<a>` 包裹并写 `aria-label`；`<img>` 的 `alt` 写"系统标识"，若 logo 已是文字则不再重复朗读
- 一级菜单用 `<nav aria-label="一级模块">` 包裹；当前模块用 `<a>` + `aria-current="page"`，禁止用 `<button>`（顶部菜单是跳转不是展开）
- **一级菜单项禁止带下拉箭头、禁止嵌套二级**——二级统一走侧栏
- 右全局区图标按钮必须有 `aria-label`；用户区整体可点（`<button>` 或 `role="button"` + `tabindex="0"`）
- 头像 `aria-hidden="true"`（用户名已在旁，避免重复朗读）

---

## 3. 令牌映射表

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 高度 | `component.navbar.height`（`layout.navbarHeight`） | `64px` |
| 底色 | `component.navbar.bg` | `#FFFFFF`（白底，与下方页面底色区分） |
| 底部分隔线 | `component.navbar.borderColor`（`1px`） | `#E9EDF2` |
| 左右内边距 | `component.navbar.paddingX` | `20px` |
| logo → 菜单间距 | `component.navbar.logoGap` | `16px` |
| logo 文字字号 | `component.navbar.logoFontSize` | `16px`（`typography.size.lg`，字重 600） |
| 菜单项高 | `component.navbar.navItemHeight` | `36px` |
| 菜单项左右内边距 | `component.navbar.navItemPaddingX` | `16px` |
| 菜单项间距 | `component.navbar.navGap` | `16px` |
| 菜单文字字号 / 常规字重 / 常规色 | `component.navbar.navFontSize` / `navFw` / `navFg` | `16px` / `500` / `#667085` |
| 当前模块文字色 / 字重 | `component.navbar.navActiveFg` / `navActiveFw` | `#337BF5` / `600` |
| 当前模块指示条 | `component.navbar.navIndicatorColor` / `navIndicatorHeight` | `#337BF5` / `2px` |
| 右区元素间距 | `component.navbar.rightGap` | `16px` |
| 图标尺寸 / 色 | `component.navbar.iconSize` / `iconFg` | `16px` / `#667085` |
| 图标按钮尺寸 | `component.navbar.iconBtnSize` | `36px`（正方形） |
| 头像尺寸 / 底 / 字色 | `component.navbar.avatarSize` / `avatarBg` / `avatarFg` | `32px` / `#ADCAFB` / `#344054` |
| 定位 | sticky 吸顶，`layout.zIndex.sticky` | `10` |
| 过渡 | `component.navbar.transition` | `150ms` |

> **字号走 `typography.role.topNavItem`（16px），不走 `navItem`**——`navItem`（14px）是侧栏一级项专用角色，顶部导航改字号不许连带改侧栏；两者在 role 层已分开。常规字重 `navFw` 500、当前项 `navActiveFw` 600，都从 `typography.weight.*` 取值。
> **底色是白色 `#FFFFFF`**——与页面底色 `#F0F4F7` 区分，也和下方右列的面包屑栏（页面底色）形成上下分层。导航栏是全局容器、面包屑栏是右列内容区顶部的一条带。
> **当前模块用四重标记**：主色字 + 字重 600 + 底部 2px 指示条 + `aria-current`，**不用满宽底色**（满宽底是侧栏选中项的标记，两套导航不能混用同一视觉语言）。
> **指示条 = `borderWidth.medium`（2px）**，与 Tabs 指示条同规格（L0 原则 9：同一含义同一表现）。

---

## 4. 一级模块与侧栏的分工

| 规则 | 说明 |
|---|---|
| 顶部 = 一级 | 顶部菜单只放 3–6 个大模块（如 工作台 / 业务管理 / 数据分析 / 系统设置） |
| 侧栏 = 二级 | 点顶部某模块，侧栏换成该模块下的功能项（两级：功能组 + 页面） |
| 不重叠 | 顶部菜单项的名字不在侧栏重复出现；侧栏项不在顶部重复出现 |
| 联动 | 切换顶部模块时：侧栏重绘、面包屑重置到该模块首页、内容区加载对应页面 |
| 折叠 | 侧栏折叠只影响侧栏（220px ↔ 56px），**不影响顶部菜单与面包屑栏** |

**为什么不做顶部二级下拉**：二级统一由侧栏承载，两套导航若都能展开二级，会出现"同一个功能在顶部下拉和侧栏各有一份"的重复（L0 原则 8 一致性）。顶部菜单项就是纯跳转链接。

---

## 5. 状态

| 部位 | 状态 | 视觉 | 令牌 |
|---|---|---|---|
| 菜单项 | 默认 | 辅助文字色 + 500 字重、无底无指示条 | `navFg` + `navFw` |
| 菜单项 | 悬停 | 文字换主文本色，加底部 2px 浅色指示条（不加底、不加粗，字重仍 500） | `text.primary` + `border.light` |
| 菜单项 | 当前 | 主色字 + 600 字重 + 2px 主色指示条 + `aria-current` | `navActiveFg` + `navActiveFw` + `navIndicator*` |
| 图标按钮 | 默认 | 36px 正方形、纯图标、无底无边框 | `iconFg` |
| 图标按钮 | 悬停 | 浅灰底 + 图标换主文本色 | `surface.hover` + `text.primary` |
| 用户区 | 悬停 | 浅灰底 | `surface.hover` |

**菜单项状态优先级**：当前 > 悬停 > 默认。**当前模块被悬停时保持主色字 + 600 字重 + 2px 主色指示条（`navActiveFg` + `navActiveFw` + `navIndicatorColor`），禁止换成悬停态的浅色指示条（`color.border.light`）或降字重**——悬停的浅色指示条只用于非当前项。判定法：鼠标移到当前模块上，指示条仍是主色、字仍是主色 600 加粗；若指示条变浅或字重从 600 回落（含回落到常规的 500），判为违规。

**禁止**：菜单项悬停加满宽底色（会和当前模块的指示条语言混淆）；当前模块用满宽底色；图标按钮各自定尺寸；当前模块被悬停时指示条变浅或字重回落。

---

## 6. 交互与键盘

| 操作 | 行为 |
|---|---|
| 点 logo | 回系统首页（通常是"工作台"模块） |
| 点一级菜单 | 跳到该模块首页，侧栏与内容区同步切换（见 L3 第 6 节） |
| 点通知 | 展开通知面板（面板样式归 Popover 类，当前未定义，按 L3 处理） |
| 点用户区 | 展开个人菜单（挂 body 下，`layout.zIndex.dropdown`） |
| Tab | 焦点顺序：logo → 一级菜单各项 → 搜索 → 通知 → 用户区 |

**禁止**：导航栏换行或横向滚动；一级菜单超过 6 个（超出应拆模块或收进"更多"）；当前模块不可点。

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 白底 + 底部 1px 分隔线 | 用页面底色做导航栏底色（会和面包屑栏混成一片） |
| logo → 一级菜单 → 右全局区三段固定 | 调换顺序或把面包屑塞进导航栏 |
| logo 与菜单抱团靠左、右区靠右 | 菜单居中独立成一段、或三段等分 |
| 菜单 16px 常规 500 / 当前 600，字号走 `topNavItem` | 把 `navItem` 改成 16px（会连带侧栏一级项） |
| 顶部一级、侧栏二级，职责不重叠 | 顶部做二级下拉（与侧栏重复） |
| 当前模块：主色字 + 2px 指示条 + `aria-current` | 用满宽底色标当前模块（那是侧栏的语言） |
| 菜单项高 36px = 图标按钮尺寸 | 菜单项与图标按钮各自定高 |
| 头像 `radius.full` + `text.primary` 字 | 头像写 `50%`，或换用其他蓝档配 `brand.200` |
| 所有图标按钮带 `aria-label` | 纯图标按钮无无障碍标签 |
| 所有数值引用令牌 | 硬编码 `64px`、`#FFFFFF` |

---

## 8. 自检清单

- [ ] 导航栏是 `<header aria-label="全局导航">`，位于框架最上层、通栏全宽
- [ ] 高度 = `component.navbar.height`（64px）
- [ ] 底色 = `component.navbar.bg`（`#FFFFFF` 白底），**未用页面底色**
- [ ] 底部 1px `component.navbar.borderColor` 分隔线，左右内边距 = `paddingX`（20px）
- [ ] sticky 吸顶，z-index = `layout.zIndex.sticky`
- [ ] DOM 顺序 = logo → 一级主导航 → 右全局区，未调换或插入其他段
- [ ] 布局两组两端对齐：logo 与菜单抱团靠左、右全局区靠右，菜单未居中或独立成段
- [ ] 菜单字号 16px（`typography.role.topNavItem`），常规字重 `navFw` 500；**未改 `navItem` 连带侧栏**
- [ ] 一级菜单用 `<nav aria-label="一级模块">`，项数 3–6 个
- [ ] **一级菜单无下拉箭头、无二级嵌套**，二级统一走侧栏
- [ ] 当前模块 = `navActiveFg` 主色字 + 600 字重 + 2px `navIndicatorColor` 指示条 + `aria-current`
- [ ] 当前模块**未用满宽底色**（那是侧栏选中项的语言）
- [ ] 当前模块被悬停时仍为主色字 + 主色指示条 + 600 字重，未变浅色指示条或回落到 500
- [ ] 顶部菜单项的名字未在侧栏重复出现（顶部一级 / 侧栏二级，不重叠）
- [ ] 菜单项高 = `navItemHeight`（36px），与图标按钮 `iconBtnSize` 一致
- [ ] 右区顺序 = 用户 → 通知 → 搜索，图标按钮 ≤ 3 个且均有 `aria-label`
- [ ] 头像尺寸 = `avatarSize`（32px）、圆角 `radius.full`、字色 = `avatarFg`
- [ ] 导航栏未放面包屑、页面标题、主操作按钮、Tab 栏、筛选条件
- [ ] 导航栏未换行、未横向滚动
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Navbar v1.2** · 2026-12-09（菜单 16px 常规 500 / 当前 600；新增 role.topNavItem 与侧栏分工；布局改 logo+菜单抱团靠左）  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 分工联动：`rules.md` 第 6 节 · 下接：`components/breadcrumb-bar.md`
