# tushare-docgen

> 面向 MCP 与 SDK 的文档/元数据生成器：抓取/规整 Tushare 接口说明，输出 JSON、类型与搜索索引。

## 目标
- __统一数据源__：将接口元数据（入参/出参/说明/预设字段）结构化，供 `@tushare/mcp` 与前端/脚本复用。
- __可搜索__：生成精简的搜索索引，支持在 MCP 中 `sdk_search` 快速定位 API。
- __类型友好__：为 SDK/应用生成类型定义，降低调用心智负担。

## 输入与依赖
- 依赖 Tushare 官方文档与接口描述页（由 `src/index.ts` 中的抓取/规整逻辑实现）。
- 运行时需网络访问；若网络受限，可先行提交已生成的 `out/` 产物作为降级数据源。

## 输出目录 `packages/tushare-docgen/out/`
- `apis.json`：接口全集元数据（约 0.9MB）。
- `nav.json`：导航树（供前端导航与选择）。
- `search-index.min.json`：搜索索引（供 MCP 与 Web 使用）。
- `mismatch.json`：抓取/比对时的差异报告，便于人工审校。

## 与 MCP 的关系
- `@tushare/mcp` 的资源与搜索依赖该输出：
  - 资源：`sdk:apis`、`sdk:api/<name>` 由 `SchemaManager` 读取 `apis.json`。
  - 搜索：`SearchEngine` 读取 `search-index.min.json`，用于 `sdk_search`。
- 若运行环境无网络，可将 `out/` 内容打包发布，以保障 MCP 自包含运行。

## 使用

```bash
# 生成全部产物（json + types + search-index）
pnpm run gen

# 仅生成 json
yarn gen:json  # 等价：pnpm run gen:json

# 从已有 json 生成 types 与 search-index（离线场景）
pnpm run gen:from-json

# 类型检查（不输出文件）
pnpm run typecheck
```

## 环境变量（可选）
- `DOCGEN_OUTPUT`：控制输出阶段，`json` / `types`（由脚本内读取）。
- `DOCGEN_STEP`：细粒度步骤控制（开发排错用）。

## 开发提示
- 源码目录：`packages/tushare-docgen/src/`
- 建议在修改抓取/规整逻辑后，先生成 `mismatch.json` 观察差异，再更新规则。

## 许可证
- 继承仓库根目录的 `LICENSE`（MIT）。
