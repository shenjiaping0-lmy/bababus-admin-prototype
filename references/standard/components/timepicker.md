# L2 组件规格 · 时间选择 TimePicker

> 适用：通用型管理后台中选择单个时刻（时:分:秒）的控件。  
> 职责：定义 TimePicker **自身**的结构、状态、面板行为。选完时间后的业务联动（如触发查询）写在 L3 `rules.md`；日期部分不在本规格范围（用 `datepicker.md`，日期+时刻组合用 `datetimepicker.md`）。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 选一天内的某个时刻：截止提交时间、生效时刻、统计时点 |
| 不适用 | 选日期（用 DatePicker）、日期+时刻一起选（用 DateTimePicker）、只选时段/时长（用 Select 预设选项）、纯时间展示（用普通文本） |
| 组成 | 标签 + 触发器（复用输入框）+ 弹出面板 + 时/分/秒三列 + 底部快捷区（可选） |
| 变体 | 单时刻选择；本规格固定 24 小时制、精确到秒 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="field">
  <label class="field-label">字段名</label>            ← 标签，必填
  <button class="time-trigger">                        ← 触发器，复用输入框外观
    <span class="time-value">14:30:00</span>
    <span class="time-icon"></span>                    ← 时钟图标，语义全系统唯一
  </button>
  <div class="time-panel" role="dialog">               ← 面板，挂 body 下
    <div class="time-columns">                         ← 三列
      <div class="time-col" role="listbox">            ← 时列
        <div class="time-item" role="option">13</div>
        <div class="time-item is-active" role="option">14</div>
        <div class="time-item" role="option">15</div>
      </div>
      <span class="time-colon">:</span>                ← 列间冒号
      <div class="time-col" role="listbox">…分…</div>
      <span class="time-colon">:</span>
      <div class="time-col" role="listbox">…秒…</div>
    </div>
    <div class="time-shortcuts">此刻</div>              ← 快捷区，可选
  </div>
</div>
```

**硬性结构规则**

- 触发器用 `<button>`，标签用 `<label>` 并关联；禁止 `<div>` 冒充
- 面板挂 `body` 下，禁止嵌在表格行/卡片内被裁剪（同 `select.md` / `datepicker.md`）
- 三列用 `role="listbox"`、列内项用 `role="option"`，当前值用 `aria-selected`
- 列顺序固定 时 → 分 → 秒，列间冒号分隔；禁止改成 12 小时制或 AM/PM 列
- 数值一律补零两位（时 `00`–`23`、分 `00`–`59`、秒 `00`–`59`）
- 面板宽度由三列内容撑开，禁止写死；触发器宽度由容器决定，**查询区是例外——槽位在 `filter-bar.md` 的 `controlWidth` 定宽 200px**

---

## 3. 令牌映射表

### 3.1 触发器（复用输入框令牌）

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 高度 | `component.input.height` | `36px` |
| 左右内边距 | `component.input.paddingX` | `12px` |
| 圆角 | `component.input.radius` | `5px` |
| 默认边框 | `component.input.border` | `#DFE4EB` |
| 聚焦边框 | `component.input.focusBorder` | `#337BF5` |
| 背景 | `color.neutral.0` | `#FFFFFF` |
| 时刻文字色 | `color.text.primary` | `#344054` |
| 占位色 | `color.text.muted` | `#5B6B81` |
| 字号 | `typography.role.controlText` | `13px` |
| 时间字体 | `typography.family.numeric` | `Consolas, monospace` + `tabular-nums` |

> 时刻用等宽字体，与 `component.table.numberFamily`、`datepicker.md` 的既有决策一致（L0 原则 3 数值等宽）。

### 3.2 面板与三列

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 背景 | `component.timepicker.panelBg` | `#FFFFFF` |
| 边框 | `component.timepicker.panelBorder` | `1px #DFE4EB` |
| 圆角 | `component.timepicker.panelRadius` | `5px` |
| 阴影 | `component.timepicker.panelShadow` | `0 4px 16px #1a2d451f` |
| 内边距 | `component.timepicker.panelPadding` | `8px` |
| 列宽 | `component.timepicker.columnWidth` | `56px` |
| 列间距 | `component.timepicker.columnGap` | `8px` |
| 列项行高 | `component.timepicker.itemHeight` | `36px` |
| 列可视行数 | `component.timepicker.visibleRows` | `5` |
| 冒号色 | `component.timepicker.colonFg` | `#5B6B81` |
| 动画时长 | `component.timepicker.transition` | `150ms` |

> 列可视高度 = `visibleRows` × `itemHeight` = 5 × 36 = `180px`，由两个令牌推导、不单独写死数值；超出部分在列内滚动。

### 3.3 列项状态

| 状态 | 背景令牌 | 文字令牌 | 判定 |
|---|---|---|---|
| 默认 | 透明 | `component.timepicker.itemFg` | 当前列内、未选中、未悬停、可选 |
| 悬停 | `component.timepicker.itemHoverBg` | `component.timepicker.itemFg` | 鼠标移入或键盘高亮 |
| 选中（当前值） | `component.timepicker.itemActiveBg` 主题蓝 | `component.timepicker.itemActiveFg` 白字 | 该列当前生效的数值——**主题蓝底 + 白字** |
| 禁用 | 透明 | `component.timepicker.itemDisabledFg` | 超出可选范围（如设定了最早/最晚时刻），不响应点击 |

> **选中态说明**：当前值固定为**主题蓝底（`color.brand.500` = #337BF5）+ 白字（`color.neutral.0`）**，与 `datepicker.md` 的选中日、`table.md` 的当前页同一套语言。L0 原则 4「反馈状态不靠颜色」只约束成功/失败/等待这类反馈状态，不约束选中这类交互态。

### 3.3.1 列项状态优先级

一个列项可能同时命中多个状态——当前值又被键盘高亮、禁用值落在滚动区里。**底色与字色只取优先级最高的那一个；悬停与键盘焦点是叠加层，不参与优先级、不决定底色。**

| 优先级 | 状态 | 底色 | 文字 | 判定 |
|---|---|---|---|---|
| 1（最高） | 禁用 | 透明 | `component.timepicker.itemDisabledFg` | 超出可选范围，不可点；压掉其余所有状态 |
| 2 | 选中（当前值） | `component.timepicker.itemActiveBg` 主题蓝 | `component.timepicker.itemActiveFg` 白字 | 该列当前生效数值 |
| 3 | 悬停 / 键盘高亮 | `component.timepicker.itemHoverBg` 浅灰 | `component.timepicker.itemFg` | 鼠标移入或 `↑ ↓` 高亮，且未被选中 |
| 4（最低） | 默认 | 透明 | `component.timepicker.itemFg` | 其余数值 |

**叠加层（悬停 / 键盘焦点）**

- 键盘高亮：列项外圈加 `borderWidth.medium`（2px）`color.border.focus` 主色描边，**描边叠加在外，不替换底色与字色**
- 鼠标悬停：优先级 3–4 的项用 `component.timepicker.itemHoverBg` 浅灰底；**优先级 2 的项（当前值）禁止用浅灰底或空心框替换蓝底白字**，只保留外圈描边
- 判定法：当前值被键盘高亮时，底色仍是 `component.timepicker.itemActiveBg`、字仍是 `component.timepicker.itemActiveFg`，外圈可见主色描边；若变成白底 + 只有描边的空心方框，判为违规

**禁止**

- 把焦点态做成空心方框（白底 + 描边）盖掉当前值的蓝底白字
- 让悬停态、焦点态覆盖当前值的底色与字色
- 一个列项套用两个状态的底色（如同时浅灰底 + 蓝底）
- 禁用数值仍显示选中态（禁用优先级最高）

---

## 4. 触发器状态（同输入框）

| 状态 | 视觉 | 判定 |
|---|---|---|
| 默认 | 默认边框 + 白底 + 占位文案 | 未聚焦、无值 |
| 聚焦 | 主色边框 | 获得焦点但未展开 |
| 展开 | 主色边框 + 面板可见 | 点击或键盘打开 |
| 填写 | 默认边框 + 时刻文字 | 有值且面板关闭 |
| 错误 | 危险色边框 + 下方错误文案 | 时刻非法或超范围，边框 + 文案同时出现（L0 原则 6） |
| 禁用 | 浅边框 + 灰底 + 弱化文字 | 无权限或只读 |

**状态优先级**：禁用 > 错误 > 展开 > 聚焦 > 填写 > 默认。

---

## 5. 交互与键盘

| 操作 | 行为 |
|---|---|
| 点击触发器 | 展开 / 收起面板 |
| ↑ / ↓ | 在当前列内加 / 减一个刻度，到边界回卷（23→00、59→00） |
| ← / → | 在 时 / 分 / 秒 三列间切换焦点 |
| Enter / 空格 | 确认当前值并关闭面板 |
| Esc | 关闭面板，**不改动已确认值**（面板内滚动过的值不写入） |
| Tab | 关闭面板，焦点移出 |
| 点击面板外 | 关闭面板，**不改动已确认值** |
| 打开时 | 焦点落在时列、高亮当前值时 |
| 「此刻」 | 点后三列一并写入系统当前时刻，保持面板打开 |

**边界**

- 首次打开且无值时，三列显示 `00:00:00` 但不写入触发器，直到用户确认或点「此刻」
- 设定了可选范围时，超界刻度置禁用、不可滚动选中
- 触发器显示恒为补零两位 `HH:mm:ss`，禁止出现 `9:5:0`

**禁止**

- 面板内滚动即刻写值（必须 Enter 确认才生效，Esc 可回退）
- 用 12 小时制或 AM/PM 列
- 面板嵌在表格行内被裁剪
- 时刻用比例字体，导致对不齐（L0 原则 3）

---

## 6. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 触发器复用 `component.input.*` | 另定一套高度、圆角、边框 |
| 面板挂 `body`，宽度由三列撑开 | 嵌在行内、写死面板宽 |
| 24 小时制、补零两位 | 12 小时制 / AM/PM / `9:5:0` |
| 时刻用等宽字体 | 用 Arial 等比例字体 |
| 当前值主题蓝底 + 白字 | 当前值用浅底、只换文字色或空心框 |
| Esc / 点外部回退未确认值 | 滚动即写值、Esc 关掉仍生效 |
| 所有数值引用令牌 | 硬编码 `56px`、`36px`、`#337BF5` |

---

## 7. 自检清单

- [ ] 触发器是 `<button>`，标签是 `<label>` 且已关联
- [ ] 触发器高度/圆角/边框 = `component.input.*`
- [ ] 时刻字体 = `typography.family.numeric`（含 `tabular-nums`），显示补零两位 `HH:mm:ss`
- [ ] 面板挂 `body`，宽度由三列撑开，未被裁剪
- [ ] 三列顺序 时→分→秒、列间冒号分隔，24 小时制无 AM/PM
- [ ] 列可视高度 = `visibleRows` × `itemHeight`，未写死数值
- [ ] 当前值为主题蓝底 + 白字；悬停/焦点只加描边，未盖成空心框或灰底
- [ ] 列项状态优先级生效：禁用压当前值、当前值压悬停/默认
- [ ] Esc / 点面板外不改动已确认值；Enter 才写入
- [ ] 错误态边框 + 文案同时出现（L0 原则 6）
- [ ] 键盘 ↑↓ / ←→ / Enter / Esc / Tab 行为完整
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · TimePicker v1.0** · 2026-12-09  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
