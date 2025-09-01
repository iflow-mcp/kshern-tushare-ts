// 中文注释：MCP 资源处理器 - 提供 sdk:apis 和 sdk:api/<name> 资源
import { ReadResourceRequest, ReadResourceResult } from '@modelcontextprotocol/sdk/types.js';
import { SchemaManager } from './schema.js';
import { SearchEngine } from './search.js';
import { MCPErrorFactory, formatErrorForUser, isMCPError } from './errors.js';
import type { APISchema } from './types.js';

// 中文注释：资源处理器类
export class ResourceHandler {
  private readonly schemaManager: SchemaManager;
  private readonly searchEngine: SearchEngine;

  constructor(schemaManager: SchemaManager, searchEngine: SearchEngine) {
    this.schemaManager = schemaManager;
    this.searchEngine = searchEngine;
  }

  // 中文注释：处理资源读取请求
  async handleReadResource(request: ReadResourceRequest): Promise<ReadResourceResult> {
    try {
      const { uri } = request.params;

      if (uri === 'sdk:apis') {
        return await this.handleApisListResource();
      } else if (uri.startsWith('sdk:api/')) {
        const apiName = uri.substring('sdk:api/'.length);
        return await this.handleApiSchemaResource(apiName);
      } else {
        throw MCPErrorFactory.validation(`不支持的资源 URI: ${uri}`);
      }

    } catch (error) {
      const errorMessage = isMCPError(error)
        ? formatErrorForUser(error)
        : `读取资源失败: ${error instanceof Error ? error.message : String(error)}`;

      return {
        contents: [
          {
            uri: request.params.uri,
            mimeType: 'application/json',
            text: JSON.stringify({
              error: true,
              message: errorMessage,
              timestamp: new Date().toISOString()
            }, null, 2)
          }
        ]
      };
    }
  }

  // 中文注释：处理 sdk:apis 资源 - 返回所有 API 的精简列表
  private async handleApisListResource(): Promise<ReadResourceResult> {
    const [allAPIs, categories, recommendations, stats] = await Promise.all([
      this.searchEngine.getByCategory(),
      this.searchEngine.getCategories(),
      this.searchEngine.getRecommended(10),
      this.searchEngine.getStats()
    ]);

    // 构建分类到 API 的映射
    const apisByCategoryPairs: Array<[
      string,
      Array<{ name: string; title: string; schema_uri: string; usage_hint: string }>
    ]> = await Promise.all(categories.map(async (category) => {
      const categoryAPIs = await this.searchEngine.getByCategory(category);
      const value = categoryAPIs.map(api => ({
        name: api.name,
        title: api.title,
        schema_uri: `sdk:api/${api.name}`,
        usage_hint: `使用 sdk_schema 获取详细参数信息，然后用 sdk_call 调用`
      }));
      return [category, value];
    }));

    const apis_by_category: Record<string, Array<{ name: string; title: string; schema_uri: string; usage_hint: string }>> =
      Object.fromEntries(apisByCategoryPairs);

    const content: Record<string, unknown> = {
      resource_type: 'apis_list',
      description: 'Tushare API 接口完整列表 - 包含所有可用的数据接口',
      total_apis: allAPIs.length,
      categories,
      
      // 中文注释：推荐接口（最常用的）
      recommended: recommendations.map(rec => ({
        name: rec.name,
        title: rec.title,
        reason: rec.reason,
        schema_uri: `sdk:api/${rec.name}`
      })),
      
      // 中文注释：按分类组织的完整列表
      apis_by_category,
      
      // 中文注释：使用指南
      usage_guide: {
        getting_started: [
          '1. 使用 sdk_search 搜索相关接口: {"q": "股票日线"}',
          '2. 使用 sdk_schema 查看接口参数: {"api_name": "daily"}',
          '3. 使用 sdk_call 调用接口: {"api_name": "daily", "params": {...}}'
        ],
        common_patterns: [
          '股票数据: stock_basic → daily → daily_basic',
          '基金数据: fund_basic → fund_nav → fund_portfolio', 
          '财务数据: income → balancesheet → cashflow',
          '指数数据: index_basic → index_daily → index_weight'
        ],
        field_selection: [
          '使用 fields 参数指定返回字段: {"fields": ["ts_code", "close"]}',
          '使用 fields_preset 获取预设字段: {"fields_preset": "minimal"}',
          '支持的预设: minimal(核心字段), basic(常用字段), full(所有字段)'
        ],
        pagination: [
          '大量数据使用分页: {"paginate": true, "max_rows": 10000}',
          '手动分页: {"limit": 5000, "offset": 0}',
          '默认单次最多返回 5000 条记录'
        ]
      },
      
      // 中文注释：统计信息
      statistics: {
        total_apis: stats.totalAPIs,
        total_categories: stats.categories,
        last_updated: new Date().toISOString()
      }
    };

    return {
      contents: [
        {
          uri: 'sdk:apis',
          mimeType: 'application/json',
          text: JSON.stringify(content, null, 2)
        }
      ]
    };
  }

  // 中文注释：处理 sdk:api/<name> 资源 - 返回单个 API 的完整 Schema
  private async handleApiSchemaResource(apiName: string): Promise<ReadResourceResult> {
    const schema = await this.schemaManager.getSchema(apiName);
    
    if (!schema) {
      throw MCPErrorFactory.unknownAPI(apiName);
    }

    // 中文注释：生成详细的 API 文档
    const relatedAPIs = await this.findRelatedAPIs(apiName);

    const content: Record<string, unknown> = {
      resource_type: 'api_schema',
      api_name: schema.name,
      title: schema.title,
      description: schema.description,
      
      // 中文注释：完整的 JSON Schema
      input_schema: {
        type: 'object',
        title: `${schema.title} - 输入参数`,
        description: `调用 ${schema.name} 接口所需的参数`,
        properties: schema.inputs.reduce((props, input) => {
          props[input.name] = {
            type: input.type,
            description: input.description,
            ...(input.required && { required: true }),
            ...(input.example !== undefined && { example: input.example }),
          };
          return props;
        }, {} as Record<string, unknown>),
        required: schema.inputs.filter(input => input.required).map(input => input.name),
      },
      
      // 中文注释：输出字段详细说明
      output_schema: {
        type: 'array',
        title: `${schema.title} - 输出字段`,
        description: `${schema.name} 接口返回的字段说明`,
        items: {
          type: 'object',
          properties: schema.outputs.reduce((props, output) => {
            props[output.name] = {
              type: output.type,
              description: output.description,
            };
            return props;
          }, {} as Record<string, unknown>)
        }
      },
      
      // 中文注释：字段预设包
      field_presets: {
        description: '预定义的字段组合，用于减少返回数据量和提升性能',
        presets: schema.presets,
        usage: {
          minimal: '仅包含最核心的字段，适合快速查看',
          basic: '包含常用分析字段，适合大多数使用场景',
          full: '包含所有字段（等同于不指定 fields 参数）'
        }
      },
      
      // 中文注释：调用示例
      examples: this.generateCallExamples(schema),
      
      // 中文注释：相关接口推荐
      related_apis: relatedAPIs,
      
      // 中文注释：使用注意事项
      notes: this.generateUsageNotes(apiName),
      
      metadata: {
        last_updated: new Date().toISOString(),
        cache_ttl: 3600, // 1小时缓存
        version: '1.0'
      }
    };

    return {
      contents: [
        {
          uri: `sdk:api/${apiName}`,
          mimeType: 'application/json',
          text: JSON.stringify(content, null, 2)
        }
      ]
    };
  }

  // 中文注释：生成调用示例
  private generateCallExamples(schema: APISchema): Array<{ description: string; call: Record<string, unknown>; notes?: string }> {
    const examples: Array<{ description: string; call: Record<string, unknown>; notes?: string }> = [];
    
    // 中文注释：基础示例
    examples.push({
      description: '基础调用',
      call: {
        api_name: schema.name,
        params: this.generateExampleParams(schema)
      },
      notes: '返回所有可用字段'
    });
    
    // 中文注释：字段选择示例
    if (schema.presets?.minimal) {
      examples.push({
        description: '使用最小字段集',
        call: {
          api_name: schema.name,
          params: this.generateExampleParams(schema),
          fields_preset: 'minimal'
        },
        notes: `仅返回核心字段: ${schema.presets.minimal.join(', ')}`
      });
    }
    
    // 中文注释：自定义字段示例
    if (schema.outputs.length > 5) {
      const customFields = schema.outputs.slice(0, 3).map(o => o.name);
      examples.push({
        description: '自定义字段选择',
        call: {
          api_name: schema.name,
          params: this.generateExampleParams(schema),
          fields: customFields
        },
        notes: `仅返回指定字段: ${customFields.join(', ')}`
      });
    }
    
    // 中文注释：分页示例
    if (this.needsPagination(schema.name)) {
      examples.push({
        description: '分页获取数据',
        call: {
          api_name: schema.name,
          params: this.generateExampleParams(schema),
          fields_preset: 'basic',
          paginate: true,
          max_rows: 10000
        },
        notes: '自动分页获取大量数据，最多10000条'
      });
    }
    
    return examples;
  }

  // 中文注释：生成示例参数
  private generateExampleParams(schema: APISchema): Record<string, unknown> {
    const params: Record<string, unknown> = {};
    
    for (const input of schema.inputs) {
      if (input.example !== undefined) {
        params[input.name] = input.example;
      } else if (input.required) {
        params[input.name] = this.getDefaultExample(input.name, input.type);
      }
    }
    
    // 如果没有必填参数，添加 limit
    if (Object.keys(params).length === 0) {
      params.limit = 10;
    }
    
    return params;
  }

  // 中文注释：获取默认示例值
  private getDefaultExample(paramName: string, paramType: string): string | number {
    if (paramName === 'ts_code') return '000001.SZ';
    if (paramName === 'trade_date') return '20240101';
    if (paramName.includes('date')) return '20240101';
    if (paramName === 'limit') return 10;
    if (paramType === 'integer') return 100;
    if (paramType === 'number') return 100.0;
    return 'example';
  }

  // 中文注释：查找相关 API
  private async findRelatedAPIs(apiName: string): Promise<Array<{ name: string; title: string; relation: string }>> {
    // 简单的相关性规则
    const related: Array<{ name: string; title: string; relation: string }> = [];
    
    if (apiName.includes('basic')) {
      const baseName = apiName.replace('_basic', '');
      related.push(
        { name: `${baseName}_daily`, title: '日线数据', relation: '获取该标的的历史价格数据' },
        { name: `${baseName}_weekly`, title: '周线数据', relation: '获取该标的的周线数据' }
      );
    }
    
    if (apiName === 'stock_basic') {
      related.push(
        { name: 'daily', title: '股票日线', relation: '获取股票价格数据' },
        { name: 'daily_basic', title: '每日基本面', relation: '获取估值指标' },
        { name: 'income', title: '利润表', relation: '获取财务数据' }
      );
    }
    
    if (apiName === 'daily') {
      related.push(
        { name: 'daily_basic', title: '每日基本面', relation: '获取PE/PB等指标' },
        { name: 'adj_factor', title: '复权因子', relation: '价格复权计算' },
        { name: 'stock_basic', title: '股票基础信息', relation: '获取股票基本信息' }
      );
    }
    
    const filtered = await Promise.all(related.map(async (r) => {
      const schema = await this.schemaManager.getSchema(r.name);
      return schema ? r : null;
    }));
    return filtered.filter((r): r is { name: string; title: string; relation: string } => r !== null);
  }

  // 中文注释：生成使用注意事项
  private generateUsageNotes(apiName: string): string[] {
    const notes = [];
    
    // 通用注意事项
    notes.push('请确保传入正确的参数类型和格式');
    notes.push('日期格式统一使用 YYYYMMDD，如 20240101');
    
    // API特定注意事项
    if (apiName.includes('daily') || apiName.includes('basic')) {
      notes.push('数据量较大时建议使用 paginate: true 自动分页');
      notes.push('可使用 start_date 和 end_date 限制日期范围');
    }
    
    if (apiName.includes('stock')) {
      notes.push('股票代码格式：000001.SZ（深交所）或 600000.SH（上交所）');
    }
    
    if (apiName.includes('fund')) {
      notes.push('基金代码格式：000001.OF（开放式基金）');
    }
    
    if (apiName.includes('income') || apiName.includes('balance') || apiName.includes('cashflow')) {
      notes.push('财务数据按季度更新，建议按 end_date 查询');
      notes.push('数据存在一定延迟，最新季度数据可能未完整');
    }
    
    return notes;
  }

  // 中文注释：判断是否需要分页
  private needsPagination(apiName: string): boolean {
    const largeDataAPIs = ['stock_basic', 'daily', 'fund_basic', 'income', 'balancesheet', 'cashflow'];
    return largeDataAPIs.includes(apiName);
  }

  // 中文注释：获取支持的资源列表
  static getSupportedResources(): Array<{ uri: string; name: string; description: string }> {
    return [
      {
        uri: 'sdk:apis',
        name: 'API 列表',
        description: '所有可用 Tushare API 的完整列表和分类'
      },
      {
        uri: 'sdk:api/{api_name}',
        name: 'API Schema',
        description: '单个 API 的详细参数说明和使用示例'
      }
    ];
  }
}
