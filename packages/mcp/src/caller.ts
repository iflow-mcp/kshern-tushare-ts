// 中文注释：SDK 调用器 - 负责实际调用 @tushare/sdk 并处理分页、限流、重试
import { Tushare } from '@tushare/sdk';
import { TushareError } from '@tushare/core';
import { APICallParams } from './types.js';
import { MCPErrorFactory, withErrorBoundary } from './errors.js';
import { expandFieldsWithPreset } from './presets.js';
import { RateLimiter, RetryManager, isRetryableError } from './rateLimit.js';

// 中文注释：类型保护，判断未知错误是否为 TushareError
function isTushareError(e: unknown): e is TushareError {
  // 中文注释：优先使用 instanceof，其次做结构化特征判断
  if (e instanceof TushareError) return true;
  if (typeof e === 'object' && e !== null) {
    const o = e as Record<string, unknown>;
    return (
      'code' in o &&
      'message' in o &&
      // 中文注释：可选字段判定不强制
      true
    );
  }
  return false;
}

// 中文注释：类型守卫 - 是否包含 http 信息或原始参数
function hasHttpInfo(e: unknown): e is { httpStatus?: number; params?: unknown } {
  return typeof e === 'object' && e !== null && ('httpStatus' in e || 'params' in e);
}

// 中文注释：SDK 调用器类
export class SDKCaller {
  private readonly sdk: Tushare;
  private readonly rateLimiter: RateLimiter;
  private readonly retryManager: RetryManager;

  constructor(
    token: string,
    options: {
      windowMs?: number;
      maxRequests?: number;
      maxRetries?: number;
      backoffBaseMs?: number;
      timeoutMs?: number;
    } = {}
  ) {
    // 中文注释：初始化 SDK
    this.sdk = new Tushare(token, {
      defaults: {
        transform: 'object',
        cacheTtlMs: 10000,
        timeoutMs: options.timeoutMs ?? 30000,
      },
      rateLimit: {
        windowMs: options.windowMs ?? 1000,
        maxRequests: options.maxRequests ?? 80,
      },
      maxRetries: options.maxRetries ?? 3,
      backoffBaseMs: options.backoffBaseMs ?? 200,
      backoffFactor: 2,
      backoffJitter: true,
    });

    // 中文注释：初始化限流器和重试管理器
    this.rateLimiter = new RateLimiter(options.windowMs, options.maxRequests);
    this.retryManager = new RetryManager({
      maxRetries: options.maxRetries ?? 3,
      baseDelayMs: options.backoffBaseMs ?? 200,
    });
  }

  // 中文注释：执行单次 API 调用
  private async executeSingleCall(
    apiName: string,
    params: Record<string, unknown>,
    fields?: string[],
    transform: 'object' | 'raw' = 'object'
  ): Promise<unknown[]> {
    // 中文注释：检查限流
    await this.rateLimiter.checkLimit();

    // 中文注释：通过反射调用 SDK 方法
    const result = await this.callSDKMethod(apiName, params, fields, transform);
    
    if (!Array.isArray(result)) {
      throw MCPErrorFactory.api(`API ${apiName} 返回数据格式错误，期望数组`, apiName, result);
    }

    return result;
  }

  // 中文注释：通过反射调用 SDK 方法
  private async callSDKMethod(
    apiName: string,
    params: Record<string, unknown>,
    fields?: string[],
    transform: 'object' | 'raw' = 'object'
  ): Promise<unknown> {
    try {
      // 中文注释：查找对应的 SDK 方法
      const method = this.findSDKMethod(apiName);
      if (!method) {
        throw MCPErrorFactory.unknownAPI(apiName);
      }

      // 中文注释：准备调用参数
      const callParams = { ...params, transform };
      
      // 中文注释：调用 SDK 方法
      if (fields && fields.length > 0) {
        return await method(callParams, fields);
      } else {
        return await method(callParams);
      }
    } catch (error) {
      // 中文注释：严格收窄 unknown，再转换为 MCPError
      const err = error as unknown;
      if (isTushareError(err)) {
        if (err.code === -2001) {
          throw MCPErrorFactory.auth('Tushare Token 无效或已过期');
        } else if (err.code === -2002) {
          throw MCPErrorFactory.rateLimit('API 调用频率超限', 60);
        } else {
          const detail: Record<string, unknown> = { code: err.code };
          if (hasHttpInfo(err)) {
            if (typeof err.httpStatus !== 'undefined') {
              detail.httpStatus = err.httpStatus;
            }
            if ('params' in err) {
              // 中文注释：原样透传 params 以便诊断
              detail.params = (err as { params?: unknown }).params;
            }
          }
          throw MCPErrorFactory.api(err.message, apiName, detail);
        }
      }
      throw error;
    }
  }

  // 中文注释：查找 SDK 中对应的方法
  private findSDKMethod(apiName: string): ((params: unknown, fields?: string[]) => Promise<unknown>) | null {
    // 中文注释：遍历 SDK 的所有模块查找匹配的方法
    for (const moduleName of Object.keys(this.sdk)) {
      const module = (this.sdk as unknown as Record<string, unknown>)[moduleName];
      if (typeof module === 'object' && module !== null) {
        // 中文注释：生成可能的方法名
        const possibleMethodNames = this.generateMethodNames(apiName);
        
        for (const methodName of possibleMethodNames) {
          const method = (module as Record<string, unknown>)[methodName];
          if (typeof method === 'function') {
            return method.bind(module) as (params: unknown, fields?: string[]) => Promise<unknown>;
          }
        }
      }
    }
    return null;
  }

  // 中文注释：根据 api_name 生成可能的方法名
  private generateMethodNames(apiName: string): string[] {
    const names: string[] = [];
    
    // 中文注释：转换为驼峰命名
    const camelCase = apiName
      .split('_')
      .map((part, index) => index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
    
    // 中文注释：添加 get 前缀的版本
    names.push(`get${camelCase.charAt(0).toUpperCase() + camelCase.slice(1)}`);
    names.push(camelCase);
    names.push(apiName); // 原始名称
    
    return names;
  }

  // 中文注释：执行分页调用
  private async executePaginatedCall(
    apiName: string,
    params: Record<string, unknown>,
    fields?: string[],
    options: {
      limit?: number;
      offset?: number;
      maxRows?: number;
      transform?: 'object' | 'raw';
      maxConcurrency?: number;
    } = {}
  ): Promise<unknown[]> {
    const {
      limit = 5000,
      offset = 0,
      maxRows = 50000,
      transform = 'object',
      maxConcurrency = 1,
    } = options;

    const allResults: unknown[] = [];
    let currentOffset = offset;
    let totalFetched = 0;

    // 中文注释：分页循环
    while (totalFetched < maxRows) {
      const currentLimit = Math.min(limit, maxRows - totalFetched);
      const pageParams = {
        ...params,
        limit: currentLimit,
        offset: currentOffset,
      };

      // 中文注释：将单页调用交给 RetryManager 处理重试/退避
      const pageResults = await this.retryManager.execute(
        () => this.executeSingleCall(apiName, pageParams, fields, transform),
        isRetryableError
      );

      // 中文注释：如果没有更多数据，退出循环
      if (!pageResults || pageResults.length === 0) {
        break;
      }

      allResults.push(...pageResults);
      totalFetched += pageResults.length;
      currentOffset += pageResults.length;

      // 中文注释：如果返回的数据少于请求的数量，说明已经到最后一页
      if (pageResults.length < currentLimit) {
        break;
      }
    }

    return allResults;
  }

  // 中文注释：主要的调用入口
  async call(callParams: APICallParams): Promise<unknown[]> {
    return withErrorBoundary(async () => {
      const {
        api_name,
        params,
        fields: customFields,
        fields_preset,
        paginate = false,
        limit,
        offset,
        max_rows,
        transform = 'object',
      } = callParams;

      // 中文注释：展开字段预设并与自定义字段合并
      const expandedFields = expandFieldsWithPreset(api_name, fields_preset, customFields);

      // 中文注释：执行调用
      if (paginate) {
        return await this.retryManager.execute(
          () => this.executePaginatedCall(
            api_name,
            params,
            expandedFields,
            { limit, offset, maxRows: max_rows, transform }
          ),
          isRetryableError
        );
      } else {
        return await this.retryManager.execute(
          () => this.executeSingleCall(api_name, params, expandedFields, transform),
          isRetryableError
        );
      }
    }, `API调用: ${callParams.api_name}`)();
  }

  // 中文注释：获取限流状态
  getRateLimitStatus() {
    return this.rateLimiter.getStatus();
  }

  // 中文注释：批量调用（并发控制）
  async batchCall(
    calls: Array<{ id: string; params: APICallParams }>,
    maxConcurrency: number = 1
  ): Promise<Array<{ id: string; success: boolean; data?: unknown[]; error?: unknown }>> {
    const results: Array<{ id: string; success: boolean; data?: unknown[]; error?: unknown }> = [];
    
    // 中文注释：分批处理，控制并发数
    for (let i = 0; i < calls.length; i += maxConcurrency) {
      const batch = calls.slice(i, i + maxConcurrency);
      const batchPromises = batch.map(async ({ id, params }) => {
        try {
          const data = await this.call(params);
          return { id, success: true, data };
        } catch (error) {
          return { id, success: false, error };
        }
      });

      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);
    }

    return results;
  }
}
