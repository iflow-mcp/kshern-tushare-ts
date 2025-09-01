// 中文注释：主入口文件 - 导出所有公共接口
export { TushareMCPServer, createAndRunServer } from './server.js';
export { loadConfig, validateConfig, type MCPConfig, type CLIArgs } from './env.js';
export { SDKCaller } from './caller.js';
export { SchemaManager } from './schema.js';
export { SearchEngine } from './search.js';
export { ResourceHandler } from './resources.js';

// 中文注释：导出类型定义
export type {
  MCPError,
  MCPErrorLevel,
  APICallParams,
  APISchema,
  APISearchResult,
  BatchCallRequest,
  BatchCallResponse,
  MCPMetrics,
  RateLimitState,
  RetryConfig,
  PaginationState,
  FieldPreset,
} from './types.js';

// 中文注释：导出错误处理工具
export {
  MCPErrorFactory,
  withErrorBoundary,
  isMCPError,
  formatErrorForUser,
} from './errors.js';

// 中文注释：导出字段预设工具
export {
  getFieldPresets,
  expandFieldsWithPreset,
  validateFields,
  getPresetsSummary,
} from './presets.js';

// 中文注释：导出限流和重试工具
export {
  RateLimiter,
  RetryManager,
  isRetryableError,
} from './rateLimit.js';

// 中文注释：版本信息
export const VERSION = '0.2.0';
export const NAME = '@tushare/mcp';

// 中文注释：默认配置常量
export const DEFAULT_CONFIG = {
  POPULAR_TOOLS: 20,
  MAX_CONCURRENCY: 1,
  TIMEOUT_MS: 30000,
  MAX_RETRIES: 3,
  BACKOFF_BASE_MS: 200,
  RATE_LIMIT_WINDOW_MS: 1000,
  RATE_LIMIT_MAX_REQUESTS: 80,
} as const;
