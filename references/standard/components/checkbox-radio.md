# L2 组件规格 · 复选框与单选框 Checkbox / Radio

> 适用：通用型管理后台中做多项选择（Checkbox）与单项选择（Radio）的控件。  
> 职责：定义 Checkbox / Radio **自身**的结构、状态、尺寸。选中后的联动（批量条、筛选触发）写在 L3 `rules.md`；表格行首的全选复选框也用本规格。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | Checkbox：列表多选、批量勾选、表单多选项；Radio：表单里互斥的单选项 |
| 不适用 | 开关状态（用 Switch，见 `switch.md`）、选项很多（用 Select）、状态展示（用 StatusTag） |
| 组成 | 控件本体（方框 / 圆点）+ 标签文字（可点击区） |
| 变体 | Checkbox：未选 / 选中 / 半选；Radio：未选 / 选中 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<label class="choice">                        ← 用 label 包住，整行可点
  <input type="checkbox" class="choice-input"> ← 真实 input，保留原生可访问性
  <span class="choice-box"></span>            ← 可见方框/圆点，替代原生外观
  <span class="choice-label">选项文字</span>
</label>
```

**硬性结构规则**

- 用真实 `<input type="checkbox|radio">` + `<label>` 包裹，禁止用 `<div>` 模拟选中状态
- 原生 input 视觉隐藏但保留在 DOM 中，保证键盘与读屏可用
- 点击整行 label 都能切换选中，不只点方框
- 同一组 Radio 用相同 `name`，保证互斥；禁止用 JS 手动取消其他项来模拟互斥

---

## 3. 令牌映射表

### 3.1 尺寸与排版

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 控件边长 | 当前无专用令牌，按正文行高自适应，禁止写死 px | — |
| 方框圆角（Checkbox） | `radius.xs` | `4px` |
| 圆点圆角（Radio） | 圆形（`50%`，形状非尺寸令牌） | — |
| 边框宽度 | `borderWidth.thin` | `1px` |
| 标签字号 | `typography.role.controlText` | `13px` |
| 标签色 | `color.text.primary` | `#344054` |
| 控件与文字间距 | `spacing.2` | `8px` |
| 选项之间间距 | `spacing.3` | `12px` |
| 行高 | `typography.lineHeight.base` | `1.5` |

### 3.2 状态配色

| 状态 | 控件背景 | 控件边框 | 标记色 | 判定 |
|---|---|---|---|---|
| 未选 | `color.neutral.0` | `color.border.default` | 无 | 默认态 |
| 悬停 | `color.neutral.0` | `color.border.focus` | 无 | 鼠标移入未选控件 |
| 选中 | `color.brand.500` | `color.brand.500` | `color.neutral.0` | 勾 / 实心圆点 |
| 半选（Checkbox） | `color.brand.500` | `color.brand.500` | `color.neutral.0` | 组内部分选中，用横杠标记 |
| 聚焦 | 沿用当前选中态 | `color.border.focus` | 沿用 | 键盘聚焦，加边框强调 |
| 禁用未选 | `color.neutral.50` | `color.border.subtle` | 无 | 不可操作 |
| 禁用选中 | `color.neutral.100` | `color.border.subtle` | `color.text.muted` | 不可操作但保留选中含义 |
| 错误 | 沿用当前态 | `color.semantic.danger.border` | 沿用 | 校验未通过，配错误文案（L0 原则 6） |

> 选中标记（勾 / 圆点 / 横杠）必须是白 `color.neutral.0` 可见图形，禁止只靠方框填色区分（L0 原则 4）。

---

## 4. 三种 Checkbox 状态（核心）

| 状态 | 图形 | 判定 |
|---|---|---|
| 未选 | 空方框 | 组内 0 项选中 |
| 选中 | 方框内白色勾 | 该项已选 |
| 半选 | 方框内白色横杠 | 用于"全选"控件：组内部分选、部分未选 |

**半选判定**：组内选中数 > 0 且 < 总数 → 全选框显示半选；= 总数 → 显示选中；= 0 → 显示未选。半选态是展示态，点击后按"全选"处理。

---

## 5. 表格行首复选框（复用本规格）

| 规则 | 判定 |
|---|---|
| 表头放全选 Checkbox | 勾选后选中当前页全部行，用半选态反映部分选中 |
| 行首放单选 Checkbox | 每行一个，与行数据关联 |
| 选中行高亮 | 背景用 `color.surface.hover`，禁止换主色大面积铺底（L0 原则 7） |
| 选中态驱动批量条 | 批量条出现规则见 L3 `rules.md` 第 2 节 |
| 跨页选择 | 翻页默认清空选择；如需保留须在批量条提示，禁止静默跨页 |

**禁止**

- 表头全选框显示半选却无法点选
- 选中行用主色实心铺底
- 用 Checkbox 表达"启用/停用"这类开关语义（改用 `switch.md` 的 Switch）

---

## 6. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 真实 input + label 包裹，整行可点 | 用 div 模拟勾选，只能点小方框 |
| 选中态有勾/圆点白色标记 | 只把方框填蓝，没有勾 |
| 半选用横杠，语义区别于选中 | 半选也画勾，用户看不出差别 |
| Radio 用相同 name 互斥 | 用 JS 手动取消其他项 |
| 选中行用浅灰底，不用主色 | 选中行整行刷蓝 |
| 错误态配文案 | 只把边框变红 |

---

## 7. 自检清单

- [ ] 使用真实 `<input type="checkbox|radio">` + `<label>` 包裹
- [ ] 点击标签文字能切换选中
- [ ] 同组 Radio 用相同 `name` 实现互斥
- [ ] 选中标记（勾 / 圆点 / 横杠）为 `color.neutral.0` 可见图形
- [ ] 半选态用横杠，与选中勾可区分
- [ ] 未选/悬停/选中/禁用/错误配色全部引用令牌
- [ ] 聚焦态有 `color.border.focus` 强调
- [ ] 表格选中行用 `color.surface.hover`，未用主色铺底
- [ ] 错误态配错误文案（L0 原则 6）
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Checkbox / Radio v1.0** · 2026-12-07  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
