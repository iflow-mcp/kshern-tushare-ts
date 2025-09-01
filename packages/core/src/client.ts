// 中文注释：核心客户端（fetch + 固定窗口限流 + 指数退避重试 + 内存缓存），严格禁止使用 any

import { MemoryCache } from './cache.js';
import { FixedWindowRateLimiter } from './ratelimiter.js';
import { retryWithBackoff } from './retry.js';
import {
  ObjectRow,
  RequestOptions,
  TushareClientOptions,
  TushareError,
  TushareRawResponse,
  TushareRequestParams,
  TushareTable,
} from './types.js';

const DEFAULT_BASE_URL = 'https://api.tushare.pro';

export class TushareClient {
  private readonly token: string;
  private readonly baseUrl: string;
  private readonly limiter: FixedWindowRateLimiter;
  private readonly defaults: RequestOptions;
  private readonly maxRetries: number;
  private readonly backoffBaseMs: number;
  private readonly backoffFactor: number;
  private readonly backoffJitter: boolean;
  private readonly cache: MemoryCache<unknown>;

  constructor(token: string, opts?: TushareClientOptions) {
    if (!token) throw new Error('需要提供 Tushare token');
    this.token = token;
    this.baseUrl = opts?.baseUrl ?? DEFAULT_BASE_URL;
    this.limiter = new FixedWindowRateLimiter(
      opts?.rateLimit ?? { windowMs: 1000, maxRequests: 8 }
    );
    this.defaults = opts?.defaults ?? { transform: 'object', timeoutMs: 10_000, cacheTtlMs: 0 };
    this.maxRetries = opts?.maxRetries ?? 2;
    this.backoffBaseMs = opts?.backoffBaseMs ?? 500;
    this.backoffFactor = opts?.backoffFactor ?? 2;
    this.backoffJitter = opts?.backoffJitter ?? true;
    this.cache = new MemoryCache<unknown>(512);
  }

  // 中文注释：表格转对象数组（无 any）
  private static toObjects(table: TushareTable): ObjectRow[] {
    const out: ObjectRow[] = [];
    const fields = table.fields;
    for (const row of table.items) {
      const obj: ObjectRow = {};
      for (let i = 0; i < fields.length; i++) {
        obj[fields[i]] = row[i] ?? null;
      }
      out.push(obj);
    }
    return out;
  }

  // 中文注释：缓存 key 生成（不含 token）
  private static makeCacheKey(
    apiName: string,
    params: Record<string, unknown> | undefined,
    fields: string | undefined,
    transform: 'raw' | 'object'
  ): string {
    return JSON.stringify({ a: apiName, p: params ?? {}, f: fields ?? '', t: transform });
  }

  // 中文注释：判定是否可重试
  private static isRetryable(e: unknown): boolean {
    if (e instanceof TushareError) {
      // 中文注释：5xx 或 429
      if ((e.httpStatus && e.httpStatus >= 500) || e.code === 429) return true;
      return false;
    }
    // 中文注释：AbortError 或网络中断
    const name = (e as { name?: string } | undefined)?.name;
    return name === 'AbortError';
  }

  // 中文注释：通用请求，T 为实体类型，P 为参数类型
  async request<T extends object, P extends object = Record<string, unknown>>(
    req: TushareRequestParams<P>,
    options?: RequestOptions
  ): Promise<T[] | TushareTable> {
    const opt = { ...this.defaults, ...options };

    // 中文注释：缓存（仅对象模式或原始模式均可缓存）
    const cacheKey = TushareClient.makeCacheKey(req.api_name, req.params as Record<string, unknown> | undefined, req.fields, opt.transform ?? 'object');
    if ((opt.cacheTtlMs ?? 0) > 0) {
      const hit = this.cache.get(cacheKey);
      if (hit !== undefined) {
        return hit as T[] | TushareTable;
      }
    }

    await this.limiter.acquire();

    const task = async (): Promise<T[] | TushareTable> => {
      const controller = new AbortController();
      const timeout = opt.timeoutMs ?? 10_000;
      const timer = setTimeout(() => controller.abort(), timeout);
      try {
        const res = await fetch(this.baseUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            api_name: req.api_name,
            token: this.token,
            params: req.params ?? {},
            fields: req.fields ?? '',
          }),
          signal: controller.signal,
        });

        const httpStatus = res.status;
        const json = (await res.json()) as TushareRawResponse;

        if (!res.ok) {
          throw new TushareError(`HTTP 错误：${httpStatus}`, {
            apiName: req.api_name,
            httpStatus,
            params: req.params as Record<string, unknown>,
          });
        }

        if (json.code !== 0) {
          throw new TushareError(`Tushare 业务错误：${json.msg} (code: ${json.code})`, {
            apiName: req.api_name,
            code: json.code,
            params: req.params as Record<string, unknown>,
          });
        }

        // 中文注释：此处 json 一定为成功类型，将其收窄为成功响应
        const table = (json as { data: TushareTable }).data;
        const result = (opt.transform === 'raw'
          ? table
          : TushareClient.toObjects(table)) as T[] | TushareTable;

        if ((opt.cacheTtlMs ?? 0) > 0) {
          this.cache.set(cacheKey, result, opt.cacheTtlMs ?? 0);
        }

        return result;
      } finally {
        clearTimeout(timer);
      }
    };

    const result = await retryWithBackoff(
      task,
      (e, attempt) => TushareClient.isRetryable(e) && attempt < this.maxRetries,
      { baseMs: this.backoffBaseMs, factor: this.backoffFactor, jitter: this.backoffJitter, maxRetries: this.maxRetries }
    );

    return result;
  }
}
