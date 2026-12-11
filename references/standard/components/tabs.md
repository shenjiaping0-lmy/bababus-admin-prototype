# L2 组件规格 · 标签页 Tabs

> 适用：通用型管理后台中在同一区域内切换并列视图的标签导航。  
> 职责：定义 Tabs **自身**的结构、状态、尺寸。切换后加载什么内容、URL 是否记录当前页，写在 L3 `rules.md`；Tabs 不承载表单提交。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 详情页分块（基本信息 / 操作记录）、同一列表的多个视图（全部 / 待处理 / 已完成） |
| 不适用 | 步骤流程（用 Steps，当前未定义）、层级导航（用侧栏）、筛选条件（用筛选控件） |
| 组成 | 标签栏（一组 Tab）+ 内容区（可选，内容区本身不属本规格） |
| 变体 | 一种样式，靠选中态区分；数量 2–6 个为宜 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="tabs" role="tablist">              ← 标签栏
  <button class="tab" role="tab"
          aria-selected="true"
          aria-controls="panel-1">标签一</button>
  <button class="tab" role="tab"
          aria-selected="false">标签二</button>
</div>
<div class="tab-panel" id="panel-1" role="tabpanel">内容区</div>
```

**硬性结构规则**

- 标签栏用 `role="tablist"`，每个标签用 `<button role="tab">`，禁止用 `<div>` 冒充
- 当前标签 `aria-selected="true"`，并用 `aria-controls` 指向对应面板
- 标签必须是按钮、整块可点；禁止只有文字下面一小条可点
- 一组 Tabs 同一时刻只有 1 个选中态，禁止多个同时高亮

---

## 3. 令牌映射表

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 标签栏高度 | `component.button.height` | `36px` |
| 标签文字字号 | `typography.role.tabLabel` | `14px` |
| 未选中文字色 | `color.text.secondary` | `#667085` |
| 未选中字重 | `typography.weight.regular` | `400` |
| 选中文字色 | `color.text.primary` | `#344054` |
| 选中字重 | `typography.weight.semibold` | `600` |
| 选中指示条色 | `color.brand.500` | `#337BF5` |
| 指示条宽度 | 与标签文字等宽，居中；形状按设计实现，不写死 px | — |
| 指示条厚度 | `borderWidth.medium` | `2px` |
| 标签栏底部分隔线 | `color.border.subtle` | `#E9EDF2` |
| 标签间距 | `spacing.5` | `20px` |
| 悬停文字色 | `color.text.primary` | `#344054` |
| 禁用文字色 | `color.text.muted` | `#5B6B81` |
| 过渡时长 | `motion.duration.fast` | `150ms` |

> 选中态靠**加粗 + 文字色 + 底部指示条**三件事共同表达，禁止只靠颜色深浅（L0 原则 4）。选中条用主色是主色克制允许的关键状态用法（L0 原则 7）。

**两条容易踩的取值说明**

- **字号走 `typography.role.tabLabel`（14px），不走 `controlText`（13px）**——`controlText` 是表单控件文字角色，被输入框、按钮、下拉、日期选择、复选框、Toast 共用；Tabs 改字号不许连带改这些控件。Tabs 是导航切换，字号与正文同级的 14px。
- **指示条厚度走 `borderWidth.medium`（2px），不走 `thin`（1px）**——1px 是控件边框与分隔线的档位，指示条是选中态的强调标记，需要比边框更重一档才看得清。`medium` 仅供这类状态标记，禁止用于控件边框。

---

## 4. 三种状态

| 状态 | 视觉 | 判定 |
|---|---|---|
| 未选中 | 次要文字 + 常规字重 + 无指示条 | 默认态 |
| 悬停 | 文字变主文本色 | 鼠标移入未选中标签 |
| 选中 | 主文本色 + 加粗 + 底部主色指示条 | 当前标签，`aria-selected="true"` |
| 禁用 | 弱化文字色 | 无权限或不可用，不响应点击 |

---

## 5. 交互与键盘

| 操作 | 行为 |
|---|---|
| 点击标签 | 切换选中态，显示对应面板 |
| ← → | 在标签间移动并切换（tablist 标准键盘行为） |
| Home / End | 跳到第一个 / 最后一个标签 |
| Tab | 焦点进入标签组，仅当前标签在 Tab 序列中（roving tabindex） |

**禁止**

- 选中态只靠一条下划线，文字不变（弱视/色觉用户分不清）
- 一组里放 10 个标签，横向挤成一团（超出改用 Select 或「更多」菜单）
- 标签栏高度与按钮高度不一致，破坏基线
- 切换标签时标签栏自身跳动（内容区高度变化不影响标签栏）

---

## 6. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 用 `role="tablist"` + `<button role="tab">` | 用 div 堆文字当标签 |
| 选中态 = 加粗 + 文字色 + 指示条 | 只染个颜色 |
| 高度复用 `component.button.height` | 单独定一个 40px |
| 字号用 `typography.role.tabLabel` | 用 `controlText`，连带把表单控件字号一起改掉 |
| 指示条厚度用 `borderWidth.medium` | 用 `thin`（1px 太细，选中态看不清） |
| 键盘 ←→ 可切换 | 只能鼠标点 |
| 标签数控制在 2–6 | 塞十几个标签 |
| 所有数值引用令牌 | 硬编码 `36px`、`#337BF5` |

---

## 7. 自检清单

- [ ] 标签栏 `role="tablist"`，标签是 `<button role="tab">`
- [ ] 当前标签 `aria-selected="true"` 且 `aria-controls` 指向面板
- [ ] 一组只有 1 个选中态
- [ ] 选中态 = `color.text.primary` + `typography.weight.semibold` + 主色指示条
- [ ] 高度 = `component.button.height`，底部分隔线 = `color.border.subtle`
- [ ] 标签文字字号 = `typography.role.tabLabel`（14px），未误用 `controlText`
- [ ] 指示条厚度 = `borderWidth.medium`（2px），未用 `thin`
- [ ] 键盘 ←→ / Home / End 可切换
- [ ] 标签数量在 2–6，超出有替代方案
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Tabs v1.1** · 2026-12-07  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
