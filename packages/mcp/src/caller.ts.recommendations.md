# 额外建议：`src/caller.ts` 可选改进实现草案

- **统一重试与限流策略**
  - 将分页内的 `RATE_LIMIT_ERROR` 休眠逻辑收敛到 `RetryManager`：
    - 由 `RetryManager.execute` 接管错误判定与退避，分页循环仅负责分页参数推进与结果拼接。

- **类型守卫补强**
  - 增加 `hasHttpInfo()` 与 `hasCode()` 等守卫，替代 `as any`：
    ```ts
    function hasHttpInfo(e: unknown): e is { httpStatus?: number; params?: unknown } {
      return typeof e === 'object' && e !== null && ('httpStatus' in e || 'params' in e);
    }
    ```

- **并发分页（可选）**
  - 如需：限制并发窗口大小（`maxConcurrency`），并将请求顺序与幂等性风险写入文档；默认仍推荐串行。

- **小修**
  - 删除未使用的导入 `PaginationState`。
