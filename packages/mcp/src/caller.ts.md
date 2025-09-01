# 文件说明：`src/caller.ts`

- **概览**
  - `SDKCaller` 封装调用 `@tushare/sdk`：限流、重试、分页、字段预设展开、错误转换。

- **结构与职责**
  - 类型守卫：`isTushareError(e)` 判断未知错误是否为 `TushareError`。
  - 反射调用：`findSDKMethod(apiName)` + `generateMethodNames(apiName)` 支持多种命名约定（`getXxx`/驼峰/原始名）。
  - 单次调用：`executeSingleCall()` 限流后调用 SDK，校验返回数组。
  - 分页：`executePaginatedCall()` 循环翻页，支持 `limit/offset/maxRows/transform`。
  - 重试与限流：组合 `RateLimiter` 与 `RetryManager`，在 `call()` 中包装执行。

- **逐段说明与合理性**
  - 构造函数：汇聚 `Tushare` 实例化参数（默认 `transform:'object'`，缓存与超时），并独立初始化限流/重试组件，合理解耦。
  - 错误转换：将 SDK 层错误规范化为 `MCPError`，认证/限流错误单独分支，便于上层识别。
  - 反射查找：多命名尝试提升兼容性，`bind(module)` 保证方法 `this` 正确性。
  - 分页终止条件：页数据为空或不足 `currentLimit` 即终止，避免死循环。

- **可改进点**
  - **未使用导入**：`import { APICallParams, PaginationState }` 中 `PaginationState` 未使用，可移除（减少冗余）。
  - **类型收窄**：
    - `callSDKMethod()` 中读取 `httpStatus`、`params` 使用了类型断言；建议扩展类型守卫：
      ```ts
      function hasHttpInfo(e: unknown): e is { httpStatus?: number; params?: unknown } {
        return typeof e === 'object' && e !== null && ('httpStatus' in e || 'params' in e);
      }
      ```
      然后条件拼接 `detail`，避免断言与 `any`。
  - **并发分页占位**：`executePaginatedCall()` 的 `maxConcurrency` 参数未实际并发使用；若要支持并发翻页，可：
    - 先探测总量或以固定窗口并发请求（注意顺序/缺页与速率限制）。
    - 目前串行更稳健，文档中可注明“保守串行以降低 API 风险”。
  - **限流重试策略统一**：分页内部对 `RATE_LIMIT_ERROR` 设定了 2s 休眠；可统一交给 `RetryManager`（基于 `isRetryableError` 判定），减少分散策略。

- **冗余/问题检查**
  - 逻辑清晰；建议删除未使用的导入并统一重试策略。

- **结论**
  - 作为核心调用层，设计合理、落地务实。下一步可加强类型守卫与并发策略的一致性。
