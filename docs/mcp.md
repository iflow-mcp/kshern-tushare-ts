# MCP Server 适配规划

目标：未来可直接将本 SDK 封装为 MCP Server（Model Context Protocol）工具集。

设计要点：

1. 核心与功能包保持纯函数/无全局状态（已满足：客户端以实例注入，模块为薄封装）。
2. 导出稳定、细粒度的方法签名（如 `StockBasic.get(params, fields)`），便于直接映射为 MCP 的 `tools`。
3. 错误模型一致（`TushareError`），MCP 层可直接序列化错误上下文（code/httpStatus/apiName/params）。
4. 限流、缓存、重试位于 core，MCP 层无需重复实现，只需按需配置客户端参数。
5. 包含独立入口导出（后续可在 `@tushare/mcp-server` 包实现 CLI/Server 启动）。

建议的 MCP Server 包（后续新增）：

- packages/mcp-server/
  - 依赖 `tushare-sdk`
  - 读取环境变量 `TUSHARE_TOKEN`
  - 将每个 API 映射为 MCP 工具（如 `stock_basic.get`）
  - 参数校验可复用 TS 类型并结合 zod（可选）
  - 提供 `bin` 启动命令，监听本地端口/stdio

示例映射（思路）：

- MCP tool name: `stock_basic.get`
- input schema: `StockBasicParams` + `fields?: (keyof StockBasicEntity)[]`
- output: `StockBasicEntity[]` 或按 `transform` 返回原始表格

后续实施步骤：

1. 新增 `@tushare/mcp-server` 包，接入 MCP 框架。
2. 为常用接口生成工具映射与 JSON Schema（可 codegen）。
3. 提供示例与文档。
