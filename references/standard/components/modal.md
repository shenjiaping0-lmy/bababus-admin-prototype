# L2 组件规格 · 模态弹窗 Modal

> 适用：通用型管理后台中，需要用户确认、填写或查看短内容的覆盖层对话框。  
> 职责：定义弹窗**自身**的结构、尺寸、关闭方式。什么时候该用弹窗、弹窗与页面的联动写在 L3 `rules.md`；轻量结果反馈用 Toast，不用弹窗。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 二次确认、短表单填写、详情查看、危险操作警告 |
| 不适用 | 轻量结果反馈（用 Toast）、大段内容编辑（用独立页面或抽屉）、纯信息展示 |
| 组成 | 遮罩 + 弹窗容器 + 头部 + 内容区 + 底部操作区 |
| 变体 | 四种宽度：默认 / 660px / 900px / 960px；一种危险确认态 |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="modal-mask">                    ← 遮罩，点击关闭按规则
  <div class="modal" role="dialog" aria-modal="true">
    <div class="modal-header">              ← 标题 + 关闭按钮
      <h3 class="modal-title">标题</h3>
      <button class="modal-close" aria-label="关闭"></button>
    </div>
    <div class="modal-body">内容区</div>     ← 可滚动
    <div class="modal-footer">              ← 操作按钮区
      <button class="btn btn--outline-neutral">取消</button>
      <button class="btn btn--solid-brand">确定</button>
    </div>
  </div>
</div>
```

**硬性结构规则**

- `role="dialog"` + `aria-modal="true"` 必填，标题用 `aria-labelledby` 指向 `modal-title`
- 头部、内容、底部三段固定顺序；无内容可省略 body，但头部和底部不能省
- 底部按钮顺序固定：**取消在左、确定在右**（危险操作例外见第 5 节）
- 弹窗必须挂在 `body` 下，禁止嵌在表格行/卡片内部（避免被 `overflow:hidden` 裁剪）

---

## 3. 令牌映射表

### 3.1 容器

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 圆角 | `component.modal.radius` | `12px` |
| 阴影 | `component.modal.shadow` | `0 18px 70px #1a2d4533` |
| 默认宽度 | `component.modal.width` | `690px` |
| 背景 | `color.neutral.0` | `#FFFFFF` |
| 遮罩背景 | 见第 3.3 节说明 | — |

### 3.2 内容

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 标题字号 | `typography.role.sectionTitle` | `16px` |
| 标题字重 | `typography.weight.semibold` | `600` |
| 标题色 | `color.text.primary` | `#344054` |
| 正文字号 | `typography.role.body` | `14px` |
| 正文色 | `color.text.primary` | `#344054` |
| 辅助说明色 | `color.text.secondary` | `#667085` |
| 头部内边距 | `spacing.5` | `20px` |
| 内容内边距 | `spacing.5` | `20px` |
| 底部内边距 | `spacing.4` | `16px` |
| 按钮间距 | `spacing.2` | `8px` |
| 行高 | `typography.lineHeight.base` | `1.5` |

### 3.3 遮罩

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 遮罩色 | `component.modal.mask` | `rgba(16, 24, 40, 0.45)` |

遮罩必须引用 `component.modal.mask`，禁止每次手写不同的透明度。

---

## 4. 四种宽度变体

| 变体 | 宽度 | 适用 |
|---|---|---|
| 默认 | `690px` | 二次确认、短表单 |
| 窄 | `660px` | 单字段填写、简单确认 |
| 宽 | `900px` | 多列表单、中等详情 |
| 超宽 | `960px` | 复杂表单、宽表格预览 |

宽度取自 `layout.modalWidth.value` 与 `layout.modalWidth.variants`。**禁止写变体之外的宽度值**；确需新宽度先补令牌。

高度不写死——内容区 `max-height` 按视口自适应，超出滚动。

---

## 5. 危险确认态（核心）

删除、清空、停用、驳回等不可逆操作，必须走危险确认弹窗：

| 要素 | 要求 |
|---|---|
| 图标 | 危险图标，色取 `color.semantic.danger.fg` |
| 标题 | 直接说动作："删除 3 条订单？" 禁止只写"提示" |
| 后果说明 | 正文写清不可逆后果："删除后无法恢复" |
| 确认按钮 | **solid danger**（实心红底白字），文案用具体动词："确认删除"，禁止只写"确定" |
| 取消按钮 | **outline neutral**，文案"取消" |
| 按钮顺序 | **危险确认按钮在左，取消在右**（反常规，防误点） |

> 危险确认按钮用 **solid danger**：背景 `component.button.dangerBg`（=`#D03027`），文字 `component.button.dangerFg`（白，5.08:1）。这是 `button.md` 矩阵里 danger 语义的三种形态之一——**弹窗确认固定用 solid**，因为需要最重的视觉分量防误点；表格行内、工具栏的危险操作用 text / outline（见 `button.md` 2.3）。同一语义的三形态配色同源（都取 `#D03027`），只是形态不同，不存在"两套 danger 配色"。

---

## 6. 关闭规则（核心）

| 关闭方式 | 是否允许 | 判定 |
|---|---|---|
| 右上角关闭按钮 | ✅ | 所有弹窗 |
| 取消按钮 | ✅ | 所有弹窗 |
| 点遮罩关闭 | ⚠️ | **仅查看类弹窗**；表单/危险确认弹窗禁止，防误触丢数据 |
| Esc 键 | ⚠️ | 同遮罩规则 |
| 自动关闭 | ❌ | 弹窗不自动消失，那是 Toast 的行为 |

**表单未保存时**：点关闭/遮罩/Esc 一律先二次确认"放弃修改？"，禁止直接丢弃。

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 挂在 `body` 下，不被父容器裁剪 | 嵌在表格行或卡片里 |
| 标题 + 关闭按钮 + 底部操作齐全 | 只有内容没有标题或按钮 |
| 取消在左、确定在右（危险态相反） | 按钮顺序随意或只有一个按钮 |
| 危险操作写明后果和具体动词 | 只写"确定/取消"，不说删什么 |
| 表单弹窗禁止点遮罩关闭 | 点外面就关，输入全丢 |
| 宽度取自四种变体 | 手写 `720px` 这种变体外宽度 |
| 内容超出在 body 内滚动 | 整个弹窗跟着页面滚动 |

---

## 8. 自检清单

- [ ] `role="dialog"` + `aria-modal="true"` + `aria-labelledby` 齐全
- [ ] 头部 / 内容 / 底部三段顺序正确，挂在 `body` 下
- [ ] 圆角 = `component.modal.radius`，阴影 = `component.modal.shadow`
- [ ] 宽度取自 `layout.modalWidth` 的四种值之一
- [ ] 底部按钮顺序：普通态取消左确定右；危险态确认左取消右
- [ ] 危险确认写明后果，确认按钮用具体动词
- [ ] 关闭方式符合弹窗类型；表单弹窗禁止点遮罩/Esc 直接关
- [ ] 内容超出在 body 内滚动，高度不写死
- [ ] 所有数值来自令牌，无裸值（遮罩透明度按第 3.3 节说明处理）

---

**L2 组件规格 · Modal v1.0** · 2026-12-04  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
