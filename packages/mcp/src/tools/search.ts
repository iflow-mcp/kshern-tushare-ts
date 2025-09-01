// 中文注释：sdk.search 工具实现 - API 关键词搜索
import { CallToolRequest, CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { SearchEngine } from '../search.js';
import { MCPErrorFactory, formatErrorForUser, isMCPError } from '../errors.js';

// 类型守卫：判断是否为普通对象（非数组、非 null）
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// 中文注释：工具参数 Schema
export const SEARCH_TOOL_SCHEMA = {
  name: 'sdk_search',
  description: 'Tushare API 关键词搜索 - 根据关键词查找相关的 API 接口',
  inputSchema: {
    type: 'object',
    properties: {
      q: {
        type: 'string',
        description: '搜索关键词，支持中英文，如：股票、日线、基金、财务报表等',
        examples: ['股票基础信息', '日线数据', '基金净值', '财务报表', 'daily', 'fund']
      },
      limit: {
        type: 'integer',
        description: '返回结果数量限制',
        minimum: 1,
        maximum: 50,
        default: 10
      },
      category: {
        type: 'string',
        description: '按分类筛选（可选）',
        enum: ['股票数据', '基金数据', '财务数据', '指数数据', '资金数据', '市场数据', '公司行为']
      },
      mode: {
        type: 'string',
        description: '搜索模式',
        enum: ['search', 'recommend', 'category', 'similar'],
        default: 'search'
      },
      partial_name: {
        type: 'string',
        description: '部分 API 名称（mode=similar 时使用）',
        examples: ['stock', 'fund', 'income']
      }
    },
    required: ['q'],
    additionalProperties: false
  }
} as const;

// 中文注释：处理 sdk.search 工具调用
export async function handleSearchTool(
  searchEngine: SearchEngine,
  request: CallToolRequest
): Promise<CallToolResult> {
  try {
    // 中文注释：参数验证
    if (!request.params.arguments || typeof request.params.arguments !== 'object') {
      throw MCPErrorFactory.validation('工具参数(arguments)必须是对象');
    }

    const argsUnknown = request.params.arguments;
    if (!isRecord(argsUnknown)) {
      throw MCPErrorFactory.validation('工具参数(arguments)必须是对象');
    }

    // 读取并校验参数
    const qRaw = 'q' in argsUnknown ? argsUnknown['q'] : undefined;
    if (typeof qRaw !== 'string' || qRaw.trim().length === 0) {
      throw MCPErrorFactory.validation('q 参数是必填的字符串');
    }
    const q = qRaw;

    let searchLimit = 10;
    const limitRaw = 'limit' in argsUnknown ? argsUnknown['limit'] : undefined;
    if (typeof limitRaw === 'number' && Number.isFinite(limitRaw)) {
      searchLimit = Math.min(Math.max(limitRaw, 1), 50);
    }

    const categoryRaw = 'category' in argsUnknown ? argsUnknown['category'] : undefined;
    const modeRaw = 'mode' in argsUnknown ? argsUnknown['mode'] : 'search';
    const searchMode = typeof modeRaw === 'string' ? modeRaw : 'search';
    const partialNameRaw = 'partial_name' in argsUnknown ? argsUnknown['partial_name'] : undefined;

    let response: Record<string, unknown>;

    // 中文注释：根据搜索模式执行不同的搜索逻辑
    switch (searchMode) {
      case 'search': {
        // 中文注释：关键词搜索
        const results = await searchEngine.search(q, searchLimit);
        response = {
          mode: 'search',
          query: q,
          total_results: results.length,
          results: results.map(result => ({
            api_name: result.name,
            title: result.title,
            description: result.description,
            relevance_score: result.score,
            common_fields: result.commonFields,
            usage_hint: `使用 sdk_call 调用: {"api_name": "${result.name}", "params": {...}}`
          })),
          next_steps: results.length > 0 ? [
            `使用 sdk_schema 获取 ${results[0].name} 的详细参数信息`,
            `使用 sdk_call 调用选中的 API 获取数据`
          ] : [
            '尝试使用不同的关键词进行搜索',
            '使用 mode: "category" 浏览所有分类',
            '使用 mode: "recommend" 查看推荐接口'
          ]
        };
        break;
      }

      case 'recommend': {
        // 中文注释：推荐接口
        const recommendations = await searchEngine.getRecommended(searchLimit);
        const categories = await searchEngine.getCategories();
        response = {
          mode: 'recommend',
          total_results: recommendations.length,
          recommendations: recommendations.map(rec => ({
            api_name: rec.name,
            title: rec.title,
            recommendation_reason: rec.reason,
            usage_hint: `使用 sdk_schema 查看参数，然后用 sdk_call 调用`
          })),
          categories
        };
        break;
      }

      case 'category': {
        // 中文注释：按分类浏览
        const categoryFilter = typeof categoryRaw === 'string' ? categoryRaw : undefined;
        const apis = await searchEngine.getByCategory(categoryFilter);
        const limitedResults = apis.slice(0, searchLimit);
        const categories = await searchEngine.getCategories();
        
        response = {
          mode: 'category',
          category: categoryFilter || '全部分类',
          total_results: limitedResults.length,
          total_available: apis.length,
          results: limitedResults,
          available_categories: categories
        };
        break;
      }

      case 'similar': {
        // 中文注释：相似 API 名称查找
        const partialNameStr = (typeof partialNameRaw === 'string' ? partialNameRaw : undefined) || q;
        if (typeof partialNameStr !== 'string') {
          throw MCPErrorFactory.validation('similar 模式需要提供 partial_name 参数');
        }
        
        const similarAPIs = await searchEngine.findSimilarAPIs(partialNameStr, searchLimit);
        response = {
          mode: 'similar',
          partial_name: partialNameStr,
          total_results: similarAPIs.length,
          similar_apis: similarAPIs.map(apiName => ({
            api_name: apiName,
            usage_hint: `使用 sdk_schema 查看 ${apiName} 的详细信息`
          }))
        };
        break;
      }

      default:
        throw MCPErrorFactory.validation(`不支持的搜索模式: ${searchMode}`);
    }

    // 中文注释：添加统计信息
    const stats = await searchEngine.getStats();
    response = {
      ...response,
      search_stats: {
        total_apis: stats.totalAPIs,
        total_categories: stats.categories,
        search_timestamp: new Date().toISOString()
      }
    };

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(response, null, 2)
        }
      ]
    };

  } catch (error) {
    // 中文注释：错误处理
    const errorMessage = isMCPError(error)
      ? formatErrorForUser(error)
      : `搜索失败: ${error instanceof Error ? error.message : String(error)}`;

    // 尝试从参数中提取查询关键词（仅用于错误提示）
    let queryValue: string | undefined;
    const argsArg = request.params?.arguments;
    if (isRecord(argsArg) && typeof argsArg['q'] === 'string') {
      queryValue = argsArg['q'];
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            error: true,
            message: errorMessage,
            query: queryValue ?? 'unknown',
            suggestions: [
              '尝试使用更具体的关键词',
              '使用 mode: "recommend" 查看推荐接口',
              '使用 mode: "category" 浏览分类'
            ],
            timestamp: new Date().toISOString()
          }, null, 2)
        }
      ],
      isError: true
    };
  }
}
