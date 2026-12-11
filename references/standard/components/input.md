# L2 组件规格 · 输入框 Input

> 适用：通用型管理后台中采集单行文本的输入控件。  
> 职责：定义输入框**自身**的结构、状态、尺寸。表单校验时机、错误反馈联动写在 L3 `rules.md`；多行文本用文本域，不在本规格范围。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 单行文本录入：名称、编号、手机号、搜索关键词等 |
| 不适用 | 多行文本（文本域）、数值增减（数字输入）、选项选择（下拉/复选）、只读展示 |
| 组成 | 标签 + 输入容器 + 占位提示（可选）+ 前缀/后缀（可选） |
| 变体 | 无形状变体，全系统一种高度、一种圆角，靠状态区分 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="field">
  <label class="field-label">字段名</label>        ← 标签，必填
  <div class="input input--{state}">              ← 输入容器，边框由它承担
    <span class="input-prefix"></span>             ← 前缀图标/文字，可选
    <input class="input-control" placeholder="" /> ← 真实输入，必填
    <span class="input-suffix"></span>             ← 后缀图标/清除，可选
  </div>
  <p class="field-help">辅助说明</p>               ← 帮助/错误信息，可选
</div>
```

**硬性结构规则**

- 标签用真实 `<label>` 且与输入框 `for`/`id` 关联，禁止用 `<div>` 冒充
- 提示文案（placeholder）只作示例，**禁止承载必填说明或格式要求**——那些写进 `field-help`
- 前缀/后缀是装饰，删除后输入功能必须完整
- 错误文案用真实文本节点，禁止只在边框变红而不给文字

---

## 3. 令牌映射表

### 3.1 容器

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 高度 | `component.input.height` | `36px` |
| 左右内边距 | `component.input.paddingX` | `12px` |
| 圆角 | `component.input.radius` | `5px` |
| 默认边框 | `component.input.border` | `#DFE4EB` |
| 边框宽度 | `borderWidth.thin` | `1px` |
| 背景 | `color.neutral.0` | `#FFFFFF` |

### 3.2 内容

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 输入文字色 | `color.text.primary` | `#344054` |
| 输入字号 | `typography.role.controlText` | `13px` |
| 占位提示色 | `color.text.muted` | `#5B6B81` |
| 标签字号 | `typography.role.formLabel` | `14px` |
| 标签色 | `color.text.secondary` | `#667085` |
| 标签/容器间距 | `spacing.1` | `4px` |
| 字段间距 | `spacing.formGap` | `16px 20px` |
| 行高 | `typography.lineHeight.base` | `1.5` |

### 3.3 状态色

| 状态 | 边框令牌 | 解析值 |
|---|---|---|
| 默认 | `component.input.border` | `#DFE4EB` |
| 聚焦 | `component.input.focusBorder` | `#337BF5` |
| 错误 | `color.semantic.danger.border` | `#F2CCCC` |
| 禁用 | `color.border.subtle` | `#E9EDF2` |

---

## 4. 五种状态（核心）

| 状态 | 视觉 | 交互 | 判定 |
|---|---|---|---|
| 默认 | 默认边框 + 白底 | 可输入 | 未聚焦、无错误 |
| 聚焦 | 主色边框 | 可输入 | 获得焦点。**禁止只靠边框变深，必须换主色** |
| 填写 | 默认边框 + 正文色文字 | 可输入 | 有值且未聚焦 |
| 错误 | 危险色边框 + 下方错误文案 | 可输入 | 校验未通过。**边框 + 文案必须同时出现** |
| 禁用 | 浅边框 + 灰底 | 不可输入、不响应 focus | 只读或无权限 |

**状态优先级**：禁用 > 错误 > 聚焦 > 填写 > 默认。同时命中多个状态时，按此顺序取第一个。

---

## 5. 尺寸与排版约束

| 约束 | 判定 |
|---|---|
| 高度写死 | `36px`，禁止用 padding 撑出不同高度 |
| 宽度自适应 | 宽度由容器/栅格决定，输入框自身设 `width:100%` |
| 单行不换行 | 输入文本单行显示，超出横向滚动，禁止撑高 |
| 文字左对齐 | 除数值列特殊场景外，输入文字一律左对齐 |
| 标签位置 | 默认标签在上；行内搜索场景可省略标签，但必须有 `aria-label` |

---

## 6. 与表格的关系

表格内的行内编辑使用同一套输入框令牌，**唯一差异**是高度可降一档以贴合行高——但令牌未定义行内变体，因此默认沿用 `36px`，不自行缩高。若确需行内紧凑版，先补令牌再实现，禁止直接写裸值。

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 用真实 `<label>` 关联输入框 | 用 `<div>` 当标签，或只靠 placeholder 说明字段 |
| 聚焦边框换主色 | 聚焦只把灰边框调深一点 |
| 错误时边框 + 文案同时出现 | 只把边框变红不解释原因 |
| 所有尺寸/颜色引用令牌 | 硬编码 `36px`、`#DFE4EB` |
| placeholder 只放示例值 | placeholder 里写"必填，手机格式" |
| 禁用态不响应聚焦 | 禁用框还能点进去输入 |

---

## 8. 自检清单

- [ ] 标签是 `<label>` 且与输入框 `for`/`id` 关联
- [ ] 高度 = `component.input.height`，未用 padding 撑高
- [ ] 默认/聚焦/错误/禁用四态边框令牌正确，聚焦换主色
- [ ] 错误态有边框 + 文案，文案是文本节点
- [ ] 字号走 `typography.role.controlText`，标签走 `formLabel`
- [ ] placeholder 只作示例，未承载必填或格式要求
- [ ] 无标签时有 `aria-label`
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Input v1.0** · 2026-12-04  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
