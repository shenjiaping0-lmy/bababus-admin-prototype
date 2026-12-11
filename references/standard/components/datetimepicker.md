# L2 组件规格 · 日期时间选择 DateTimePicker

> 适用：通用型管理后台中同时选择日期与时分秒（单时刻）的控件。  
> 职责：定义 DateTimePicker **自身**的结构、组合规则、边界。日历格与状态优先级复用 `datepicker.md`，时间列与状态优先级复用 `timepicker.md`，本文件只定义"日期 + 时间如何拼成一个面板与一个值"，不重复定义两者内部。选完后的业务联动写在 L3 `rules.md`。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 选一个带时刻的时间点：发布时间、生效时间、预约时点、日志检索起点 |
| 不适用 | 只选日期（用 DatePicker）、只选时刻（用 TimePicker）、日期时间**区间**（用两个 DateTimePicker 起止搭配）、纯展示（用普通文本） |
| 组成 | 标签 + 触发器（复用输入框）+ 一体面板（左日历 + 右时间列）+ 底部快捷区（可选） |
| 变体 | 单时刻；日期精确到日、时间精确到秒、24 小时制 |
| 分工 | 日期部分（`datepicker.md` 第 3.3 / 3.3.1 节）+ 时间部分（`timepicker.md` 第 3.2 / 3.3 / 3.3.1 节）+ 本文件的组合层 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="field">
  <label class="field-label">字段名</label>              ← 标签，必填
  <button class="datetime-trigger">                      ← 单触发器，复用输入框外观
    <span class="datetime-value">2026-12-09 14:30:00</span>
    <span class="datetime-icon"></span>                  ← 日历图标，语义全系统唯一
  </button>
  <div class="datetime-panel" role="dialog">             ← 一体面板，挂 body 下
    <div class="datetime-part datetime-date">            ← 左：日历（结构同 datepicker.md 第 2 节）
      <div class="date-grid" role="grid">…</div>
    </div>
    <span class="datetime-divider"></span>                ← 竖向分隔线
    <div class="datetime-part datetime-time">            ← 右：时间（结构同 timepicker.md 第 2 节）
      <div class="time-columns">…时:分:秒…</div>
    </div>
    <div class="datetime-shortcuts">此刻 / 确定 / 清除</div> ← 快捷区，可选
  </div>
</div>
```

**硬性结构规则**

- 触发器用 `<button>`、标签用 `<label>` 并关联；禁止 `<div>` 冒充
- **只有一个触发器、一个面板**；禁止把日期和时间拆成两个触发器、或左右各挂一份面板
- 面板挂 `body` 下，禁止嵌在表格行/卡片内被裁剪
- 面板固定左右两区：左日历、右时间，中间一条竖向分隔线；禁止上下堆叠或分区互换
- 日历格用 `role="grid"` / `role="gridcell"`，时间列用 `role="listbox"` / `role="option"`
- 触发器显示格式 `YYYY-MM-DD HH:mm:ss`，用等宽字体、补零两位
- 面板宽度由左右两区内容撑开，禁止写死；触发器宽度由容器决定，**查询区是例外——槽位在 `filter-bar.md` 的 `dateControlWidth` 定宽 240px**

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
| 显示格式 | `component.datetimepicker.triggerFormat` | `YYYY-MM-DD HH:mm:ss` |

### 3.2 面板（组合层）

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 背景 | `component.datetimepicker.panelBg` | `#FFFFFF` |
| 边框 | `component.datetimepicker.panelBorder` | `1px #DFE4EB` |
| 圆角 | `component.datetimepicker.panelRadius` | `5px` |
| 阴影 | `component.datetimepicker.panelShadow` | `0 4px 16px #1a2d451f` |
| 内边距 | `component.datetimepicker.panelPadding` | `12px` |
| 左右区间距 | `component.datetimepicker.panelGap` | `16px` |
| 竖向分隔线 | `component.datetimepicker.divider` | `1px #EDF0F5` |
| 动画时长 | `component.datetimepicker.transition` | `150ms` |

### 3.3 两区内部（复用，不重复定义）

| 分区 | 复用来源 | 取值含 |
|---|---|---|
| 左：日历面板 | `datepicker.md` 第 3.2 节 | 背景、边框、圆角、阴影、动画（面板容器改用本文件 3.2 的一体面板，日历自身不再单独带边框阴影） |
| 左：日历格状态 | `datepicker.md` 第 3.3 / 3.3.1 节 | 普通 / 今日 / 悬停 / 选中蓝底白字 / 禁用 与优先级、叠加描边 |
| 右：时间列 | `timepicker.md` 第 3.2 节 | 列宽、列间距、行高、可视行数、冒号色 |
| 右：列项状态 | `timepicker.md` 第 3.3 / 3.3.1 节 | 默认 / 悬停 / 选中蓝底白字 / 禁用 与优先级、叠加描边 |

> **两区选中态必须一致**：日期选中日与时间当前值都用 `color.brand.500` 主题蓝底 + `color.neutral.0` 白字。禁止一处蓝底白字、另一处浅底或只换文字色。

---

## 4. 组合规则

| 规则 | 判定 |
|---|---|
| 值结构 | 一个日期 + 一个时刻，合成 `YYYY-MM-DD HH:mm:ss` 一个字符串值 |
| 独立选中 | 日期与时间各自选、互不影响：在日历点日期只改日期、在时间列滚动只改时刻 |
| 日期先选默认时刻 | 只选了日期、从未动过时间列时，时刻取 `00:00:00` |
| 时间先选默认日期 | 面板默认落在系统当天；时间先动、日期未点，日期取系统当天 |
| 实时反映 | 两区内的改动实时更新触发器的显示，让用户看到当前组合值 |
| 确认才生效 | Enter 或点「确定」才把面板值写入控件；Esc / 点面板外关闭并**回退到打开前的值** |
| 快捷「此刻」 | 一并把日期和时间写成系统当前时刻，保持面板打开 |
| 快捷「清除」 | 清空整个值，触发器回占位文案；用文字按钮（见 `button.md` text 类型） |
| 禁用日期/时刻 | 超出可选范围的日期格或刻度置禁用，不可选中；禁用态在各自分区按优先级表压掉其余状态 |

---

## 5. 触发器状态（同输入框）

| 状态 | 视觉 | 判定 |
|---|---|---|
| 默认 | 默认边框 + 白底 + 占位文案 | 未聚焦、无值 |
| 聚焦 | 主色边框 | 获得焦点但未展开 |
| 展开 | 主色边框 + 面板可见 | 点击或键盘打开 |
| 填写 | 默认边框 + 日期时间文字 | 有值且面板关闭 |
| 错误 | 危险色边框 + 下方错误文案 | 日期时间非法或超范围，边框 + 文案同时出现（L0 原则 6） |
| 禁用 | 浅边框 + 灰底 + 弱化文字 | 无权限或只读 |

**状态优先级**：禁用 > 错误 > 展开 > 聚焦 > 填写 > 默认。

---

## 6. 交互与键盘

| 操作 | 行为 |
|---|---|
| 点击触发器 | 展开 / 收起面板 |
| 日历 ← → ↑ ↓ | 在日期格间移动焦点（同 `datepicker.md` 第 5 节） |
| 时间 ↑ ↓ | 在当前时间列内加减刻度，到边界回卷（同 `timepicker.md` 第 5 节） |
| Tab / Shift+Tab | 在「日历区 ↔ 时间区 ↔ 快捷区」之间切换焦点 |
| Enter | 确认当前组合值并关闭面板 |
| Esc | 关闭面板，**不改动已确认值** |
| 点击面板外 | 关闭面板，**不改动已确认值** |
| 打开时 | 有值则分别落在已选日期与已选时刻；无值则落系统当天 + `00:00:00` |

**禁止**

- 日期和时间拆成两个触发器或两块面板
- 面板内滚动即写值、Esc 仍生效
- 一处选中蓝底白字、另一处浅底或只换文字色
- 面板嵌在表格行内被裁剪
- 值用比例字体或未补零

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 一个触发器、一体面板 | 拆成 DatePicker + TimePicker 两个控件 |
| 左日历右时间、中间分隔线 | 上下堆叠或分区互换 |
| 日历复用 datepicker、时间复用 timepicker | 在本文重定义两套内部状态 |
| 两区选中态都蓝底白字 | 一处蓝底白字、一处浅底 |
| Enter / 确定才写入、Esc 回退 | 滚动即写值、Esc 关掉仍生效 |
| 值用等宽字体、补零两位 | 比例字体、`9:5:0` 未补零 |
| 所有数值引用令牌 | 硬编码 `240px`、`#EDF0F5` |

---

## 8. 自检清单

- [ ] 触发器是 `<button>`，标签是 `<label>` 且已关联，值为单个 `YYYY-MM-DD HH:mm:ss`
- [ ] 触发器高度/圆角/边框 = `component.input.*`，值用 `typography.family.numeric` 且补零两位
- [ ] 面板只有一个、挂 `body`、未被裁剪；内部左日历右时间、中间分隔线
- [ ] 日历格状态与优先级 = `datepicker.md` 3.3 / 3.3.1
- [ ] 时间列状态与优先级 = `timepicker.md` 3.3 / 3.3.1
- [ ] 两区选中态同为蓝底白字，未被悬停/焦点盖成空心框或灰底
- [ ] 日期与时间各自独立选中，未选的部分按规则取默认（时刻 `00:00:00` / 日期系统当天）
- [ ] Enter / 确定才写入；Esc / 点面板外回退到打开前的值
- [ ] 「此刻 / 清除」为文字按钮，清除后触发器回占位
- [ ] 错误态边框 + 文案同时出现（L0 原则 6）
- [ ] 键盘方向键 / Tab 切区 / Enter / Esc 行为完整
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · DateTimePicker v1.0** · 2026-12-09  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 复用：`datepicker.md` + `timepicker.md` · 联动规则：`rules.md`
