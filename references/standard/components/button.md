# L2 组件规格 · 按钮 Button

> 适用：通用型管理后台中所有操作按钮。  
> 职责：定义按钮**自身**的类型、尺寸、状态、图标规则。按钮与弹窗、批量条的联动写在 L3 `rules.md`。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 触发一个明确操作（提交、查询、取消、删除） |
| 不适用 | 导航跳转（用链接）、状态展示（用 StatusTag）、筛选切换（用筛选控件） |
| 组成 | 文案 + 可选图标（图标在文案左侧） |
| 分类 | 两个正交维度：**形态**（solid / outline / text）× **语义**（brand / neutral / danger），共 8 个可用组合 |

---

## 2. 分类矩阵（核心）

按钮**不是一堆并列的类型**，而是两个正交维度的组合。选按钮时先定语义（这个操作是什么性质），再定形态（这个区域需要多重的视觉分量）。

### 2.1 语义维度（3 种）

| 语义 | 用于 | 判定 |
|---|---|---|
| **brand** | 主操作：本区域最想让用户点的那一个 | 提交、查询、新增、保存 |
| **neutral** | 中性操作：可做可不做、退出类 | 取消、返回、重置、导出、复制 |
| **danger** | 破坏性操作 | 删除、清空、停用、驳回 |

> 语义**只有这三种**，禁止新增 success / warning / info 按钮语义——后台里"成功"是操作结果而非操作性质，warning / info 会与状态标签撞色、破坏 L0 原则 4「反馈状态不靠颜色」的识别体系。

### 2.2 形态维度（3 种）

| 形态 | 视觉 | 用于 |
|---|---|---|
| **solid** 实心 | 色底 + 白字 | 区域内唯一的主操作、危险确认 |
| **outline** 线框 | 语义浅底 + 语义浅边 + 语义深字（neutral 为白底灰边深灰字） | 次要操作，需要明确边界但不抢主操作 |
| **text** 文字 | 无底无边框，只有语义色文字 | 操作密集区（表格行、工具栏） |

### 2.3 组合矩阵（8 个可用组合）

| | **brand** 主操作 | **neutral** 中性 | **danger** 危险 |
|---|---|---|---|
| **solid** 实心 | ✅ 页面主操作、弹窗主操作<br>`primaryBg` + `primaryFg` | ❌ **不做** | ✅ 危险确认<br>`dangerBg` + `dangerFg` |
| **outline** 线框 | ✅ 次要操作（需边界）<br>浅蓝底 + 浅蓝边 + 主色蓝字 | ✅ 取消 / 返回 / 重置<br>白底 + 灰边 + 深灰字 | ✅ 行内删除<br>浅红底 + 浅红边 + 红字 |
| **text** 文字 | ✅ 行内主操作**默认形态**<br>`color.brand.500` | ✅ 行内次级操作<br>`textNeutralFg` | ✅ 行内危险操作<br>`dangerTextFg` |

**neutral 实心为什么不做**：灰色实心按钮视觉分量重却不传达任何语义，会和真正的 solid 主按钮争抢注意力，属于"靠颜色深浅区分主次"的反面做法。取消类操作一律用 neutral outline。

### 2.4 硬性规则

- **每个操作区域内最多 1 个 solid brand**（`component.button.$rule`）。操作区域 = 页面主内容区 / 单个弹窗 / 表格单行，三者各自独立计算。这是**上限**不是"必须有"——表格行默认不放实心，由需求指定才出现（见 `components/table.md` 原则 T1）
- 同一区域内多出来的主操作降为 brand outline 或 brand text
- 危险操作**优先用 text / outline**（表格行内、工具栏）；只有**二次确认弹窗**里才用 solid danger（更醒目、防误点，见 `components/modal.md`）
- solid 按钮禁止加描边、渐变、阴影装饰（L0 禁止项 3）
- solid brand 只能用 `color.brand.500`，禁止换其他蓝色
- brand outline 的文字与图标一律用 `component.button.outlineBrandFg`（= `color.brand.500`，`#337BF5` 主色），浅蓝底上的文字同样用主色，靠底色与边框形成层次
- danger 三形态的文字与边框一律用 `color.semantic.danger.solid`（`#D03027`），**禁止用 `semantic.danger.fg`（`#ED6767`）当按钮文字色**
- danger 按钮触发的操作必须二次确认（见 L3 `rules.md`）
- 尺寸三形态统一，禁止为某个语义或形态单独改高度、圆角、字号

---

## 3. 令牌映射表

### 3.1 尺寸与文字（全部组合共用）

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 高度 | `component.button.height` | `36px` |
| 圆角 | `component.button.radius` | `5px` |
| 字号 | `typography.role.controlText` | `13px` |
| 字重 | `typography.weight.medium` | `500` |
| 水平内边距 | `spacing.3` | `12px` |
| 图标间距 | `spacing.1` | `4px` |

> 尺寸由形态与语义共用，**只有配色不同**。禁止为某个组合单独改尺寸。

### 3.2 solid 实心

| 语义 | 底色 | 文字 | 悬停底 |
|---|---|---|---|
| brand | `component.button.primaryBg`（`#337BF5`） | `component.button.primaryFg`（白） | `component.button.primaryHoverBg`（`#2D6CD8`） |
| danger | `component.button.dangerBg`（`#D03027`） | `component.button.dangerFg`（白） | 沿用 `dangerBg`，不加装饰 |

### 3.3 outline 线框

| 语义 | 底色 | 边框 | 文字 | 悬停 |
|---|---|---|---|---|
| brand | `component.button.outlineBrandBg`（`#EBF2FE`） | `component.button.outlineBrandBorder`（`#ADCAFB`） | `component.button.outlineBrandFg`（`#337BF5`） | 换底色 `component.button.outlineBrandHoverBg`（`#D6E5FD`） |
| neutral | `component.button.outlineBg`（白） | `component.button.outlineBorder`（`#DFE4EB`） | `color.text.primary` | 换底色 `component.button.outlineHoverBg`（`#F7F9FC`） |
| danger | `component.button.dangerOutlineBg`（`#FEF0F0`） | `component.button.dangerOutlineBorder`（`#F2CCCC`） | `component.button.dangerTextFg`（`#D03027`） | **加深边框** `component.button.dangerOutlineHoverBorder`（`#E3A5A5`），底色不变 |

> 线框边框宽度统一 `borderWidth.thin`（1px）。outline 悬停**只做同色系加深，不加阴影、不换语义色**。

**三种语义的 outline 是三套配色，不是一套**：

- **brand**：浅蓝底 + 浅蓝边 + 主色蓝字（`brand.50` / `brand.200` / `brand.500`），与 solid brand 拉开层次但仍带品牌色
- **neutral**：白底 + 灰边 + 深灰字，视觉最轻，用于取消 / 返回 / 重置
- **danger**：浅红底 + 浅红边 + 红字，与 brand outline 结构完全对称，只是换成红色系

**danger outline 悬停为什么加深边框而不是底色**：悬停只加深边框（`#F2CCCC` → `#E3A5A5`），底色与文字色保持不变。这是**唯一**悬停不改底色的 outline 组合。

### 3.4 text 文字

| 语义 | 底色 | 边框 | 文字 |
|---|---|---|---|
| brand | 透明 | 无 | `color.brand.500`（`#337BF5`） |
| neutral | 透明 | 无 | `component.button.textNeutralFg`（`#344054`） |
| danger | 透明 | 无 | `component.button.dangerTextFg`（`#D03027`） |

> text 形态悬停**不换底色**，只做按压反馈——加底色会变成 outline，破坏形态区分。

### 3.5 禁用态（全部组合统一）

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 底色 | `component.button.disabledBg` | `#F7F9FC` |
| 文字 | `component.button.disabledFg` | `#5B6B81` |
| 边框 | 无 | — |

> 禁用态**不区分语义**——禁用的删除按钮和禁用的提交按钮长得一样，避免"看起来还能点"。text 形态禁用时底色仍为透明，只换文字色。

---

## 4. 状态（与形态/语义正交）

状态是**第三个维度**，叠加在任意形态 × 语义组合上。

| 状态 | 视觉 | 令牌 |
|---|---|---|
| 默认 | 按形态 × 语义取色 | 见第 3 节 |
| 悬停 | solid brand 底色加深一档；outline brand / neutral 换悬停底色；outline danger 加深边框；text 与 solid danger 不加装饰 | solid brand 用 `component.button.primaryHoverBg`；outline brand 用 `outlineBrandHoverBg`；outline neutral 用 `outlineHoverBg`；outline danger 用 `dangerOutlineHoverBorder`；text / solid danger 只做按压反馈 |
| 按下 | 同悬停，不另加深 | 沿用对应悬停令牌，禁止自造色 |
| 禁用 | 灰底灰字无边框，**不区分语义** | `component.button.disabledBg` + `component.button.disabledFg` |

**禁用态为什么不区分语义**：禁用的删除按钮和禁用的提交按钮应该长得一样——都传达"点不了"。若保留红色，用户会以为还能点。

**按下与选中不同**：按下是触发瞬间的反馈；选中只用于可切换按钮，松开后仍保留，再次点击可取消。使用 `aria-pressed` 表达选中状态，文案保持不变。品牌线框示例沿用 `outlineBrandHoverBg` 与 `outlineBrandFg`，并以 `typography.weight.semibold` 和勾标记选中；普通查询、保存等操作按钮不保留选中态。

**按钮没有加载态**：点击后的加载反馈属于页面层，不属于按钮。按钮自身不加 spinner、不改文案、不变灰，保持原形态与语义，避免"正在处理"和"点不了"两种信号混淆。三种加载场景的完整做法写在 L3 `rules.md` 第 7 节：页面跳转 = 内容区遮罩 + 居中 spinner；查询刷新 = 表格区骨架屏；写操作提交 = 遮罩 + 降透明度防重复点击。

**禁止**

- 禁用态用半透明 `opacity`（状态表达不清）
- 悬停态换成另一种主色
- 为某个语义单独设计禁用态配色

---

## 5. 图标规则（第四个维度）

图标是**可选修饰**，叠加在任意形态 × 语义 × 状态上，不改变按钮的分类。

| 图标形态 | 结构 | 用于 |
|---|---|---|
| 无图标 | 仅文案 | 语义自明的操作（保存、取消、确定） |
| 文案 + 图标 | 图标在文案左侧，间距 `spacing.1` | 需要快速识别的高频操作（搜索、导出、下载） |
| 纯图标 | 仅图标，无文案；正方形，宽高 = `component.button.height` | 操作密集区（表格行尾「⋯」、工具栏、关闭按钮） |

**硬性规则**

- 图标放文案**左侧**，间距 `spacing.1`；禁止放右侧或上方
- 图标与文案**同色**，禁止图标单独用主色或其他语义色
- 纯图标按钮必须有 `title` 或 `aria-label`（L0 图标语义唯一原则）；仅"关闭""搜索"这类全系统通用图标可省
- 同一含义全系统用同一图标
- 纯图标按钮的形态与语义判定同文案按钮：表格行尾「⋯」是 **text + neutral**，工具栏的"设置"是 **text + neutral**，删除图标是 **text + danger**

---

## 6. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 先定语义再定形态，按 2.3 矩阵取值 | 凭感觉挑颜色，或自造矩阵外的组合 |
| 每个操作区域最多 1 个 solid brand，表格行按需 | 同一弹窗里放 2 个实心主按钮；表格默认满屏实心 |
| 取消类用 neutral outline | 做灰色实心按钮（neutral solid 不存在） |
| brand outline 用浅蓝底 + 浅蓝边 + 主色蓝字 | brand outline 用白底 + 实心蓝边 + 蓝字 |
| 三种语义的 outline 各用自己那套配色 | 三种 outline 共用白底，只换边框色 |
| 行内主操作用 brand text（默认形态） | 行内主操作擅自升级成 solid |
| 行内次级操作用 neutral text 深色文字 | 行内次级操作也用主蓝，主次不分 |
| 危险操作行内用 text / outline，确认弹窗用 solid | 行内删除用实心红按钮（过于醒目、抢注意力） |
| danger 文字与边框用 `dangerTextFg`（`#D03027`） | 用 `semantic.danger.fg`（`#ED6767`，白底仅 3.12:1） |
| danger outline 悬停加深边框 | danger outline 悬停加深底色 |
| 禁用态统一灰底灰字，不区分语义 | 给禁用态保留语义色，或用 opacity 虚化 |
| text 形态悬停只做按压反馈 | text 悬停加底色（会变成 outline，形态混淆） |
| 图标在文案左侧、与文案同色 | 图标放右侧，或图标单独上色 |
| 纯图标按钮带 `aria-label` | 纯图标按钮无无障碍标签 |
| 尺寸全部组合统一 | 给某个语义或形态单独定高度、圆角、字号 |

---

## 7. 自检清单

- [ ] 每个按钮都能说清「语义 × 形态」，且组合在 2.3 矩阵内（未出现 neutral solid 或矩阵外组合）
- [ ] 每个操作区域内最多 1 个 solid brand（页面主区 / 弹窗 / 表格行各自独立）；表格行未擅自放实心按钮
- [ ] brand outline 是浅蓝底 + 浅蓝边 + 主色蓝字，文字用 `outlineBrandFg`（`#337BF5`）
- [ ] neutral outline 是白底 + 灰边 + 深灰字，未套用 brand 的浅蓝底
- [ ] 行内主操作用 brand text，行内次级用 neutral text 深色文字，未用主蓝
- [ ] 危险操作行内用 text / outline，仅确认弹窗用 solid danger
- [ ] danger 的文字与边框用 `component.button.dangerTextFg`（`#D03027`），未用 `semantic.danger.fg`
- [ ] danger outline 悬停加深的是边框（`dangerOutlineHoverBorder`），未加深底色
- [ ] 8 个组合的配色全部引用令牌，无硬编码
- [ ] 高度 = `component.button.height`，圆角 = `component.button.radius`
- [ ] 字号 = `typography.role.controlText`，字重 = `typography.weight.medium`
- [ ] 禁用态用 `disabledBg` + `disabledFg`，不区分语义，未用 opacity
- [ ] text 形态悬停未加底色
- [ ] 按钮无加载态：未加 spinner、未改文案、未变灰；加载反馈交给页面/内容区（见 L3 `rules.md` 第 7 节）
- [ ] 可切换按钮的选中态由 `aria-pressed` 表达，不把瞬时按下当成选中
- [ ] 危险按钮配二次确认（见 L3）
- [ ] 图标在文案左侧、与文案同色、间距 `spacing.1`
- [ ] 纯图标按钮为正方形（宽高 = 按钮高度）且有无障碍标签
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Button v2.2** · 2026-12-08（删除加载态，加载反馈归页面层）  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md`
