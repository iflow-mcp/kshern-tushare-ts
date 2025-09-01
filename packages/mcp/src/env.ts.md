# 文件说明：`src/env.ts`

- **概览**
  - 负责 MCP 服务配置的加载与校验：来源为 CLI 参数、环境变量、配置文件，按优先级合并。

- **结构与职责**
  - `MCPConfig`: 运行时配置模型（token、popularTools、maxConcurrency、timeoutMs、maxRetries、backoffBaseMs、verbose）。
  - `DEFAULT_CONFIG`: 除 `token` 外的默认值集合。
  - 文件读取：`loadConfigFile()` 读取 `~/.tushare-mcp/config.json`，解析失败时返回空配置并告警。
  - 环境变量解析：`getTokenFromEnv()`、`parseIntEnv()`、`parseBoolEnv()`，容错且安全。
  - 主入口：`loadConfig(cliArgs)` 合并优先级 CLI > ENV > 文件 > 默认；`validateConfig(config)` 做范围校验。

- **逐段说明与合理性**
  - Token 获取：多别名（`TUSHARE_TOKEN`/`TUSHARE_API_TOKEN`/`TS_TOKEN`），增强兼容性。
  - 数值/布尔解析：单一职责函数，便于复用与测试，容错（非法值回退默认）。
  - 合并顺序：清晰且符合直觉；校验覆盖关键项与范围（0-200/1-10/1000-300000/0-10）。

- **可改进点**
  - **范围钳制与校验聚合**：
    - 解析时可直接钳制在有效范围内，`validateConfig()` 主要负责兜底报错；或保留现状以显式暴露错误来源，均可。
  - **配置路径可配置**：
    - 允许通过 `TUSHARE_MCP_CONFIG` 指定配置文件路径，便于不同环境/容器化部署。
  - **CLI 参数一致性**：
    - `CLIArgs` 包含 `stdio?: boolean`，但 `MCPConfig` 不含 `stdio` 字段。若服务器模式需要（见 `src/cli.ts`），建议：
      - 在 `MCPConfig` 增加 `stdio`；或让服务器仅依据环境变量/参数，不落盘。

- **冗余/问题检查**
  - 解析/校验逻辑紧凑，无明显重复与死分支。

- **结论**
  - 设计简洁、可维护。建议根据运行模式需要决定是否将 `stdio` 纳入配置模型。
