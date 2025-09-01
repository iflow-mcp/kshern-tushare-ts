# 文件说明：`src/__tests__/presets.test.ts`

- **测试目标**
  - 验证预设获取、字段展开与去重、字段校验与摘要输出的正确性。

- **测试点概览**
  - `getFieldPresets('stock_basic'|'unknown_api')`：命中与兜底逻辑。
  - `expandFieldsWithPreset()`：仅预设、仅自定义、合并去重、`full`/空输入返回 `undefined` 语义。
  - `validateFields()`：有效/无效字段分拣及全有效场景。
  - `getPresetsSummary()`：摘要结构包含关键键。

- **合理性与覆盖性**
  - 主要分支均有覆盖，断言粒度恰当；保证 `Set` 去重语义与 `full` 特例。

- **可改进点**
  - 覆盖 `inferAPIType` 中的其他模糊匹配（如 `income`/`cashflow` 等），保障映射稳定性。

- **冗余/问题检查**
  - 无冗余；命名、意图清晰。

- **结论**
  - 测试覆盖基础行为良好，可补充更多 API 类型的映射与边界用例。
