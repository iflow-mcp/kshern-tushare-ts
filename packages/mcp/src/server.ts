// 中文注释：MCP 服务器主实现 - 注册工具和资源
import { createRequire } from 'node:module';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { MCPConfig } from './env.js';
import { SDKCaller } from './caller.js';
import { SchemaManager } from './schema.js';
import { SearchEngine } from './search.js';
import { ResourceHandler } from './resources.js';

// 中文注释：导入工具处理器
import { CALL_TOOL_SCHEMA, handleCallTool } from './tools/call.js';
import { SCHEMA_TOOL_SCHEMA, handleSchemaTool } from './tools/schema.js';
import { SEARCH_TOOL_SCHEMA, handleSearchTool } from './tools/search.js';

// 中文注释：MCP 服务器类
export class TushareMCPServer {
  private readonly server: Server;
  private readonly config: MCPConfig;
  private readonly sdkCaller: SDKCaller;
  private readonly schemaManager: SchemaManager;
  private readonly searchEngine: SearchEngine;
  private readonly resourceHandler: ResourceHandler;

  constructor(config: MCPConfig) {
    this.config = config;
    
    // 中文注释：初始化服务器
    this.server = new Server(
      {
        name: pkg.name,
        version: pkg.version,
      },
      {
        capabilities: {
          tools: {},
          resources: {},
        },
      }
    );

    // 中文注释：初始化核心组件
    this.sdkCaller = new SDKCaller(config.token, {
      windowMs: 1000,
      maxRequests: 80,
      maxRetries: config.maxRetries,
      backoffBaseMs: config.backoffBaseMs,
      timeoutMs: config.timeoutMs,
    });

    this.schemaManager = new SchemaManager(config.verbose);
    this.searchEngine = new SearchEngine({
      verbose: config.verbose,
      popularToolsCount: config.popularTools
    });
    this.resourceHandler = new ResourceHandler(this.schemaManager, this.searchEngine);

    // 中文注释：注册处理器
    this.registerHandlers();
  }

  // 中文注释：注册所有处理器
  private registerHandlers(): void {
    // 中文注释：注册工具列表处理器
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      const tools = [
        CALL_TOOL_SCHEMA,
        SCHEMA_TOOL_SCHEMA,
        SEARCH_TOOL_SCHEMA,
      ];

      if (this.config.verbose) {
        console.log(`注册了 ${tools.length} 个工具`);
      }

      return { tools };
    });

    // 中文注释：注册工具调用处理器
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      if (this.config.verbose) {
        console.log(`调用工具: ${request.params.name}`);
      }

      switch (request.params.name) {
        case 'sdk_call':
          return await handleCallTool(this.sdkCaller, request);
        
        case 'sdk_schema':
          return await handleSchemaTool(this.schemaManager, request);
        
        case 'sdk_search':
          return await handleSearchTool(this.searchEngine, request);
        
        default:
          throw new Error(`未知工具: ${request.params.name}`);
      }
    });

    // 中文注释：注册资源列表处理器
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => {
      const resources = ResourceHandler.getSupportedResources().map(resource => ({
        uri: resource.uri,
        name: resource.name,
        description: resource.description,
        mimeType: 'application/json',
      }));

      if (this.config.verbose) {
        console.log(`提供 ${resources.length} 个资源`);
      }

      return { resources };
    });

    // 中文注释：注册资源读取处理器
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      if (this.config.verbose) {
        console.log(`读取资源: ${request.params.uri}`);
      }

      return await this.resourceHandler.handleReadResource(request);
    });

    // 中文注释：错误处理
    this.server.onerror = (error) => {
      console.error('MCP 服务器错误:', error);
    };
  }

  // 中文注释：启动服务器（STDIO 模式）
  async runStdio(): Promise<void> {
    if (!this.config.stdio) {
      throw new Error('当前仅支持 STDIO 传输，请使用 --stdio 或设置 TUSHARE_MCP_STDIO=true');
    }
    
    try {
      // 预初始化组件，确保所有依赖都正常
      await this.initializeComponents();
      
      const transport = new StdioServerTransport();
      
      if (this.config.verbose) {
        console.error('启动 Tushare MCP 服务器 (传输: STDIO)...');
        console.error(`配置: 热门工具=${this.config.popularTools}, 超时=${this.config.timeoutMs}ms`);
      }

      await this.server.connect(transport);
      
      if (this.config.verbose) {
        console.error('MCP 服务器已启动，等待连接...');
      }

      // 中文注释：保持进程存活直至 STDIN 关闭（某些环境下如 npx 无客户端连接会立即退出）
      if (typeof process.stdin.resume === 'function') {
        process.stdin.resume();
        if (this.config.verbose) {
          console.error('STDIN 已保持活跃，等待 MCP 客户端握手...');
        }
      }
    } catch (error) {
      if (this.config.verbose) {
        console.error('❌ STDIO 服务器启动失败:', error);
      }
      throw error;
    }
  }

  // 中文注释：预初始化所有组件
  private async initializeComponents(): Promise<void> {
    try {
      // 初始化搜索引擎（这会触发索引加载）
      await this.searchEngine.getStats();
      if (this.config.verbose) {
        console.error('🔍 搜索引擎初始化完成');
      }
    } catch (error) {
      if (this.config.verbose) {
        console.error('⚠️  搜索引擎初始化失败，将使用内置索引:', error);
      }
      // 不抛出错误，允许使用内置索引继续运行
    }
  }

  // 中文注释：优雅关闭
  async shutdown(): Promise<void> {
    if (this.config.verbose) {
      console.error('正在关闭 MCP 服务器...');
    }
    
    await this.server.close();
    
    if (this.config.verbose) {
      console.error('MCP 服务器已关闭');
    }
  }

  // 中文注释：获取服务器统计信息
  async getStats(): Promise<{
    tools: number;
    resources: number;
    apis: number;
    categories: number;
  }> {
    const searchStats = await this.searchEngine.getStats();
    const categories = await this.searchEngine.getCategories();
    return {
      tools: 3, // sdk_call, sdk_schema, sdk_search
      resources: ResourceHandler.getSupportedResources().length,
      apis: searchStats.totalAPIs,
      categories: categories.length,
    };
  }
}

// 中文注释：创建和启动服务器的便捷函数
export async function createAndRunServer(config: MCPConfig): Promise<TushareMCPServer> {
  const server = new TushareMCPServer(config);
  
  // 中文注释：设置优雅关闭处理
  const shutdown = async () => {
    await server.shutdown();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
  process.on('SIGQUIT', shutdown);

  // 中文注释：启动服务器
  await server.runStdio();
  
  return server;
}
