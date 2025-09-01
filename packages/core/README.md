# @tushare/core

- 固定窗口限流（Fixed Window）
- 指数退避重试（可抖动）
- 内存缓存（TTL + 简易 LRU）
- fetch 同构（Node 18+ / 浏览器）

默认严格类型，无 any。

## 安装

```bash
pnpm add @tushare/core
# 或 npm i @tushare/core
# 或 yarn add @tushare/core
```

## 快速上手

```ts
// 中文注释：引入核心客户端并初始化（需提供 Tushare token）
import { TushareClient } from '@tushare/core';

const client = new TushareClient('YOUR_TUSHARE_TOKEN', {
  baseUrl: 'https://api.tushare.pro',   // 中文注释：可改为代理路径，如 '/tushare'
  defaults: {
    transform: 'object',                // 中文注释：'object' 返回对象数组；'raw' 返回原始二维表
    timeoutMs: 10_000,                  // 中文注释：单次请求超时
    cacheTtlMs: 0,                      // 中文注释：内存缓存 TTL，0 表示关闭
  },
  rateLimit: { windowMs: 1000, maxRequests: 8 }, // 中文注释：固定窗口限流
  maxRetries: 2,                        // 中文注释：最大重试次数
  backoffBaseMs: 500,                   // 中文注释：退避基数（毫秒）
  backoffFactor: 2,                     // 中文注释：退避倍率
  backoffJitter: true,                  // 中文注释：是否加入抖动
});

// 中文注释：发起请求（类型参数 T 为行对象类型；P 为参数对象类型）
const rows = await client.request<{ ts_code: string; name: string }, { limit: number }>({
  api_name: 'stock_basic',
  params: { limit: 1 },
  fields: 'ts_code,name',
});

console.log(rows);
```

## 配置项与默认值

- `baseUrl`: 默认 `https://api.tushare.pro`
- `defaults`：
  - `transform`: 默认 `'object'`
  - `timeoutMs`: 默认 `10_000`
  - `cacheTtlMs`: 默认 `0`
- `rateLimit`: 默认 `{ windowMs: 1000, maxRequests: 8 }`
- `maxRetries`: 默认 `2`
- `backoffBaseMs`: 默认 `500`
- `backoffFactor`: 默认 `2`
- `backoffJitter`: 默认 `true`

均与 `src/client.ts` 中构造函数的默认逻辑保持一致。

## 错误模型

- HTTP 异常：非 2xx 时抛出 `TushareError`，包含 `httpStatus`、`apiName`、`params`。
- 业务异常：响应 `code != 0` 时抛出 `TushareError`，包含 `code`、`apiName`、`params`。
- 可重试条件：`HTTP 5xx/429`、`AbortError` 等；重试遵循指数退避与抖动设置。

## 可靠性与性能

- 限流：固定窗口获取令牌后再发起请求，避免突发超限。
- 重试：`retryWithBackoff` 包装网络/服务端瞬时失败。
- 缓存：以 `api_name + params + fields + transform` 组合为 key 的内存缓存（TTL）。
- 同构：Node 18+ 原生 `fetch`，浏览器环境可直接使用（建议通过代理隐藏 Token）。

