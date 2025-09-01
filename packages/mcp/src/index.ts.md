# 文件说明：`src/index.ts`

- **概览**
  - 包的聚合导出入口：导出服务器、配置、调用器、模式、资源、错误与预设、限流与重试等。

- **结构与职责**
  - 导出运行类与工具：`TushareMCPServer`、`createAndRunServer`、`SDKCaller`、`SchemaManager`、`SearchEngine`、`ResourceHandler`。
  - 导出类型：`MCPError`、`APICallParams`、`APISchema`、`APISearchResult` 等。
  - 错误工具导出：`MCPErrorFactory`、`withErrorBoundary`、`isMCPError`、`formatErrorForUser`。
  - 预设工具导出：`getFieldPresets`、`expandFieldsWithPreset`、`validateFields`、`getPresetsSummary`。
  - 版本与默认配置常量：`VERSION`、`NAME`、`DEFAULT_CONFIG`。

- **合理性与建议**
  - 入口完整、分层清晰；常量 `DEFAULT_CONFIG` 与 `env.ts` 的默认值语义一致性值得关注（字段名大小写/含义一致）。
  - 若后续导出面增加，可考虑按子路径导出分组文档（`./errors`、`./presets` 等）以增强按需导入体验。

- **冗余/问题检查**
  - 无冗余代码；导出列表清晰。

- **结论**
  - 作为门面层设计良好，建议保持导出稳定并同步文档化变更。
