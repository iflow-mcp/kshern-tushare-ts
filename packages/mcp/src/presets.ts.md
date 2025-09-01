# 文件说明：`src/presets.ts`

- **概览**
  - 字段预设体系：通用与特定 API 类型的字段集合，支持按预设与自定义字段合并去重、字段校验与摘要。

- **结构与职责**
  - 预设：`COMMON_PRESETS`、`TYPE_SPECIFIC_PRESETS`（`stock_basic`、`daily`、`moneyflow`、`fund_basic`、`income`、`balancesheet`、`cashflow`、`index_basic`、`index_daily`）。
  - 类型推断：`inferAPIType(apiName)`，包含精确与模糊匹配（basic/daily/income/balance/cashflow/fund/index/moneyflow）。
  - 功能函数：
    - `getFieldPresets(apiName)`：按类型返回预设。
    - `expandFieldsWithPreset(apiName, preset, customFields)`：合并去重；`full` → `undefined`（意为取所有）。
    - `validateFields(apiName, requestedFields, validFields)`：分拣有效/无效字段。
    - `getPresetsSummary()`：生成预设摘要，便于文档与调试。

- **合理性与细节**
  - 预设命名清晰、默认值符合直觉；`Set` 去重保证稳定性。
  - `full → undefined` 的约定便于透传至 SDK 以获取全部字段。
  - 模糊匹配规则覆盖常见命名模式。

- **可改进点**
  - **模糊匹配结果“common/basic_info”差异**：当 `apiName.includes('basic')` 时返回 `'basic_info'`，但未在 `TYPE_SPECIFIC_PRESETS` 中定义；实质落回 `COMMON_PRESETS`。建议：
    - 明确是否需要 `basic_info` 类型；若不需要，删除该分支以减少心智负担；或增加对应预设集合。
  - **预设可配置**：暴露扩展点从外部合并额外预设（例如通过环境变量或配置文件）。

- **冗余/问题检查**
  - 逻辑紧凑，无死分支。注意 `basic_info` 命中但未定义的语义是否符合预期。

- **结论**
  - 预设设计实用稳定。建议明确 `basic_info` 分支语义并提供可扩展入口。
