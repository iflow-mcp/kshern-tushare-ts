# @tushare/sdk MCP 服务规划

> 本文档旨在为 `@tushare/sdk` 设计一个 **全新的** MCP 服务方案，独立于现有 `packages/mcp` 实现。方案坚持“**最小可用、强类型驱动、按需扩展**”三大原则，确保 AI 调用体验与维护成本的最佳平衡。

---

## 1. 目标

* **零心智负担**：LLM 通过极少量工具完成 100+ 接口的发现、查询与调用。
* **强类型安全**：充分复用 SDK 生成的类型与元数据，避免 `any` 与运行时崩溃。
* **运行时高可用**：统一限流、重试、分页；可配置超时与并发。
* **低上下文占用**：工具数 ≤ 3，详尽 schema 通过资源按需拉取。

---

## 2. 设计原则

1. **通用工具优先**：仅注册 `sdk.call` / `sdk.schema` / `sdk.search` 三个工具。
2. **资源承载信息**：完整接口列表与字段说明通过 MCP 资源暴露，避免挤占系统提示。
3. **配置驱动**：鉴权 & 开关均来自环境变量，可被 CLI 覆盖，方便本地调试与云端部署。
4. **可渐进增强**：按阶段迭代；MVP 先跑通调用，再补 schema / 搜索 / Top-N 工具。

---

## 3. 核心工具

| 工具名 | 作用 | 关键入参 | 备注 |
| ------ | ---- | -------- | ---- |
| `sdk.call`   | 通用调用器 | `api_name`, `params`, `fields?`, `paginate?`, `fields_preset?` | 返回对象数组或原始二维表；支持分页累积 |
| `sdk.schema` | 获取单接口 JSON Schema | `api_name` | 包含输入/输出字段中文说明、必填项、类型 |
| `sdk.search` | 关键词检索接口 | `q`, `limit?` | 返回匹配度排序列表，辅助人/LLM 发现接口 |

> 字段预设包：`minimal` / `basic`，可与 `fields` 并集去重后生效。

---

## 4. MCP 资源

* `sdk:apis` → 精简接口清单 `{ name, title, inputsTop?, outputsTop? }[]`
* `sdk:api/<name>` → 完整 JSON Schema + 字段字典 + 预设字段包

资源数据来源：`packages/tushare-docgen/out/apis.json`（若不存在则需先生成）。

---

## 5. 目录结构（建议）

```
packages/tushare-sdk/
  MCP_PLAN.md           # 本规划文档
  src/
    mcp/                # MCP 专属代码（与 SDK runtime 分离）
      cli.ts            # 启动入口（支持 --stdio / --token 等）
      server.ts         # 创建 MCP Server & 注册工具/资源
      env.ts            # 环境变量解析 & 默认配置

      tools/
        call.ts         # sdk.call 具体实现
        schema.ts       # sdk.schema 实现
        search.ts       # sdk.search 实现

      schema/
        builder.ts      # 从 apis.json 生成 JSON Schema
        cache.ts        # 内存 + 文件缓存

      resources/
        apis.ts         # sdk:apis & sdk:api/<name> 注册

      runtime/
        caller.ts       # 调用 @tushare/sdk 并做限流/重试/分页
        presets.ts      # 字段预设包 minimal/basic
        errors.ts       # 统一错误类型
        rateLimit.ts    # 简易固定窗口 + 指数退避
```

> 说明：所有新 TS 文件 **严格禁止 any**，并附中文注释。

---

## 6. 鉴权与配置

优先级自高到低：

1. `TUSHARE_TOKEN` / `TS_TOKEN` / `TUSHARE_API_TOKEN`
2. CLI 参数 `--token`
3. 文件 `~/.tushare-mcp/config.json` → `{ token: string }`

其他可选环境变量：

| 变量 | 默认值 | 说明 |
| ---- | ------ | ---- |
| `SDK_MCP_POPULAR_TOOLS` | `20` | 注册 Top-N 独立工具（0 = 关闭） |
| `SDK_MCP_MAX_CONCURRENCY` | `1` | 并发分页上限 |
| `SDK_MCP_TIMEOUT_MS` | `30000` | 单请求超时 (ms) |
| `SDK_MCP_RETRY` | `3` | 最大重试次数 |

---

## 7. 错误处理

* 统一错误结构：`{ code, message, hint?, detail? }`。
* 常见错误场景提供针对性 `hint`：
  * Unknown `api_name` → 建议先调用 `sdk.search`。
  * 参数缺失 / 类型不符 → 指出字段名与期望类型。
  * 非法 `fields` → 列出允许字段，并提示 `sdk.schema`。

---

## 8. 实施阶段

| 阶段 | 目标 | 里程碑 |
| ---- | ---- | ------ |
| MVP | 跑通 `sdk.call` + 基础鉴权 + 资源 `sdk:apis` | 可被 LLM 调用返回数据 |
| Phase 1 | 完成 `sdk.schema` & schema 生成 | LLM 能精准校验调用参数 |
| Phase 2 | 接入 `sdk.search`、限流/重试/分页优化 | 调用成功率 95%+ |
| Phase 3 | Top-N 工具 / 性能监控 / 缓存热更新 | 可根据使用统计自动调整 |

---

## 9. 测试与 CI

* 使用 `vitest` 对工具入参校验、分页逻辑进行单测（Mock HTTP）。
* 在 CI 中跑 `pnpm typecheck && pnpm test`，避免触发真实 API 调用。

---

## 10. FAQ

1. **为什么不直接注册 100+ 独立工具？**
   * 工具 schema 会大幅膨胀，LLM 上下文成本过高。
2. **字段太多怎么选？**
   * 先用 `fields_preset`，再按需在 `fields` 中追加，系统会去重。
3. **如何在浏览器中使用？**
   * SDK 支持同构，但请通过后端代理转发，避免泄漏 Token。

---

> 本规划在 2025-08-28 由 Cascade 生成。如有疑问或改进建议，请在 Issue 中讨论。
