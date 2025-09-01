// 中文注释：环境变量解析与配置管理
import { homedir } from 'node:os';
import { join } from 'node:path';
import { readFileSync, existsSync } from 'node:fs';

// 中文注释：MCP 服务配置接口
export interface MCPConfig {
  // 中文注释：Tushare API Token
  token: string;
  
  // 中文注释：Top-N 独立工具数量（0 = 关闭）
  popularTools: number;
  
  // 中文注释：并发分页上限
  maxConcurrency: number;
  
  // 中文注释：单请求超时（毫秒）
  timeoutMs: number;
  
  // 中文注释：最大重试次数
  maxRetries: number;
  
  // 中文注释：退避基础毫秒数
  backoffBaseMs: number;
  
  // 中文注释：是否启用详细日志
  verbose: boolean;

  // 中文注释：是否启用 STDIO 传输模式（当前仅支持 STDIO）
  stdio: boolean;
}

// 中文注释：默认配置值
const DEFAULT_CONFIG: Omit<MCPConfig, 'token'> = {
  popularTools: 20,
  maxConcurrency: 1,
  timeoutMs: 30000,
  maxRetries: 3,
  backoffBaseMs: 200,
  verbose: false,
  stdio: true,
};

// 中文注释：配置文件接口
interface ConfigFile {
  token?: string;
  popularTools?: number;
  maxConcurrency?: number;
  timeoutMs?: number;
  maxRetries?: number;
  backoffBaseMs?: number;
  verbose?: boolean;
  stdio?: boolean;
}

// 中文注释：从环境变量获取 Token（支持多种别名）
function getTokenFromEnv(): string | undefined {
  return (
    process.env.TUSHARE_TOKEN ||
    process.env.TUSHARE_API_TOKEN ||
    process.env.TS_TOKEN
  );
}

// 中文注释：安全地解析整数环境变量
function parseIntEnv(value: string | undefined, defaultValue: number): number {
  if (!value) return defaultValue;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
}

// 中文注释：安全地解析布尔环境变量
function parseBoolEnv(value: string | undefined, defaultValue: boolean): boolean {
  if (!value) return defaultValue;
  const lower = value.toLowerCase();
  return lower === 'true' || lower === '1' || lower === 'yes';
}

// 中文注释：从配置文件读取配置
function loadConfigFile(): ConfigFile {
  const configPath = join(homedir(), '.tushare-mcp', 'config.json');
  
  if (!existsSync(configPath)) {
    return {};
  }
  
  try {
    const content = readFileSync(configPath, 'utf-8');
    return JSON.parse(content) as ConfigFile;
  } catch (error) {
    console.warn(`警告：读取配置文件失败 ${configPath}:`, error);
    return {};
  }
}

// 中文注释：CLI 参数接口
export interface CLIArgs {
  token?: string;
  verbose?: boolean;
  stdio?: boolean;
  [key: string]: unknown;
}

// 中文注释：合并配置的优先级：CLI > ENV > 配置文件 > 默认值
export function loadConfig(cliArgs: CLIArgs = {}): MCPConfig {
  // 中文注释：读取配置文件
  const fileConfig = loadConfigFile();
  
  // 中文注释：按优先级获取 token
  const token = 
    cliArgs.token ||
    getTokenFromEnv() ||
    fileConfig.token;
  
  if (!token) {
    throw new Error(
      'Tushare Token 未提供。请设置环境变量 TUSHARE_TOKEN 或使用 --token 参数'
    );
  }
  
  // 中文注释：合并其他配置项
  return {
    token,
    popularTools: parseIntEnv(
      process.env.TUSHARE_MCP_POPULAR_TOOLS,
      fileConfig.popularTools ?? DEFAULT_CONFIG.popularTools
    ),
    maxConcurrency: parseIntEnv(
      process.env.TUSHARE_MCP_MAX_CONCURRENCY,
      fileConfig.maxConcurrency ?? DEFAULT_CONFIG.maxConcurrency
    ),
    timeoutMs: parseIntEnv(
      process.env.TUSHARE_MCP_TIMEOUT_MS,
      fileConfig.timeoutMs ?? DEFAULT_CONFIG.timeoutMs
    ),
    maxRetries: parseIntEnv(
      process.env.TUSHARE_MCP_RETRY,
      fileConfig.maxRetries ?? DEFAULT_CONFIG.maxRetries
    ),
    backoffBaseMs: parseIntEnv(
      process.env.TUSHARE_MCP_BACKOFF_MS,
      fileConfig.backoffBaseMs ?? DEFAULT_CONFIG.backoffBaseMs
    ),
    verbose: parseBoolEnv(
      process.env.TUSHARE_MCP_VERBOSE,
      cliArgs.verbose ?? fileConfig.verbose ?? DEFAULT_CONFIG.verbose
    ),
    stdio: parseBoolEnv(
      process.env.TUSHARE_MCP_STDIO,
      cliArgs.stdio ?? fileConfig.stdio ?? DEFAULT_CONFIG.stdio
    ),
  };
}

// 中文注释：配置验证函数
export function validateConfig(config: MCPConfig): void {
  if (!config.token || config.token.length < 10) {
    throw new Error('无效的 Tushare Token');
  }
  
  if (config.popularTools < 0 || config.popularTools > 200) {
    throw new Error('popularTools 必须在 0-200 之间');
  }
  
  if (config.maxConcurrency < 1 || config.maxConcurrency > 10) {
    throw new Error('maxConcurrency 必须在 1-10 之间');
  }
  
  if (config.timeoutMs < 1000 || config.timeoutMs > 300000) {
    throw new Error('timeoutMs 必须在 1000-300000 之间');
  }
  
  if (config.maxRetries < 0 || config.maxRetries > 10) {
    throw new Error('maxRetries 必须在 0-10 之间');
  }
}
