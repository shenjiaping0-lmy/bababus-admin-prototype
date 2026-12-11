# L2 组件规格 · 下拉选择 Select

> 适用：通用型管理后台中从预设选项里选一项或多项的控件。  
> 职责：定义 Select **自身**的结构、状态、面板行为。选中后的业务联动（如触发筛选查询）写在 L3 `rules.md`；选项数据不在本规格范围。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 从预设选项中选一项（单选）或多项（多选）：所属部门、状态筛选、负责人 |
| 不适用 | 选项 ≤ 4 个且需一眼看全（用 Checkbox/Radio，见 `checkbox-radio.md`）、状态展示（用 StatusTag）、自由输入（用 Input） |
| 组成 | 标签 + 触发器 + 下拉面板（挂 `body`）+ 选项列表 |
| 变体 | 单选 / 多选（带已选标签）；可带搜索框 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="field">
  <label class="field-label">字段名</label>          ← 标签，必填
  <button class="select-trigger" aria-haspopup="listbox">  ← 触发器，复用输入框外观
    <span class="select-value">已选项</span>
    <span class="select-arrow"></span>               ← 箭头，语义全系统唯一
  </button>
  <div class="select-panel" role="listbox">          ← 面板，挂 body 下
    <div class="select-option" role="option">选项</div>
  </div>
  <p class="field-help">辅助说明</p>                 ← 帮助/错误信息，可选
</div>
```

**硬性结构规则**

- 触发器用真实 `<button>`，禁止用 `<div>` 冒充；标签用 `<label>` 与触发器关联
- 面板必须挂在 `body` 下，禁止嵌在表格行/卡片内（避免 `overflow:hidden` 裁剪，同 `table.md`「更多」菜单的处理）
- 选项用 `role="option"`，当前项用 `aria-selected`，选中态必须有勾/圆点标记、不只靠背景色
- 面板宽度 = 触发器宽度（100%），禁止单独定宽
- 触发器宽度由容器决定；**查询区是例外——触发器槽位在 `filter-bar.md` 定宽 200px**（面板仍 = 触发器宽度）
- 有搜索框时，搜索输入复用 `component.input.*`，禁止另写一套尺寸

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
| 已选文字色 | `color.text.primary` | `#344054` |
| 未选占位色 | `color.text.muted` | `#5B6B81` |
| 文字字号 | `typography.role.controlText` | `13px` |
| 标签字号 | `typography.role.formLabel` | `14px` |
| 标签色 | `color.text.secondary` | `#667085` |

### 3.2 面板

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 背景 | `color.neutral.0` | `#FFFFFF` |
| 边框 | `color.border.default` | `#DFE4EB` |
| 边框宽度 | `borderWidth.thin` | `1px` |
| 圆角 | `radius.sm` | `5px` |
| 阴影 | `shadow.toast` | `0 3px 15px #2233440a` |
| 选项高度 | `component.input.height` | `36px` |
| 面板最大高度 | 当前无专用令牌，按可视区自适应、超出滚动，不写死数值 | — |
| 动画时长 | `motion.duration.fast` | `150ms` |

### 3.3 选项状态

| 状态 | 背景令牌 | 文字令牌 | 判定 |
|---|---|---|---|
| 默认 | 透明 | `color.text.primary` | 未选中、未悬停 |
| 悬停 | `color.surface.hover` | `color.text.primary` | 鼠标移入或键盘高亮 |
| 选中 | `color.semantic.info.bg` | `color.brand.500` + `typography.weight.semibold` | 当前已选，必须有勾/圆点标记，不只靠浅底 |
| 禁用 | `color.neutral.0` | `color.text.muted` | 不可选，不响应悬停 |
| 无匹配项 | 透明 | `color.text.muted` + `typography.role.caption` | 搜索无结果时显示占位文案 |

### 3.3.1 选项状态优先级

一个选项可能同时命中多个状态——已选项被 `↑ ↓` 高亮（打开面板时默认高亮当前已选项）、禁用项落在搜索结果里。**底色与字色只取优先级最高的那一个；键盘高亮是叠加层，不参与优先级、不决定底色。**

| 优先级 | 状态 | 底色 | 文字 | 判定 |
|---|---|---|---|---|
| 1（最高） | 禁用 | `color.neutral.0` | `color.text.muted` | 不可选，不响应悬停；压掉其余所有状态 |
| 2 | 选中 | `color.semantic.info.bg` 浅蓝 | `color.brand.500` + `typography.weight.semibold` + 勾/圆点 | 当前已选项 |
| 3 | 悬停 / 键盘高亮 | `color.surface.hover` 浅灰 | `color.text.primary` | 鼠标移入或 `↑ ↓` 高亮，且未被选中 |
| 4（最低） | 默认 / 无匹配 | 透明 | `color.text.primary` / `color.text.muted` | 其余选项 |

**叠加层（键盘高亮）**

- `↑ ↓` 移动高亮：高亮项外圈加 `borderWidth.medium`（2px）`color.border.focus` 主色描边，**描边叠加在外，不替换底色与字色**
- 高亮到已选项时，该项**保持** `color.semantic.info.bg` 浅蓝底 + `color.brand.500` 主色字 + 勾/圆点，只多一圈描边；**禁止用浅灰底盖掉浅蓝底或丢掉勾/圆点**
- 判定法：已选项被键盘高亮时，底色仍是 `color.semantic.info.bg`（#EDF5FF）、字仍是 `color.brand.500`（#337BF5）且勾/圆点在，外圈可见主色描边；若变成浅灰底或勾消失，判为违规

**禁止**

- 让键盘高亮、悬停、禁用覆盖已选项的浅蓝底与勾/圆点标记
- 一个选项套用两个状态的底色（如同时浅灰底 + 浅蓝底）
- 已选项被高亮时丢掉勾/圆点，只靠底色区分

---

## 4. 五种状态（触发器）

| 状态 | 视觉 | 判定 |
|---|---|---|
| 默认 | 默认边框 + 白底 + 占位文案 | 未聚焦、无选中、无错误 |
| 聚焦 | 主色边框 | 获得焦点但未展开 |
| 展开 | 主色边框 + 面板可见 + 箭头翻转 | 点击触发器或键盘打开 |
| 填写 | 默认边框 + 已选文字 | 有值且面板关闭 |
| 错误 | 危险色边框 + 下方错误文案 | 校验未通过，边框 + 文案同时出现（L0 原则 6） |
| 禁用 | 浅边框 + 灰底 + 弱化文字 | 无权限或只读，不响应点击 |

**状态优先级**：禁用 > 错误 > 展开 > 聚焦 > 填写 > 默认。

---

## 5. 单选 / 多选 / 搜索

| 模式 | 规则 |
|---|---|
| 单选 | 选中后立即关闭面板；触发器显示选中项文字 |
| 多选 | 选中后面板保持打开；触发器内显示已选标签，标签背景 `color.semantic.info.bg`、文字 `color.brand.500`、圆角 `radius.xs`、间距 `spacing.1` |
| 多选标签 | 每个标签带删除入口；删除标签 ≠ 清空整个选择 |
| 清空 | 多选有「清空」入口，一次性清除全部已选，用文字按钮（见 `button.md` text 类型） |
| 搜索 | 搜索框在面板顶部，复用 `component.input.*`；过滤后匹配项高亮，无结果显示「无匹配项」，不显示空面板 |
| 值域 | 选项来自数据，禁止把自由输入的文本当成选项塞进列表 |

---

## 6. 交互与键盘

| 操作 | 行为 |
|---|---|
| 点击触发器 | 展开 / 收起面板 |
| ↑ / ↓ | 在选项间移动高亮，不立即选中 |
| Enter / 空格 | 选中当前高亮选项 |
| Esc | 关闭面板，不改动已选值 |
| Tab | 关闭面板，焦点移出 |
| 点击面板外 | 关闭面板，不改动已选值 |
| 打开时 | 高亮当前已选项；无已选则高亮第一项 |

**禁止**

- 展开时遮住触发器自身
- 选中项只靠浅底色区分，没有勾/圆点或文字标记
- 面板嵌在表格行内被裁剪
- 多选标签换行撑高触发器（触发器高度固定 `component.input.height`，超出横向滚动）

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 触发器复用 `component.input.*` | 另定一套高度、圆角、边框 |
| 面板挂 `body`，宽度跟随触发器 | 嵌在行内、单独定宽 |
| 选中项有勾/圆点 + 文字 | 只把背景染浅蓝 |
| 多选标签可单个删除 | 删一个标签就清空全部 |
| 选项多时提供搜索 | 50 项列表让用户慢慢翻 |
| 所有数值引用令牌 | 硬编码 `36px`、`#DFE4EB` |

---

## 8. 自检清单

- [ ] 触发器是 `<button>`，标签是 `<label>` 且已关联
- [ ] 触发器高度/圆角/边框 = `component.input.*`
- [ ] 面板挂 `body`，宽度 = 触发器宽度，未被父容器裁剪
- [ ] 选项有勾/圆点标记，未只靠颜色区分
- [ ] 选中态用 `color.semantic.info.bg` + `color.brand.500`
- [ ] 选项状态优先级生效：已选项被键盘高亮时仍是浅蓝底 + 主色字 + 勾，未被浅灰底盖掉
- [ ] 错误态边框 + 文案同时出现（L0 原则 6）
- [ ] 多选标签可单个删除，另有「清空」入口
- [ ] 搜索无结果显示「无匹配项」占位，不留空面板
- [ ] 键盘 ↑↓ / Enter / Esc / Tab 行为完整
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Select v1.1** · 2026-12-09（第 3.3.1 节新增选项状态优先级）  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
