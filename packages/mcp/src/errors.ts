// 中文注释：统一错误处理与工厂函数
import { MCPError, MCPErrorLevel } from './types.js';

// 中文注释：创建标准化 MCP 错误的工厂类
export class MCPErrorFactory {
  // 中文注释：验证错误 - 用于参数校验失败
  static validation(message: string, hint?: string, detail?: unknown): MCPError {
    return {
      code: 'VALIDATION_ERROR',
      message,
      level: 'validation',
      hint,
      detail,
      retryable: false,
    };
  }

  // 中文注释：认证错误 - 用于 Token 相关问题
  static auth(message: string, hint?: string): MCPError {
    return {
      code: 'AUTH_ERROR',
      message,
      level: 'auth',
      hint: hint || '请检查 TUSHARE_TOKEN 环境变量是否正确设置',
      retryable: false,
    };
  }

  // 中文注释：限流错误 - 用于请求频率过高
  static rateLimit(message: string, retryAfter?: number): MCPError {
    return {
      code: 'RATE_LIMIT_ERROR',
      message,
      level: 'rateLimit',
      hint: '请稍后重试，或降低请求频率',
      retryable: true,
      retryAfter,
    };
  }

  // 中文注释：API 错误 - 用于 Tushare API 返回的业务错误
  static api(message: string, apiName?: string, detail?: unknown): MCPError {
    return {
      code: 'API_ERROR',
      message,
      level: 'api',
      hint: apiName ? `API: ${apiName} - 请检查参数或联系 Tushare 技术支持` : undefined,
      detail,
      retryable: false,
    };
  }

  // 中文注释：系统错误 - 用于网络、超时等系统级问题
  static system(message: string, retryable = true, detail?: unknown): MCPError {
    return {
      code: 'SYSTEM_ERROR',
      message,
      level: 'system',
      hint: retryable ? '这是临时性错误，请稍后重试' : undefined,
      detail,
      retryable,
    };
  }

  // 中文注释：未知 API 名称错误
  static unknownAPI(apiName: string): MCPError {
    return {
      code: 'UNKNOWN_API',
      message: `未知的 API 名称: ${apiName}`,
      level: 'validation',
      hint: '请使用 sdk.search 工具查找可用的 API，或访问资源 sdk:apis 获取完整列表',
      detail: { apiName },
      retryable: false,
    };
  }

  // 中文注释：非法字段错误
  static invalidFields(apiName: string, invalidFields: string[], validFields: string[]): MCPError {
    return {
      code: 'INVALID_FIELDS',
      message: `API ${apiName} 不支持字段: ${invalidFields.join(', ')}`,
      level: 'validation',
      hint: `请使用 sdk.schema 获取 ${apiName} 的完整字段列表`,
      detail: { apiName, invalidFields, validFields: validFields.slice(0, 10) },
      retryable: false,
    };
  }

  // 中文注释：缺少必填参数错误
  static missingParams(apiName: string, missingParams: string[]): MCPError {
    return {
      code: 'MISSING_PARAMS',
      message: `API ${apiName} 缺少必填参数: ${missingParams.join(', ')}`,
      level: 'validation',
      hint: `请使用 sdk.schema 查看 ${apiName} 的完整参数说明`,
      detail: { apiName, missingParams },
      retryable: false,
    };
  }

  // 中文注释：参数类型错误
  static invalidParamType(
    apiName: string,
    paramName: string,
    expectedType: string,
    actualValue: unknown
  ): MCPError {
    return {
      code: 'INVALID_PARAM_TYPE',
      message: `API ${apiName} 参数 ${paramName} 类型错误，期望 ${expectedType}`,
      level: 'validation',
      hint: `请使用 sdk.schema 查看 ${apiName} 的参数类型要求`,
      detail: { apiName, paramName, expectedType, actualValue },
      retryable: false,
    };
  }
}

// 中文注释：类型守卫 - Node 风格错误码
function hasErrCode(e: unknown): e is { code?: unknown } {
  return typeof e === 'object' && e !== null && 'code' in e;
}

// 中文注释：类型守卫 - 取出字符串 code
function getErrorCode(e: unknown): string | undefined {
  if (!hasErrCode(e)) return undefined;
  const code = (e as { code?: unknown }).code;
  return typeof code === 'string' ? code : typeof code === 'number' ? String(code) : undefined;
}

// 中文注释：类型守卫 - AbortError（fetch 超时/取消）
function isAbortError(e: unknown): boolean {
  return (
    typeof e === 'object' && e !== null && 'name' in e && (e as { name?: unknown }).name === 'AbortError'
  );
}

// 中文注释：错误边界装饰器 - 用于统一捕获和转换异常
export function withErrorBoundary<T extends unknown[], R>(
  fn: (...args: T) => Promise<R>,
  context: string
): (...args: T) => Promise<R> {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args);
    } catch (error) {
      // 中文注释：如果已经是 MCPError，直接重新抛出
      if (isMCPError(error)) {
        throw error;
      }

      // 中文注释：转换其他类型的错误
      if (error instanceof Error) {
        // 中文注释：根据错误码与名称分类
        const code = getErrorCode(error);
        const networkRetryableCodes = new Set(['ENOTFOUND', 'EAI_AGAIN', 'ECONNRESET', 'ECONNREFUSED', 'ETIMEDOUT']);
        if (code && networkRetryableCodes.has(code)) {
          throw MCPErrorFactory.system(`网络错误(${code}): ${error.message}`, true, { code, error });
        }

        // 中文注释：AbortError 通常来自 fetch/超时取消
        if (isAbortError(error)) {
          throw MCPErrorFactory.system(`请求已中止: ${error.message}`, true, { name: 'AbortError' });
        }

        // 中文注释：基于消息模式的兜底判定
        const msg = error.message.toLowerCase();
        if (msg.includes('network') || msg.includes('fetch') || msg.includes('net::')) {
          throw MCPErrorFactory.system(`网络请求失败: ${error.message}`, true, error);
        }
        if (msg.includes('timeout') || msg.includes('timed out')) {
          throw MCPErrorFactory.system(`请求超时: ${error.message}`, true, error);
        }

        // 中文注释：JSON / 语法解析错误
        if (error instanceof SyntaxError || msg.includes('json')) {
          throw MCPErrorFactory.system(`数据解析失败: ${error.message}`, false, error);
        }

        // 中文注释：其他一般错误
        throw MCPErrorFactory.system(`${context} 执行失败: ${error.message}`, false, error);
      }

      // 中文注释：未知错误类型
      throw MCPErrorFactory.system(`${context} 发生未知错误`, false, error);
    }
  };
}

// 中文注释：类型守卫 - 检查是否为 MCPError
export function isMCPError(error: unknown): error is MCPError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'message' in error &&
    'level' in error
  );
}

// 中文注释：格式化错误为用户友好的消息
export function formatErrorForUser(error: MCPError): string {
  let message = `[${error.level.toUpperCase()}] ${error.message}`;
  
  if (error.hint) {
    message += `\n💡 建议: ${error.hint}`;
  }
  
  if (error.retryable) {
    message += '\n🔄 此错误可重试';
    if (error.retryAfter) {
      message += `，建议 ${error.retryAfter} 秒后重试`;
    }
  }
  
  return message;
}
