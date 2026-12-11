# 规范索引

本包保留用户规范站发布的 L0 设计决策、L1 令牌、19 份 L2 组件规格与 L3 组合规则。规范快照为 `3.0-standard`，组合规则为 `v1.2`（2026-12-09）。站内 L0 的运河游船业务是示范，具体原型使用当前需求中的业务背景。若用户提供更新版规范，优先读取更新版。 [巴巴快巴后台设计规范](https://brim-needle-56897685.figma.site/#overview)

按本次界面涉及的范围读取对应文件。视觉数值以 [tokens.json](standard/tokens.json) 为准，组件结构读 L2，页面级联动读 [组合规则](standard/rules.md)。在代码中把 `{color.brand.500}` 这样的令牌路径解析为 CSS 自定义属性或当前项目的主题变量。使用列表底稿的 `tokens.css` 时，CSS 变量名与路径的关系为 `component.table.rowMinHeight` → `--component-table-rowMinHeight`。若实际替换了令牌 JSON，用 `python3 scripts/export_tokens.py` 重新导出底稿的 CSS 变量。

| 做什么 | 阅读顺序与关注点 |
|---|---|
| 后台框架 | [设计决策](standard/design-decisions.md) → [顶部导航](standard/components/navbar.md) → [侧栏](standard/components/sidebar.md) / [面包屑栏](standard/components/breadcrumb-bar.md) / [多开页签](standard/components/page-tabs.md)。页内视图见 [Tabs](standard/components/tabs.md)，独立路径组件见 [面包屑](standard/components/breadcrumb.md)。 |
| 查询列表、报表明细 | [查询区](standard/components/filter-bar.md) / [表格](standard/components/table.md) / [状态标签](standard/components/status-tag.md) / [组合规则](standard/rules.md) §1、§2、§5、§7、§8。列类型决定最小宽度、剩余空间和对齐。明确可见列、行操作及批量操作的适用状态。 |
| 查看、新增与编辑 | [抽屉](standard/components/drawer.md) / [输入框](standard/components/input.md) / [下拉选择](standard/components/select.md) / [按钮](standard/components/button.md) / [组合规则](standard/rules.md) §4、§7。较长且独立的编辑任务可以用表单页。 |
| 日期、时间、选择类字段 | [日期](standard/components/datepicker.md) / [时间](standard/components/timepicker.md) / [日期时间](standard/components/datetimepicker.md) / [复选与单选](standard/components/checkbox-radio.md) / [开关](standard/components/switch.md)。 |
| 审核、批量处理和危险操作 | [弹窗](standard/components/modal.md) / [组合规则](standard/rules.md) §2、§3、§4。写清谁能操作、作用在哪些对象、会变为什么状态、如何取消。 |
| 轻提示、Tooltip、上传 | 快照未提供这三项的独立 L2 文档。轻提示可用 `component.toast` 与 [组合规则](standard/rules.md) §4，上传与 Tooltip 优先复用项目已有组件或用户提供的补充规范。 |

## 列表底稿

[打开底稿](../assets/list-starter/index.html)。从整个目录复制出独立工作副本，保留相对引用。`index.html` 放框架和弹层结构，`prototype.js` 放样例字段、列、记录和演示交互，`prototype.css` 使用 `tokens.css` 里的令牌变量。

底稿用订单管理演示「查询、分页、无结果、查看、编辑回执、选中与批量关闭确认」，内有模拟状态限制。复用时替换字段、列、示例记录和允许的状态迁移。导航仅呈现这一条示例链路。底稿使用原生选择控件作为快速原型件，需要演示下拉面板细节时，按 L2 规格替换。以日期、上传或审批为主的任务，按用户流程选择对应结构。
