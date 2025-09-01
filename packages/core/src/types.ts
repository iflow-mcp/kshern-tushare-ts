// 中文注释：核心通用类型与错误定义，严格禁止使用 any

export interface TushareTable {
  // 中文注释：字段名数组
  readonly fields: string[];
  // 中文注释：二维数据表，元素允许为字符串、数字或 null
  readonly items: ReadonlyArray<ReadonlyArray<string | number | null>>;
}

export interface TushareSuccess {
  // 中文注释：返回码为 0 表示成功
  readonly code: number; // 0
  readonly msg: string;
  readonly data: TushareTable;
}

export interface TushareFailure {
  // 中文注释：非 0 表示失败
  readonly code: number;
  readonly msg: string;
  readonly data?: unknown;
}

export type TushareRawResponse = TushareSuccess | TushareFailure;

export interface TushareRequestParams<P extends object> {
  // 中文注释：接口名称
  readonly api_name: string;
  // 中文注释：接口参数
  readonly params?: P;
  // 中文注释：字段选择，逗号分隔
  readonly fields?: string;
}

export type ObjectRow = Record<string, string | number | null>;

export interface RequestOptions {
  // 中文注释：返回数据是否转换为对象数组
  readonly transform?: 'raw' | 'object';
  // 中文注释：内存缓存 TTL（毫秒），0 表示不开启缓存
  readonly cacheTtlMs?: number;
  // 中文注释：请求超时时间（毫秒）
  readonly timeoutMs?: number;
}

export interface FixedWindowRateLimitOptions {
  // 中文注释：固定窗口时长（毫秒）
  readonly windowMs: number;
  // 中文注释：每窗口允许的最大请求数
  readonly maxRequests: number;
}

export interface TushareClientOptions {
  // 中文注释：基础地址
  readonly baseUrl?: string;
  // 中文注释：固定窗口限流参数
  readonly rateLimit?: FixedWindowRateLimitOptions;
  // 中文注释：默认请求选项
  readonly defaults?: RequestOptions;
  // 中文注释：最大重试次数
  readonly maxRetries?: number;
  // 中文注释：退避基础毫秒
  readonly backoffBaseMs?: number;
  // 中文注释：退避倍率
  readonly backoffFactor?: number;
  // 中文注释：是否加入抖动
  readonly backoffJitter?: boolean;
}

export class TushareError extends Error {
  // 中文注释：自定义错误，包含 Tushare 的上下文信息
  public readonly apiName?: string;
  public readonly code?: number;
  public readonly httpStatus?: number;
  public readonly params?: Record<string, unknown>;
  constructor(message: string, opts?: {
    apiName?: string;
    code?: number;
    httpStatus?: number;
    params?: Record<string, unknown>;
  }) {
    super(message);
    this.name = 'TushareError';
    this.apiName = opts?.apiName;
    this.code = opts?.code;
    this.httpStatus = opts?.httpStatus;
    this.params = opts?.params;
  }
}
