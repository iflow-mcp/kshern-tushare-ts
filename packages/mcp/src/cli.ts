#!/usr/bin/env node
// 中文注释：CLI 入口文件 - 处理命令行参数并启动 MCP 服务器

import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig, validateConfig, type CLIArgs } from './env.js';
import { createAndRunServer } from './server.js';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

// 中文注释：命令行参数定义
const CLI_OPTIONS = {
  token: {
    type: 'string' as const,
    short: 't',
    description: 'Tushare API Token (优先级高于环境变量)'
  },
  verbose: {
    type: 'boolean' as const,
    short: 'v',
    description: '启用详细日志输出'
  },
  stdio: {
    type: 'boolean' as const,
    description: '使用 STDIO 传输模式 (MCP 标准)'
  },
  help: {
    type: 'boolean' as const,
    short: 'h',
    description: '显示帮助信息'
  }
};

// 中文注释：显示帮助信息
function showHelp(): void {
  console.log(`
@tushare/mcp - Tushare Model Context Protocol 服务器

用法:
  tushare-mcp [选项]

选项:
  -t, --token <token>     Tushare API Token (也可通过环境变量 TUSHARE_TOKEN 设置)
  -v, --verbose           启用详细日志输出
      --stdio             使用 STDIO 传输模式 (默认且推荐)
  -h, --help              显示此帮助信息

环境变量:
  TUSHARE_TOKEN                    Tushare API Token
  TUSHARE_MCP_POPULAR_TOOLS       热门工具数量 (默认: 20, 0=关闭)
  TUSHARE_MCP_MAX_CONCURRENCY     最大并发数 (默认: 1) 
  TUSHARE_MCP_TIMEOUT_MS          请求超时毫秒 (默认: 30000)
  TUSHARE_MCP_RETRY               最大重试次数 (默认: 3)
  TUSHARE_MCP_BACKOFF_MS          退避基础毫秒 (默认: 200)
  TUSHARE_MCP_VERBOSE             详细日志 (true/false)
  TUSHARE_MCP_STDIO               是否启用 STDIO 传输 (默认: true)

示例:
  # 使用环境变量中的 Token
  export TUSHARE_TOKEN="your_token_here"
  tushare-mcp --stdio

  # 通过命令行参数指定 Token
  tushare-mcp --token "your_token_here" --verbose

  # MCP 客户端配置示例 (~/.codeium/windsurf/mcp_config.json):
  {
    "mcpServers": {
      "tushare": {
        "command": "npx",
        "args": [
          "@tushare/mcp@0.1.15",
          "--stdio",
          "--verbose"
        ],
        "env": {
          "TUSHARE_TOKEN": "your_token_here"
        }
      }
    }
  }

更多信息:
  - 项目地址: https://github.com/kshern/tushare-ts
  - 工具说明: 使用 sdk.search、sdk.schema、sdk.call 三个工具调用 100+ Tushare API
  - 资源访问: sdk:apis (API列表)、sdk:api/<name> (单个API详情)
`);
}


// 中文注释：主函数
async function main(): Promise<void> {
  try {
    // 中文注释：解析命令行参数
    // 中文注释：pnpm run 会注入 '--' 参数，需要过滤掉
    const argv = process.argv.slice(2);
    const filteredArgv = argv[0] === '--' ? argv.slice(1) : argv;

    const { values: args } = parseArgs({
      args: filteredArgv,
      options: CLI_OPTIONS,
      allowPositionals: false,
    });

    const cliArgs = args as CLIArgs;

    // 中文注释：处理帮助和版本
    if (cliArgs.help) {
      showHelp();
      return;
    }

    // 中文注释：加载和验证配置
    const config = loadConfig(cliArgs);
    validateConfig(config);

    // 中文注释：显示启动信息
    if (config.verbose) {
      console.error('='.repeat(60));
      console.error('🚀 启动 Tushare MCP 服务器');
      console.error('='.repeat(60));
      console.error(`版本: ${pkg.name} v${pkg.version}`);
      console.error(`Token: ${config.token.substring(0, 8)}***`);
      console.error(`热门工具: ${config.popularTools}`);
      console.error(`最大并发: ${config.maxConcurrency}`);
      console.error(`请求超时: ${config.timeoutMs}ms`);
      console.error(`最大重试: ${config.maxRetries}`);
      console.error(`详细日志: ${config.verbose ? '启用' : '关闭'}`);
      console.error(`传输模式: ${config.stdio ? 'STDIO' : '关闭(不支持)'}`);
      console.error('='.repeat(60));
    }

    // 中文注释：创建并运行服务器
    const server = await createAndRunServer(config);

    // 中文注释：显示统计信息
    if (config.verbose) {
      const stats = await server.getStats();
      console.error(`✅ 服务器已启动`);
      console.error(`📊 统计: ${stats.tools} 个工具, ${stats.resources} 个资源, ${stats.apis} 个API`);
      console.error(`🔍 可用分类: ${stats.categories} 个`);
      console.error('🎯 主要功能:');
      console.error('   • sdk.search - 关键词搜索 API');
      console.error('   • sdk.schema - 获取 API 参数说明');
      console.error('   • sdk.call   - 调用 API 获取数据');
      console.error('📚 资源访问:');
      console.error('   • sdk:apis        - 完整 API 列表');
      console.error('   • sdk:api/<name>  - 单个 API 详情');
      console.error('='.repeat(60));
      console.error('✨ 服务器运行中，按 Ctrl+C 停止...');
    }

  } catch (error) {
    // 中文注释：错误处理
    if (error instanceof Error) {
      console.error(`❌ 启动失败: ${error.message}`);
      if (process.env.TUSHARE_MCP_VERBOSE === 'true' || process.env.TUSHARE_MCP_VERBOSE === '1') {
        console.error(error.stack);
      }
      
      // 提供常见问题的解决建议
      if (error.message.includes('Token')) {
        console.error('\n💡 解决方案:');
        console.error('   1. 设置环境变量: export TUSHARE_TOKEN="your_token"');
        console.error('   2. 或使用参数: tushare-mcp --token "your_token"');
        console.error('   3. 获取 Token: https://tushare.pro/register');
        process.exit(2);
      } else if (error.message.includes('popularTools') || error.message.includes('maxConcurrency')) {
        console.error('\n💡 配置问题，请检查环境变量值是否在有效范围内');
        process.exit(3);
      }
    } else {
      console.error(`❌ 未知错误:`, error);
    }
    
    process.exit(1);
  }
}

// 中文注释：处理未捕获的异常
process.on('uncaughtException', (error) => {
  console.error('❌ 未捕获异常:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('❌ 未处理的 Promise 拒绝:', reason);
  process.exit(1);
});

// 中文注释：启动应用
main().catch((error) => {
  console.error('❌ 启动失败:', error);
  process.exit(1);
});
