# 文件说明：`src/__tests__/errors.test.ts`

- **测试目标**
  - 覆盖 `MCPErrorFactory`、`isMCPError`、`formatErrorForUser`、`withErrorBoundary` 的主要分支与边界。

- **测试点概览**
  - `MCPErrorFactory`：验证验证/认证/限流/未知API/非法字段等工厂的字段与语义。
  - `isMCPError`：区分 MCP 错误与普通错误、空值。
  - `formatErrorForUser`：输出包含等级、信息、提示、重试窗口。
  - `withErrorBoundary`：成功透传、MCP 错误透传、普通错误转系统错误、网络类错误可重试提示。

- **合理性与覆盖性**
  - 覆盖了典型工厂输出、装饰器关键分支与重试提示；断言信息粒度良好（`toMatchObject`/`toContain`）。

- **可改进点**
  - **更多系统错误分支**：补充 `timeout` 与 `JSON` 解析相关路径的断言，提升 `withErrorBoundary` 的覆盖率。
  - **错误码枚举约束**：如后续集中管理错误码，测试也可断言码值集合合法性。

- **冗余/问题检查**
  - 无多余断言或死等待；结构清晰。

- **结论**
  - 测试有效验证了错误模块核心行为，可按改进点补充极端分支。
