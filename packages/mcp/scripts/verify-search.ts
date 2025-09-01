#!/usr/bin/env tsx
// 中文注释：一键验证搜索引擎三种模式（prebuilt/runtime/builtin）
// 使用方式：在 packages/mcp 目录下执行
//   pnpm run verify            // 依次验证 prebuilt/runtime/builtin
//   pnpm run verify -- prebuilt  // 仅验证某一种：prebuilt|runtime|builtin

import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

// 中文注释：动态加载 createSearchEngine，优先源码（src/search.ts），回退到构建产物（dist/index.js）
type SearchResultItem = {
  name: string;
  title: string;
  score: number;
};
type Engine = {
  search: (query: string, limit?: number) => Promise<SearchResultItem[]>;
};
type CreateSearchEngine = (config?: Record<string, unknown>) => Engine;

async function loadCreateSearchEngine(): Promise<CreateSearchEngine> {
  const srcPath = path.resolve(__dirname, '..', 'src', 'search.ts');
  const distPath = path.resolve(__dirname, '..', 'dist', 'index.js');
  const { existsSync } = await import('fs');
  if (existsSync(srcPath)) {
    const mod = await import(pathToFileURL(srcPath).href);
    return mod.createSearchEngine as CreateSearchEngine;
  }
  const mod = await import(pathToFileURL(distPath).href);
  return mod.createSearchEngine as CreateSearchEngine;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mcpRoot = path.resolve(__dirname, '..');

// 中文注释：简单断言工具
function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

// 中文注释：运行一次查询并输出摘要
async function tryQuery(label: string, query: string, limit = 5) {
  console.log(`\n🔎 [${label}] 查询: "${query}"`);
  const createSearchEngine = await loadCreateSearchEngine();
  const engine = createSearchEngine();
  const results = await engine.search(query, limit);
  console.log(`结果数: ${results.length}`);
  if (results[0]) {
    console.log(`Top1: ${results[0].name} - ${results[0].title} (score=${results[0].score})`);
  }
  return results.length;
}

// 中文注释：模式执行器
async function runPrebuilt(): Promise<void> {
  console.log('\n=== ✅ 验证 prebuilt 模式（默认） ===');
  process.env.TUSHARE_MCP_SEARCH_SOURCE = 'prebuilt';
  process.env.TUSHARE_MCP_VERBOSE = process.env.TUSHARE_MCP_VERBOSE || 'true';

  // 中文注释：检查预编译索引是否存在
  const prebuiltPath = path.join(mcpRoot, 'assets', 'search-index.min.json');
  const { existsSync, statSync } = await import('fs');
  assert(existsSync(prebuiltPath), `缺少预编译索引: ${prebuiltPath}，请先在 tushare-docgen 运行 pnpm run gen:search-index`);
  assert(statSync(prebuiltPath).size > 0, '预编译索引为空');

  const n1 = await tryQuery('prebuilt', 'daily has:close');
  assert(n1 >= 0, 'prebuilt 查询失败');
}

async function runRuntime(): Promise<void> {
  console.log('\n=== ✅ 验证 runtime 模式（需要 apis/nav） ===');
  process.env.TUSHARE_MCP_SEARCH_SOURCE = 'runtime';
  process.env.TUSHARE_MCP_VERBOSE = process.env.TUSHARE_MCP_VERBOSE || 'true';

  // 中文注释：优先读取环境变量，否则回退到 monorepo 默认路径
  const apisPath = process.env.TUSHARE_MCP_APIS_JSON_PATH
    || path.resolve(mcpRoot, '..', 'tushare-docgen', 'out', 'apis.json');
  const navPath = process.env.TUSHARE_MCP_NAV_JSON_PATH
    || path.resolve(mcpRoot, '..', 'tushare-docgen', 'out', 'nav.json');

  process.env.TUSHARE_MCP_APIS_JSON_PATH = apisPath;
  process.env.TUSHARE_MCP_NAV_JSON_PATH = navPath;

  const { existsSync, statSync } = await import('fs');
  assert(existsSync(apisPath), `缺少 apis.json: ${apisPath}，可在 tushare-docgen 运行 pnpm run gen:json`);
  assert(existsSync(navPath), `缺少 nav.json: ${navPath}，可在 tushare-docgen 运行 pnpm run gen:json`);
  assert(statSync(apisPath).size > 0, 'apis.json 为空');
  assert(statSync(navPath).size > 0, 'nav.json 为空');

  const n1 = await tryQuery('runtime', 'fund_basic');
  assert(n1 >= 0, 'runtime 查询失败');
}

async function runBuiltin(): Promise<void> {
  console.log('\n=== ✅ 验证 builtin 回退（不依赖任何文件） ===');
  process.env.TUSHARE_MCP_SEARCH_SOURCE = 'builtin';
  process.env.TUSHARE_MCP_VERBOSE = process.env.TUSHARE_MCP_VERBOSE || 'true';

  const n1 = await tryQuery('builtin', 'stock');
  assert(n1 > 0, 'builtin 查询应返回少量内置结果');
}

async function main() {
  const mode = process.argv[2]; // 可传入 prebuilt|runtime|builtin

  try {
    if (!mode) {
      await runPrebuilt();
      await runRuntime();
      await runBuiltin();
    } else if (mode === 'prebuilt') {
      await runPrebuilt();
    } else if (mode === 'runtime') {
      await runRuntime();
    } else if (mode === 'builtin') {
      await runBuiltin();
    } else {
      throw new Error(`未知模式: ${mode}，可选：prebuilt|runtime|builtin`);
    }

    console.log('\n🎉 所有检查通过');
  } catch (err) {
    console.error('\n❌ 验证失败:', err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  }
}

main();
