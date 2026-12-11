# L2 组件规格 · 侧边栏 Sidebar

> 适用：通用型管理后台左侧的常驻主导航，框架第二层左列。  
> 职责：定义 Sidebar **自身**的结构、层级、尺寸、状态、折叠态。侧栏与面包屑的一致性、侧栏是否常驻写在 L3 `rules.md` 第 6 节；点击后跳转到哪个页面由路由决定，不在本规格。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。  
> **布局**：导航栏全宽在最上；其下方左侧是侧栏、右侧是面包屑栏 + 内容区，**两者左右并排、顶边同高**，不再上下堆叠。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 框架第二层左列，承载主导航（模块下二级功能入口） |
| 不适用 | 页内视图切换（用 Tabs）、当前页完整路径（用右侧面包屑栏）、页内锚点（用 Tabs）、品牌 logo（用顶部导航栏） |
| 位置 | 顶部导航栏之下、占满左列全高；右侧与面包屑栏 + 内容区左右并排，顶边同高 |
| 组成 | 导航区（一级项 + 二级项）；**无品牌区、无顶部行** |
| 变体 | 展开态（220px）/ 折叠态（56px），靠右侧面包屑栏的触发器切换 |
| 层级 | 导航区最多两级：一级项 + 二级项。**禁止三级** |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<aside class="sidebar" aria-label="主导航">
  <nav class="sidebar-nav">                  ← 导航区，唯一滚动容器
    <div class="nav-group">
      <button class="nav-item" aria-expanded="false">   ← 一级项（有子项）
        <svg class="nav-icon" aria-hidden="true"></svg>
        <span class="nav-label">票务管理</span>
        <svg class="nav-arrow" aria-hidden="true"></svg>
      </button>
    </div>
    <div class="nav-group is-open">
      <button class="nav-item is-expanded" aria-expanded="true">
        <span class="nav-icon-chip"><svg class="nav-icon"></svg></span>
        <span class="nav-label">航线管理</span>
        <svg class="nav-arrow" aria-hidden="true"></svg>
      </button>
      <a class="nav-subitem is-active" aria-current="page">航线管理</a>
      <a class="nav-subitem">景点管理</a>
      <a class="nav-subitem">类型管理</a>
    </div>
    <div class="nav-group">
      <a class="nav-item">                    ← 一级项（无子项，无箭头）
        <svg class="nav-icon" aria-hidden="true"></svg>
        <span class="nav-label">首页</span>
      </a>
    </div>
  </nav>
</aside>
```

**硬性结构规则**

- 侧栏用 `<aside>` + `<nav>`，必须带 `aria-label="主导航"`
- **侧栏无顶部行**——折叠触发器与面包屑路径都在右侧面包屑栏（`components/breadcrumb-bar.md`），禁止在侧栏内放这两者
- 一级项与二级项都是可点击元素：有子项的一级项用 `<button>`（控制展开），跳转目标用 `<a>`
- 有子项的一级项必须写 `aria-expanded="true|false"`，二级项容器随之为展开/收起
- 当前页项必须写 `aria-current="page"`
- 图标与箭头一律 `aria-hidden="true"`（文字已表达含义），禁止图标承担唯一语义
- **禁止在侧栏内放品牌区**（logo / 系统名 / 版本号 / 版权信息）——参考实现顶部直接是第一个一级项；品牌信息属于登录页与顶部导航栏（`components/navbar.md`）

---

## 3. 令牌映射表

### 3.1 容器

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 展开宽度 | `layout.sidebarWidth` | `220px` |
| 折叠宽度 | `layout.sidebarCollapsedWidth` | `56px` |
| 背景 | `component.sidebar.bg` | `#FFFFFF` |
| 右侧分隔线 | `component.sidebar.borderColor`（`1px`） | `#E9EDF2` |
| 左右内边距 | `component.sidebar.paddingX` | `20px` |
| 顶部内边距 | `component.sidebar.paddingTop` | `24px` |
| 定位 | sticky 吸顶，`layout.zIndex.sticky` | `10` |
| 高度 | `100vh - layout.navbarHeight`（视口减导航栏，非令牌） | — |
| 导航区滚动 | `overflow-y: auto` | — |
| 过渡 | `component.sidebar.transition` | `150ms` |

### 3.2 导航项

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 项高（一二级统一） | `component.sidebar.itemHeight` | `44px` |
| 一级项间距 | `component.sidebar.itemGap` | `12px` |
| 二级项间距 | `component.sidebar.subItemGap` | `0px`（紧贴成组） |
| 一级项图标尺寸 | `component.sidebar.iconSize` | `16px` |
| 图标与文字间距 | `component.sidebar.iconGap` | `12px` |
| 一级项文字字号 | `typography.role.navItem` | `14px` |
| 二级项文字字号 | `typography.role.navSubItem` | `13px` |
| 默认字重 | `typography.weight.regular` | `400` |
| 一级项文字色 | `component.sidebar.itemFg` | `#344054` |
| 二级项文字色 | `component.sidebar.subItemFg` | `#667085` |
| 图标色 / 箭头色 | `component.sidebar.iconFg` | `#667085` |
| 箭头尺寸 | `6px`（图标内部尺寸，非令牌） | — |

> **字号走 `typography.role.navItem` / `navSubItem`，不走 `controlText`**——`controlText`（13px）是表单控件文字角色，被输入框、按钮、下拉、日期选择、复选框、Toast 共用；侧栏改字号不许连带改这些控件。`navItem` / `navSubItem` 是侧栏专用角色，此前已定义但无人引用，本规格是它们的唯一消费者。
> **二级项文字左边缘与一级项文字左边缘对齐**——二级项无图标无箭头，文字直接从一级项文字的起始位置开始，不另设缩进值。参考实现实测二级项文字起 x=51、一级项文字起 x=58，是同一视觉列。

### 3.3 状态色

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 悬停底色 | `component.sidebar.hoverBg` | `#F7F9FC` |
| 选中项底色（满宽） | `component.sidebar.activeBg` | `#EBF2FE` |
| 选中项文字色 | `component.sidebar.activeFg` | `#337BF5` |
| 选中项字重 | `component.sidebar.activeFontWeight` | `500` |
| 选中项竖条色 | `component.sidebar.activeBarColor` | `#337BF5` |
| 选中项竖条宽度 | `component.sidebar.activeBarWidth` | `3px` |
| 展开父项图标底（chip） | `component.sidebar.iconChipBg` | `#EBF2FE` |
| 展开父项图标底尺寸 | `component.sidebar.iconChipSize` | `28px` |
| 展开父项图标底圆角 | `component.sidebar.iconChipRadius` | `5px` |

### 3.4 选中态与展开态的品牌蓝

选中项的文字、展开父项的文字与图标均沿用 `activeFg`（`color.brand.500` `#337BF5`），不换深蓝档。选中态由满宽浅蓝底、右侧竖条和字重共同区分；展开态用图标浅蓝底与箭头方向标识，不只靠文字颜色。

---

## 4. 四种状态

| 状态 | 视觉 | 判定 |
|---|---|---|
| 默认 | 一级文字 `itemFg` / 二级文字 `subItemFg` / 图标与箭头 `iconFg`，无底色 | 未选中、未展开 |
| 悬停 | 底色换 `hoverBg`（`#F7F9FC`），**文字与图标色不变** | 鼠标移入未选中项 |
| 展开（父项） | 图标外套 `28px` 圆角 `iconChipBg` 浅蓝底方块、图标换 `activeFg` 蓝、文字换 `activeFg` 蓝、箭头转下 | 有子项且已展开，父项本身**不是**当前页 |
| 选中（当前页） | 满宽 `activeBg` 浅蓝底 + `activeFg` 蓝字 + 字重 `500` + 右侧 `3px` `activeBarColor` 竖条 | 当前页，`aria-current="page"` |

**展开态 vs 选中态的唯一区别**（最容易做错的地方）

| | 满宽浅蓝底 | 右侧 3px 竖条 | 图标浅蓝底方块 | 文字蓝 |
|---|---|---|---|---|
| 展开态父项 | ❌ 无 | ❌ 无 | ✅ 有 | ✅ |
| 选中项 | ✅ 有 | ✅ 有 | ❌ 无（图标直接变蓝，无方块） | ✅ |

- 展开态父项**只给图标加底**，行本身是白底；选中项是**整行满宽加底 + 竖条**
- 一个二级项被选中时，它的父项同时处于展开态——此时父项是「图标带底 + 蓝字」，子项是「满宽底 + 竖条」，两者不冲突
- 悬停态**禁止加粗、禁止换主色**——悬停只是提示可点，不改变层级

---

## 5. 箭头规则

| 项 | 箭头 |
|---|---|
| 有子项的一级项（未展开） | ✅ 朝右 `›`，`6px`，色 `iconFg` |
| 有子项的一级项（已展开） | ✅ 朝下 `⌄`，`6px`，色 `iconFg` |
| 无子项的一级项（如「首页」） | ❌ **禁止画箭头** |
| 二级项 | ❌ 禁止画箭头 |

> 参考实现中「首页」无箭头、「票务管理 / 排班售票 / 数据统计 / 基础信息」有箭头——**箭头表示"有子项"，不是"是一级项"**。给无子项的一级项画箭头会让用户误以为可展开。

---

## 6. 折叠态

| 部位 | 规则 |
|---|---|
| 宽度 | `layout.sidebarCollapsedWidth`（`56px`） |
| 触发器位置 | **右侧面包屑栏最左侧**，不在侧栏内；侧栏折叠后触发器位置不变 |
| 一级项 | 只留图标，水平居中；文字与箭头隐藏（`display: none` 或视觉隐藏） |
| 二级项 | **不渲染**——折叠态不展开子菜单，悬停一级项用 Tooltip 显示该项名称 |
| 图标底方块 | 展开态父项的 chip 保留，chip 在 `56px` 内水平居中 |
| 选中项 | 满宽 `activeBg` 底 + 右侧 `3px` 竖条保留，图标换 `activeFg` 蓝 |
| 悬停 | 底色换 `hoverBg` + Tooltip 显示文字 |
| 过渡 | `component.sidebar.transition`（`150ms`），只过渡宽度 |

- 折叠态下每个一级项仍是 `44px` 高的正方形可点区域，**禁止缩小点击区**
- 折叠态下隐藏的文字必须保留无障碍名称（`aria-label` 或 `title`），禁止图标承担唯一语义
- 折叠态**禁止**把二级项做成悬浮子菜单——本系统不做 flyout，保持"折叠即只显示一级入口"的简单语义

---

## 7. 交互与键盘

| 操作 | 行为 |
|---|---|
| 点击有子项的一级项 | 展开/收起其二级项，`aria-expanded` 同步切换 |
| 点击无子项的一级项 | 直接跳转目标页 |
| 点击二级项 | 跳转目标页，该项变选中态，父项保持展开 |
| 点击面包屑栏折叠触发器 | 侧栏在 `220px` / `56px` 间切换 |
| Tab | 焦点按 DOM 顺序遍历所有可见项 |
| Enter / Space | 触发当前项（同点击） |
| 展开态父项 | 聚焦或悬停时 `aria-expanded` 已表明状态，不另加视觉 |

**禁止**

- 侧栏跟随内容一起滚出视口（`rules.md` 第 6 节：侧栏常驻）
- 三级菜单——层级超过两级改用页内 Tabs 或独立页面
- 侧栏内出现滚动条横向溢出（文字过长用省略号 + Tooltip）
- 折叠态下二级项以悬浮菜单形式弹出

---

## 8. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 最多两级：一级项 + 二级项 | 做三级菜单，或在二级项里再嵌套 |
| 侧栏顶部直接是第一个导航项 | 在侧栏顶部加 logo / 系统名 / 版本号品牌区 |
| 触发器在右侧面包屑栏，不在侧栏内 | 把触发器放进侧栏或顶部导航栏 |
| 有子项的一级项才画箭头 | 给所有一级项统一画箭头（无子项的「首页」也画） |
| 二级项纯文字，无图标无箭头 | 给二级项加图标或箭头 |
| 二级项文字与一级项文字左边缘对齐 | 给二级项另设一个缩进值 |
| 一级项间距 `12px`，二级项间距 `0` 紧贴成组 | 所有项统一间距，或二级项之间也留 12px |
| 展开态父项只给图标加 `28px` 浅蓝底方块 | 展开态父项整行加底色（与选中项混淆） |
| 选中项 = 满宽底 + 蓝字 + 字重 500 + 3px 竖条 | 选中项只染文字色，或只加底色 |
| 悬停只换底色 | 悬停时加粗或换主色 |
| 折叠态只留图标 + Tooltip | 折叠态弹出 flyout 子菜单 |
| 折叠态点击区仍是 `44px` 高 | 折叠态把项压成小方块 |
| 图标与箭头用 `iconFg`（`#667085`） | 用更浅的灰（参考实现 `#99A8BC` 仅 2.42:1） |
| 字号用 `navItem` / `navSubItem` | 用 `controlText`，连带改掉表单控件字号 |
| 所有数值引用令牌 | 硬编码 `220px`、`#337BF5` |

---

## 9. 自检清单

- [ ] 侧栏是 `<aside>` + `<nav>`，带 `aria-label="主导航"`
- [ ] 最多两级，无三级菜单
- [ ] 侧栏内**无品牌区**（无 logo / 系统名 / 版本号）
- [ ] 侧栏在导航栏下方占满左列、与右侧面包屑栏左右并排、顶边同高
- [ ] 侧栏内**无顶部行**、无触发器、无面包屑路径（这些都在右侧面包屑栏）
- [ ] 宽度 = `layout.sidebarWidth`（220px），右侧 1px `borderColor` 分隔线
- [ ] 背景 = `component.sidebar.bg`（白），sticky 吸顶、z-index = `layout.zIndex.sticky`
- [ ] 只有导航区纵向滚动，侧栏整体不随内容滚出视口
- [ ] 项高统一 `44px`；一级项间距 `12px`，二级项间距 `0`
- [ ] 一级项 = 16px 图标 + 12px 间距 + 14px 文字；二级项 = 13px 纯文字，无图标无箭头
- [ ] 二级项文字左边缘与一级项文字左边缘对齐，未另设缩进
- [ ] 字号引用 `typography.role.navItem` / `navSubItem`，未误用 `controlText`
- [ ] **只有有子项的一级项画箭头**，无子项的一级项无箭头；箭头 `6px`、色 `iconFg`
- [ ] 有子项的一级项写了 `aria-expanded`，当前页项写了 `aria-current="page"`
- [ ] 图标与箭头 `aria-hidden="true"`，未承担唯一语义
- [ ] 悬停只换 `hoverBg` 底色，文字与图标色未变、未加粗
- [ ] 展开态父项 = 图标 `28px` 浅蓝底方块 + 蓝图标 + 蓝字 + 箭头朝下，**行本身无满宽底色、无竖条**
- [ ] 选中项 = 满宽 `activeBg` 底 + `activeFg` 蓝字 + 字重 `500` + 右侧 `3px` 竖条贴分隔线
- [ ] 展开态父项与选中项的视觉区别清晰，未把两者做成一样
- [ ] 折叠态宽度 = `layout.sidebarCollapsedWidth`（56px），只留图标且水平居中，文字与箭头隐藏
- [ ] 折叠态下二级项不渲染、未做 flyout 子菜单
- [ ] 折叠态下点击区仍为 `44px` 高，隐藏文字保留了 `aria-label` / `title`
- [ ] 折叠触发器在**右侧面包屑栏**最左侧，折叠后仍在原位可展开
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Sidebar v1.2** · 2026-12-08（改左右并排布局；侧栏恢复纯导航，无顶部行）  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md` 第 6 节 · 右侧相邻：`components/breadcrumb-bar.md`
