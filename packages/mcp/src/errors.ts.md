# 文件说明：`src/errors.ts`

- **概览**
  - 统一错误模型与工厂（`MCPErrorFactory`），配合错误边界装饰器（`withErrorBoundary()`）和工具方法（`isMCPError()`、`formatErrorForUser()`）。
  - 目标：提供一致、可读、可重试提示友好的错误语义。

- **结构与职责**
  - `MCPErrorFactory`: 产出标准化错误对象，按场景分为 `validation`、`auth`、`rateLimit`、`api`、`system`、`unknownAPI`、`invalidFields`、`missingParams`、`invalidParamType`。
  - `withErrorBoundary(fn, context)`: 捕获 `fn` 的抛错并转换为 MCP 错误，按消息包含关键词区分网络、超时、JSON 解析等常见错误类型。
  - `isMCPError(error)`: 类型守卫，判断是否为 MCP 错误。
  - `formatErrorForUser(error)`: 面向用户输出，包含等级、信息、建议与重试提示。

- **逐段说明与合理性**
  - `MCPErrorFactory.*`: 
    - 统一字段：`code`、`message`、`level`、`hint`、`detail`、`retryable`、`retryAfter`（部分）。
    - 设计合理：为常见场景预置工厂，便于调用侧简洁地表达错误语义与可操作性（例如 `rateLimit` 提供 `retryAfter`）。
  - `withErrorBoundary()`：
    - 若已为 MCP 错误则透传；否则按 `Error.message` 关键字归类为网络/超时/JSON/一般错误，统一转为 `system` 级别。
    - 合理点：保证调用链末端始终得到统一结构的错误，便于前后端或 CLI 打印。
  - `isMCPError()`：
    - 基于结构字段存在性判定，实用且轻量。
  - `formatErrorForUser()`：
    - 输出等级前缀、错误信息、可选建议与重试提示，用户友好。

- **可改进点**
  - **网络错误判定更全面**：目前基于字符串 `includes('fetch'|'network')`、`'timeout'|'JSON'`，建议：
    - 增加常见 Node/浏览器错误码前缀匹配（如 `ECONNRESET`、`ENOTFOUND`、`ETIMEDOUT`）。
    - 对 `JSON` 解析失败可捕获 `SyntaxError` 类型判断更稳健。
  - **错误代码与等级的集中枚举**：
    - 现在错误 `code` 为字面量字符串，建议提取常量对象或字面量联合，集中管理，避免拼写分歧。
  - **类型收窄**：
    - `detail` 建议使用更明确的结构类型（例如 `unknown` → 针对不同错误类型的细分 interface），提升可读性与可调试性。

- **冗余/问题检查**
  - 未见逻辑死分支或无效代码。
  - 关键词匹配存在误判边界但属可接受折中，已在“可改进点”给出方向。

- **结论**
  - 模块职责清晰、接口一致。建议后续增强错误分类的类型安全与判定覆盖面。
