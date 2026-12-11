# L2 组件规格 · 开关 Switch

> 适用：通用型管理后台中切换"启用/停用""开/关"等即时生效的二元状态。  
> 职责：定义 Switch **自身**的结构、状态、尺寸。切换后触发的业务请求写在 L3 `rules.md`；二元但需二次确认的破坏性操作不用 Switch。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 即时生效的状态切换：启用/停用、开/关、显示/隐藏 |
| 不适用 | 表单里多选/单选（用 Checkbox/Radio）、需二次确认的破坏性操作（用按钮 + Modal 确认） |
| 组成 | 轨道 + 滑块 + 状态文字（可选） |
| 变体 | 一种尺寸、两种状态（开/关） |

> Select / Checkbox 规格里曾提到 Switch"当前未定义"——本规格即为定义，`components/checkbox-radio.md` 的边界说明已同步指向本文件。

---

## 2. 结构解剖（固定 DOM 顺序）

```
<label class="switch-field">
  <button class="switch" role="switch"
          aria-checked="true" aria-label="启用状态">
    <span class="switch-track"></span>
    <span class="switch-thumb"></span>
  </button>
  <span class="switch-text">启用</span>       ← 状态文字，可选
</label>
```

**硬性结构规则**

- 用真实 `<button role="switch">`，禁止用 `<div>` 模拟
- 用 `aria-checked` 表达开/关，禁止只靠滑块位置（读屏无法感知）
- 必须有 `aria-label` 或关联的可见文字标签，禁止无标签的裸开关
- 状态文字（"启用/停用"）是可选辅助，但开关语义不能只靠文字，图形状态必须在
- 整行 label 可点击切换

---

## 3. 令牌映射表

### 3.1 尺寸

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 轨道高度 | `spacing.5` | `20px` |
| 轨道宽度 | `spacing.6` + `spacing.5` 相加（形状尺寸由间距阶组合，不写裸值） | `24px + 20px` |
| 滑块直径 | `spacing.4` | `16px` |
| 轨道圆角 | 胶囊形（轨道高度的一半，形状非尺寸令牌） | — |
| 滑块圆角 | 圆形（`50%`，形状非尺寸令牌） | — |
| 滑块与轨道边距 | `spacing.1` | `4px` |
| 状态文字字号 | `typography.role.controlText` | `13px` |
| 文字与开关间距 | `spacing.2` | `8px` |

> 尺寸全部由间距阶（4px 基数）组合得出，没有单独造尺寸令牌。

### 3.2 状态配色

| 状态 | 轨道背景 | 滑块 | 判定 |
|---|---|---|---|
| 开 | `color.brand.500` | `color.neutral.0` | `aria-checked="true"` |
| 关 | `color.border.default` | `color.neutral.0` | `aria-checked="false"` |
| 悬停 | 沿用当前态轨道色 | `color.neutral.0` | 鼠标移入，可加轻微视觉反馈但不换主色 |
| 聚焦 | 沿用当前态 + `color.border.focus` 外圈 | `color.neutral.0` | 键盘聚焦，加焦点环 |
| 禁用开 | `color.neutral.100` | `color.neutral.50` | 不可操作，保留"开"的位置语义 |
| 禁用关 | `color.neutral.50` | `color.neutral.0` | 不可操作 |

> 开态用主色是主色克制允许的关键状态用法（L0 原则 7）；关态用中性边框色，不用第二颜色。

---

## 4. 两种状态（核心）

| 状态 | 滑块位置 | 轨道色 | 语义 |
|---|---|---|---|
| 开 | 右侧 | `color.brand.500` | 功能启用 |
| 关 | 左侧 | `color.border.default` | 功能停用 |

**判定**：开/关必须同时靠**滑块位置 + 轨道颜色 + `aria-checked`** 三者表达，禁止只靠颜色（L0 原则 4）。

---

## 5. 交互规则

| 操作 | 行为 |
|---|---|
| 点击开关 | 切换状态，滑块滑动到对应侧，时长 `motion.duration.fast` |
| 键盘空格 / Enter | 切换状态（button 原生行为） |
| 焦点 | Tab 可聚焦，聚焦时显示焦点环 |
| 状态文字 | 随开关更新（开→"启用"，关→"停用"） |

**禁止**

- 切换后需二次确认的破坏性操作也用 Switch（改用按钮 + Modal）
- 只靠颜色区分开/关，滑块位置不变
- 无 `aria-label` 或可见标签的裸开关
- 禁用态用 `opacity` 虚化（对比度不可控，同 button 规则）
- 用第二颜色（如绿色）表达"开"——全系统主色唯一

---

## 6. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| `<button role="switch">` + `aria-checked` | 用 div 模拟开关 |
| 开=主色 + 滑块在右 + aria-checked | 只靠颜色，滑块不动 |
| 有 aria-label 或可见标签 | 裸开关无标签 |
| 尺寸由 spacing 阶组合 | 硬编码 `40px`、`20px` |
| 禁用用中性色，不用 opacity | opacity 虚化 |
| 破坏性操作用按钮+确认 | 删除也用 Switch |

---

## 7. 自检清单

- [ ] 用 `<button role="switch">` + `aria-checked`，未用 div
- [ ] 有 `aria-label` 或关联可见标签
- [ ] 开/关靠滑块位置 + 轨道色 + `aria-checked` 三者表达
- [ ] 开态轨道 = `color.brand.500`，关态 = `color.border.default`
- [ ] 尺寸由 `spacing.4/5/6/1` 组合，未写裸值
- [ ] 键盘空格/Enter 可切换，聚焦有焦点环
- [ ] 禁用态用中性色，未用 opacity
- [ ] 状态文字随开关更新
- [ ] 未用于需二次确认的破坏性操作
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Switch v1.0** · 2026-12-07  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
