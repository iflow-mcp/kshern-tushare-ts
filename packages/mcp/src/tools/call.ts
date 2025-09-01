// 中文注释：sdk.call 工具实现 - MCP 通用调用器
import { CallToolRequest, CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { APICallParams } from '../types.js';
import { SDKCaller } from '../caller.js';
import { MCPErrorFactory, formatErrorForUser, isMCPError } from '../errors.js';

// 类型守卫：判断是否为普通对象（非数组、非 null）
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// 类型守卫：判断是否为字符串数组
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(v => typeof v === 'string');
}

// 中文注释：工具参数 Schema
export const CALL_TOOL_SCHEMA = {
  name: 'sdk_call',
  description: 'Tushare API 通用调用器 - 支持所有 Tushare Pro 接口调用、分页、字段选择',
  inputSchema: {
    type: 'object',
    properties: {
      api_name: {
        type: 'string',
        description: 'API 接口名称，如 stock_basic、daily、fund_basic 等',
        examples: ['stock_basic', 'daily', 'fund_basic', 'income']
      },
      params: {
        type: 'object',
        description: 'API 调用参数对象，具体参数请使用 sdk.schema 查看',
        additionalProperties: true,
        examples: [
          { limit: 10 },
          { ts_code: '000001.SZ', start_date: '20240101', end_date: '20240331' }
        ]
      },
      fields: {
        type: 'array',
        items: { type: 'string' },
        description: '指定返回字段列表，不指定则返回所有字段',
        examples: [['ts_code', 'name', 'close'], ['ts_code', 'trade_date', 'open', 'high', 'low', 'close']]
      },
      fields_preset: {
        type: 'string',
        enum: ['minimal', 'basic', 'full'],
        description: '字段预设包：minimal(核心字段)、basic(常用字段)、full(所有字段)'
      },
      paginate: {
        type: 'boolean',
        description: '是否自动分页获取全部数据',
        default: false
      },
      limit: {
        type: 'integer',
        description: '单次请求返回条数限制',
        minimum: 1,
        maximum: 5000,
        default: 5000
      },
      offset: {
        type: 'integer',
        description: '数据偏移量（分页起始位置）',
        minimum: 0,
        default: 0
      },
      max_rows: {
        type: 'integer',
        description: '分页模式下最大累积获取条数',
        minimum: 1,
        maximum: 100000,
        default: 50000
      },
      transform: {
        type: 'string',
        enum: ['object', 'raw'],
        description: '数据格式：object(对象数组) 或 raw(二维表)',
        default: 'object'
      }
    },
    required: ['api_name', 'params'],
    additionalProperties: false
  }
} as const;

// 中文注释：处理 sdk.call 工具调用
export async function handleCallTool(
  caller: SDKCaller,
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

    const paramsRaw = 'params' in argsUnknown ? argsUnknown['params'] : undefined;
    if (!isRecord(paramsRaw)) {
      throw MCPErrorFactory.validation('params 参数是必填的对象');
    }

    const fieldsRaw = 'fields' in argsUnknown ? argsUnknown['fields'] : undefined;
    const fields = isStringArray(fieldsRaw) ? fieldsRaw : undefined;

    const presetRaw = 'fields_preset' in argsUnknown ? argsUnknown['fields_preset'] : undefined;
    const fields_preset = presetRaw === 'minimal' || presetRaw === 'basic' || presetRaw === 'full'
      ? presetRaw
      : undefined;

    const paginate = Boolean('paginate' in argsUnknown ? argsUnknown['paginate'] : false);
    const limitRaw = 'limit' in argsUnknown ? argsUnknown['limit'] : undefined;
    const offsetRaw = 'offset' in argsUnknown ? argsUnknown['offset'] : undefined;
    const maxRowsRaw = 'max_rows' in argsUnknown ? argsUnknown['max_rows'] : undefined;
    const transformRaw = 'transform' in argsUnknown ? argsUnknown['transform'] : undefined;

    const callParams: APICallParams = {
      api_name,
      params: paramsRaw,
      fields,
      fields_preset,
      paginate,
      limit: typeof limitRaw === 'number' ? limitRaw : 5000,
      offset: typeof offsetRaw === 'number' ? offsetRaw : 0,
      max_rows: typeof maxRowsRaw === 'number' ? maxRowsRaw : 50000,
      transform: transformRaw === 'raw' ? 'raw' : 'object',
    };

    // 中文注释：执行调用
    const data = await caller.call(callParams);
    
    // 中文注释：获取限流状态
    const rateLimitStatus = caller.getRateLimitStatus();

    // 中文注释：构建响应
    const response = {
      api_name,
      total_rows: data.length,
      data,
      metadata: {
        paginated: paginate,
        transform: callParams.transform,
        fields_used: callParams.fields || '所有字段',
        rate_limit: {
          remaining: rateLimitStatus.remaining,
          reset_time: new Date(rateLimitStatus.resetTime).toISOString(),
        }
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
      : `调用失败: ${error instanceof Error ? error.message : String(error)}`;

    // 中文注释：从参数中提取 api_name（用于错误提示）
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
            timestamp: new Date().toISOString()
          }, null, 2)
        }
      ],
      isError: true
    };
  }
}
