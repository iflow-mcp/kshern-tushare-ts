// 中文注释：sdk.schema 工具实现 - 获取 API Schema 信息
import { CallToolRequest, CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { SchemaManager } from '../schema.js';
import { MCPErrorFactory, formatErrorForUser, isMCPError } from '../errors.js';
import type { APISchema } from '../types.js';

// 类型守卫：判断是否为普通对象（非数组、非 null）
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// 中文注释：工具参数 Schema
export const SCHEMA_TOOL_SCHEMA = {
  name: 'sdk_schema',
  description: '获取指定 API 的完整 Schema 信息，包括输入参数、输出字段、字段说明和预设包',
  inputSchema: {
    type: 'object',
    properties: {
      api_name: {
        type: 'string',
        description: 'API 接口名称，如 stock_basic、daily、fund_basic 等',
        examples: ['stock_basic', 'daily', 'fund_basic', 'income']
      }
    },
    required: ['api_name'],
    additionalProperties: false
  }
} as const;

// 中文注释：处理 sdk.schema 工具调用
export async function handleSchemaTool(
  schemaManager: SchemaManager,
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

    const apiNameRaw = 'api_name' in argsUnknown ? argsUnknown['api_name'] : undefined;
    if (typeof apiNameRaw !== 'string' || apiNameRaw.trim().length === 0) {
      throw MCPErrorFactory.validation('api_name 参数是必填的字符串');
    }
    const api_name = apiNameRaw;

    // 中文注释：获取 Schema
    const schema = await schemaManager.getSchema(api_name);
    
    if (!schema) {
      throw MCPErrorFactory.unknownAPI(api_name);
    }

    // 中文注释：构建详细的 Schema 响应
    const response = {
      api_name: schema.name,
      title: schema.title,
      description: schema.description,
      
      // 中文注释：输入参数 Schema
      input_schema: {
        type: 'object',
        properties: (() => {
          const props: Record<string, { type: string; description?: string; example?: unknown }> = {};
          for (const input of schema.inputs) {
            props[input.name] = {
              type: input.type,
              description: input.description,
              ...(input.example !== undefined && { example: input.example }),
            };
          }
          return props;
        })(),
        required: schema.inputs.filter(input => input.required).map(input => input.name),
      },
      
      // 中文注释：输出字段信息
      output_fields: schema.outputs.map(output => ({
        name: output.name,
        type: output.type,
        description: output.description,
      })),
      
      // 中文注释：字段预设包
      field_presets: schema.presets,
      
      // 中文注释：使用示例
      examples: generateUsageExamples(schema),
      
      // 中文注释：相关提示
      hints: [
        `使用 sdk_call 调用此 API: { "api_name": "${api_name}", "params": {...} }`,
        '可以使用 fields 参数指定返回字段，或使用 fields_preset 获取预设字段',
        '对于大量数据，建议使用 paginate: true 自动分页获取',
      ],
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
      : `获取 Schema 失败: ${error instanceof Error ? error.message : String(error)}`;

    // 从参数中提取 api_name（仅用于错误提示）
    let apiNameForError: string | undefined;
    const argsArg = request.params?.arguments;
    if (isRecord(argsArg) && typeof argsArg['api_name'] === 'string') {
      apiNameForError = argsArg['api_name'];
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            error: true,
            message: errorMessage,
            api_name: apiNameForError ?? 'unknown',
            available_apis_hint: '使用 sdk_search 或访问资源 sdk:apis 查看可用的 API 列表',
            timestamp: new Date().toISOString()
          }, null, 2)
        }
      ],
      isError: true
    };
  }
}

// 中文注释：生成使用示例
function generateUsageExamples(schema: APISchema): Array<{ description: string; call: Record<string, unknown> }> {
  const examples: Array<{ description: string; call: Record<string, unknown> }> = [];
  
  // 中文注释：基础调用示例
  const basicExample = {
    description: '基础调用（返回所有字段）',
    call: {
      api_name: schema.name,
      params: generateExampleParams(schema)
    }
  };
  examples.push(basicExample);
  
  // 中文注释：字段选择示例
  if (schema.presets?.minimal) {
    const fieldsExample = {
      description: '使用最小字段集',
      call: {
        api_name: schema.name,
        params: generateExampleParams(schema),
        fields_preset: 'minimal'
      }
    };
    examples.push(fieldsExample);
  }
  
  // 中文注释：分页示例
  if (needsPagination(schema.name)) {
    const paginationExample = {
      description: '分页获取大量数据',
      call: {
        api_name: schema.name,
        params: generateExampleParams(schema),
        fields_preset: 'basic',
        paginate: true,
        max_rows: 10000
      }
    };
    examples.push(paginationExample);
  }
  
  return examples;
}

// 中文注释：生成示例参数
function generateExampleParams(schema: APISchema): Record<string, unknown> {
  const params: Record<string, unknown> = {};
  
  // 中文注释：为每个输入参数生成示例值
  for (const input of schema.inputs) {
    if (input.example !== undefined) {
      params[input.name] = input.example;
    } else if (input.required) {
      // 为必填参数生成默认示例
      params[input.name] = generateDefaultExample(input.name, input.type);
    }
  }
  
  // 中文注释：如果没有必填参数，添加常用的限制参数
  if (Object.keys(params).length === 0) {
    params.limit = 10;
  }
  
  return params;
}

// 中文注释：为参数生成默认示例值
function generateDefaultExample(paramName: string, paramType: string): string | number {
  // 中文注释：根据参数名称和类型生成合适的示例
  if (paramName === 'ts_code') {
    return '000001.SZ';
  } else if (paramName === 'trade_date') {
    return '20240101';
  } else if (paramName.includes('date')) {
    return '20240101';
  } else if (paramName === 'limit') {
    return 10;
  } else if (paramName === 'offset') {
    return 0;
  } else if (paramType === 'integer') {
    return 10;
  } else if (paramType === 'number') {
    return 100.0;
  } else {
    return 'example_value';
  }
}

// 中文注释：判断是否需要分页示例
function needsPagination(apiName: string): boolean {
  // 中文注释：这些 API 通常返回大量数据，需要分页
  const largeDataAPIs = ['stock_basic', 'daily', 'fund_basic', 'income', 'balancesheet', 'cashflow'];
  return largeDataAPIs.includes(apiName);
}
