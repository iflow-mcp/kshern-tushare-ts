// 中文注释：MCP 服务相关类型定义

// 中文注释：错误级别枚举
export type MCPErrorLevel = 'validation' | 'auth' | 'rateLimit' | 'api' | 'system';

// 中文注释：结构化错误接口
export interface MCPError {
  code: string;
  message: string;
  level: MCPErrorLevel;
  hint?: string;
  detail?: unknown;
  retryable?: boolean;
  retryAfter?: number; // 秒
}

// 中文注释：字段预设包类型
export interface FieldPreset {
  minimal: string[];   // 3-5个核心字段
  basic: string[];     // 8-12个常用字段
  full?: string[];     // 可选：所有字段
}

// 中文注释：API 调用参数接口
export interface APICallParams {
  api_name: string;
  params: Record<string, unknown>;
  fields?: string[];
  fields_preset?: 'minimal' | 'basic' | 'full';
  paginate?: boolean;
  limit?: number;
  offset?: number;
  max_rows?: number;
  transform?: 'object' | 'raw';
}

// 中文注释：API Schema 信息
export interface APISchema {
  name: string;
  title: string;
  description?: string;
  inputs: Array<{
    name: string;
    type: string;
    required: boolean;
    description?: string;
    example?: unknown;
  }>;
  outputs: Array<{
    name: string;
    type: string;
    description?: string;
  }>;
  presets?: Record<'minimal' | 'basic', string[]>;
}

// 中文注释：API 搜索结果
export interface APISearchResult {
  name: string;
  title: string;
  description?: string;
  score: number;
  commonFields?: string[];
}

// 中文注释：批量调用请求
export interface BatchCallRequest {
  calls: Array<{
    id: string;
    api_name: string;
    params: Record<string, unknown>;
    fields?: string[];
    fields_preset?: 'minimal' | 'basic' | 'full';
  }>;
  max_concurrency?: number;
}

// 中文注释：批量调用响应
export interface BatchCallResponse {
  results: Array<{
    id: string;
    success: boolean;
    data?: unknown[];
    error?: MCPError;
  }>;
}

// 中文注释：性能指标接口
export interface MCPMetrics {
  requestCount: number;
  errorRate: number;
  avgResponseTime: number;
  cacheHitRate: number;
  topUsedAPIs: Array<{ api: string; count: number }>;
  lastUpdated: Date;
}

// 中文注释：限流状态接口
export interface RateLimitState {
  windowStart: number;
  requestCount: number;
  nextResetTime: number;
}

// 中文注释：重试配置接口
export interface RetryConfig {
  maxRetries: number;
  baseDelayMs: number;
  maxDelayMs: number;
  backoffFactor: number;
  jitter: boolean;
}

// 中文注释：分页状态接口  
export interface PaginationState {
  currentOffset: number;
  totalFetched: number;
  hasMore: boolean;
  maxRows?: number;
}
