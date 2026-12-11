# L2 组件规格 · 抽屉 Drawer

> 适用：通用型管理后台中从侧边滑入、承载比弹窗更长内容的面板。  
> 职责：定义 Drawer **自身**的结构、尺寸、关闭方式。什么时候用抽屉而非弹窗、抽屉与页面的联动写在 L3 `rules.md`；轻量反馈用 Toast，不用抽屉。  
> 数值来源：`tokens.json`。本文件只写令牌路径与规则，不写裸值。

---

## 1. 组件边界

| 项目 | 定义 |
|---|---|
| 用途 | 详情查看（长表单、多字段记录）、侧边编辑、筛选面板 |
| 不适用 | 二次确认（用 Modal 危险确认）、轻量结果反馈（用 Toast）、大段独立编辑（用独立页面） |
| 组成 | 遮罩 + 抽屉容器 + 头部 + 内容区 + 底部操作区 |
| 变体 | 一种滑入方向（右侧）；宽度单一规格 `layout.drawerWidth`（800px） |

---

## 2. 结构解剖（固定 DOM 顺序）

```
<div class="drawer-mask">                       ← 遮罩，复用 modal 遮罩色
  <aside class="drawer" role="dialog"
         aria-modal="true" aria-labelledby="drawer-title">
    <div class="drawer-header">                 ← 标题 + 关闭按钮
      <h3 class="drawer-title" id="drawer-title">标题</h3>
      <button class="drawer-close" aria-label="关闭"></button>
    </div>
    <div class="drawer-body">内容区</div>        ← 可滚动，承载长内容
    <div class="drawer-footer">                 ← 操作按钮区，可选
      <button class="btn btn--secondary">取消</button>
      <button class="btn btn--primary">保存</button>
    </div>
  </aside>
</div>
```

**硬性结构规则**

- `role="dialog"` + `aria-modal="true"` + `aria-labelledby` 必填（同 Modal）
- 头 / 内容 / 底三段固定顺序；无底部操作时可省略 footer，头部不能省
- 底部按钮顺序：取消在左、确定在右（同 Modal 普通态）
- 抽屉挂在 `body` 下，禁止嵌在表格行/卡片内部
- 抽屉贴视口右边缘、高度撑满视口，禁止写死高度数值

---

## 3. 令牌映射表

### 3.1 容器

| 部位 | 令牌 | 解析值 |
|---|---|---|
| 宽度 | `layout.drawerWidth` | `800px` |
| 高度 | 撑满视口（`100vh`，布局行为非设计值） | — |
| 圆角 | 贴边侧不圆角；内侧圆角 `radius.lg` | `12px` |
| 阴影 | `component.modal.shadow` | `0 18px 70px #1a2d4533` |
| 背景 | `color.neutral.0` | `#FFFFFF` |
| 遮罩背景 | `component.modal.mask` | `rgba(16, 24, 40, 0.45)` |
| 滑入时长 | `motion.duration.normal` | `200ms` |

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
| 头/底分隔线 | `color.border.subtle` | `#E9EDF2` |
| 行高 | `typography.lineHeight.base` | `1.5` |

> 遮罩直接复用 `component.modal.mask`，禁止抽屉再写一套透明度（与 Modal 保持一致的掩盖强度）。

---

## 4. 与 Modal 的分工

| 维度 | Modal | Drawer |
|---|---|---|
| 内容量 | 短：确认、单字段、简单详情 | 长：多字段详情、长表单、筛选面板 |
| 出现方式 | 居中 | 右侧滑入 |
| 宽度 | 固定四档 `layout.modalWidth` | 单档 `layout.drawerWidth`（800px） |
| 危险确认 | 有专门危险确认态 | 不做危险确认，需确认时弹 Modal（**禁止抽屉套弹窗做确认以外的嵌套**） |
| 共用 | 遮罩色、阴影、圆角、头部标题排版、底部按钮规则 | 同左 |

---

## 5. 关闭规则

| 关闭方式 | 是否允许 | 判定 |
|---|---|---|
| 右上角关闭按钮 | ✅ | 所有抽屉 |
| 取消按钮 | ✅ | 有 footer 时 |
| 点遮罩关闭 | ⚠️ | 仅查看类抽屉；表单/编辑抽屉禁止，防丢数据 |
| Esc 键 | ⚠️ | 同遮罩规则 |
| 自动关闭 | ❌ | 抽屉不自动消失 |

**表单未保存时**：点关闭 / 遮罩 / Esc 一律先二次确认"放弃修改？"，确认框用 Modal（这是"抽屉 → 弹窗"的单向确认，不是弹窗嵌套弹窗）。

---

## 6. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| 挂在 `body` 下贴右边缘 | 嵌在卡片里被裁剪 |
| 遮罩复用 `component.modal.mask` | 抽屉单独写一套透明度 |
| 内容区独立滚动、高度撑满视口 | 内容把整个抽屉撑出视口 |
| 长内容用抽屉、短确认用弹窗 | 用抽屉做删除二次确认 |
| 表单抽屉禁止点遮罩关闭 | 点外面就关、输入全丢 |
| 宽度等令牌补齐后再定稿 | 先写一个裸值 `480px` 当正式规格 |

---

## 7. 宽度规则

| 规则 | 判定 |
|---|---|
| 宽度取自令牌 | `layout.drawerWidth` = `800px`，全系统一种尺寸 |
| 固定值不自适应 | 禁止按视口百分比、禁止随内容伸缩、禁止自行挑值 |
| 不与弹窗混用 | 弹窗宽度走 `layout.modalWidth`，抽屉走 `layout.drawerWidth`，语义不同不可互换 |

> 生成抽屉时直接取 `layout.drawerWidth`，不再需要停下询问宽度。

---

## 8. 自检清单

- [ ] `role="dialog"` + `aria-modal="true"` + `aria-labelledby` 齐全
- [ ] 头 / 内容 / 底三段顺序正确，挂在 `body` 下
- [ ] 遮罩 = `component.modal.mask`，阴影 = `component.modal.shadow`
- [ ] 内侧圆角 = `radius.lg`，滑入时长 = `motion.duration.normal`
- [ ] 高度撑满视口，内容区独立滚动
- [ ] 底部按钮顺序：取消左、确定右
- [ ] 关闭方式符合抽屉类型；表单抽屉禁止点遮罩/Esc 直接关
- [ ] 宽度 = `layout.drawerWidth`（800px），未用百分比或自定值
- [ ] 所有数值来自令牌，无裸值

---

**L2 组件规格 · Drawer v1.0** · 2026-12-07  
配套：`tokens.json` · 上游：`L0-设计决策-后台管理系统-工作人员版.md` · 联动规则：`rules.md`
