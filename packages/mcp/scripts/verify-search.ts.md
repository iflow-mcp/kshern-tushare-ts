# 文件：scripts/verify-search.ts 说明

- 用途：一键验证搜索引擎的三种数据源模式（prebuilt/runtime/builtin），用于开发时的冒烟检查。
- 执行方式：在 `packages/mcp/` 目录执行 `pnpm run verify` 或 `pnpm run verify -- <mode>`。

## 结构总览
- 类型定义：`SearchResultItem`、`Engine`、`CreateSearchEngine`
- 辅助：`assert()` 简单断言
- 动态加载：`loadCreateSearchEngine()` 优先 `src/search.ts`，回退 `dist/index.js`
- 运行一次查询：`tryQuery(label, query, limit)`
- 三种模式执行器：`runPrebuilt()`、`runRuntime()`、`runBuiltin()`
- 入口：`main()` 解析参数并串行执行

## 逐段说明与必要性
- 顶部 shebang `#!/usr/bin/env tsx`
  - 允许直接执行 TS 源码，简化开发体验。必要。
- `loadCreateSearchEngine()`
  - 动态优先加载源码，若不存在回退构建产物，保证开发与发布两套路径均可运行。必要。
- `assert(cond, msg)`
  - 轻量断言，失败抛出错误，节省外部依赖。必要且简单。
- `tryQuery()`
  - 在指定模式下构建引擎并跑一个查询，输出 top1 摘要，快速可视化校验。必要。
- `runPrebuilt()`
  - 验证预编译索引是否存在且非空，然后跑一次查询。必要。
- `runRuntime()`
  - 从 env 或 monorepo 默认路径加载 `apis.json`/`nav.json`，并校验存在与非空，再跑查询。必要。
- `runBuiltin()`
  - 验证内置兜底索引可用。必要。
- `main()`
  - 支持无参跑全模式，或只跑单一模式；异常时统一提示并设置 `exitCode`。必要。

## 不合理 / 可改进
- 类型断言：`return mod.createSearchEngine as CreateSearchEngine;`
  - 建议：在 `src/search.ts` 导出 `CreateSearchEngine` 类型，并在本文件 `import type { CreateSearchEngine } from '../src/search.js'`，避免 `as`。或用 `typeof import('../src/search.js').createSearchEngine` 推断。
- 多次重复加载引擎：每次 `tryQuery()` 都 `await loadCreateSearchEngine()`
  - 影响不大，但可在模式函数中缓存 `createSearchEngine`，避免重复动态导入。
- 结果健壮性：`results[0]` 读取之前已判断 `length`，OK；但可对 `results` 结构做更严格校验（name/title/score 类型）。

## 冗余检查
- 未发现明显冗余代码。

## 边界与健壮性建议
- 对 `process.env` 写入后建议在 `finally` 还原（若该脚本未来在长进程内复用）。
- 增加对 `limit` < 1、空查询的覆盖（目前由 `search` 内部自行处理）。
