// 中文注释：搜索配置管理
import { MCPError } from './types.js';

// 中文注释：搜索配置接口
export interface SearchConfig {
  source: 'prebuilt' | 'runtime' | 'builtin';
  indexPath?: string;
  apisJsonPath?: string;
  navJsonPath?: string;
  popularTools: string[];
  popularToolsCount: number;
  verbose: boolean;
}

// 中文注释：默认热门工具列表（Top-20）
const DEFAULT_POPULAR_TOOLS = [
  'stock_basic', 'daily', 'daily_basic', 'income', 'balancesheet', 'cashflow',
  'fund_basic', 'fund_nav', 'index_daily', 'index_basic', 'moneyflow',
  'dividend', 'forecast', 'express', 'adj_factor', 'suspend_d',
  'weekly', 'monthly', 'fund_portfolio', 'stk_limit'
];

// 中文注释：解析热门工具配置
function parsePopularTools(envValue?: string): { tools: string[]; count: number } {
  if (!envValue) {
    return { tools: DEFAULT_POPULAR_TOOLS, count: DEFAULT_POPULAR_TOOLS.length };
  }

  // 支持数字（表示使用默认列表的前N个）
  const numValue = parseInt(envValue, 10);
  if (!isNaN(numValue)) {
    if (numValue === 0) {
      return { tools: [], count: 0 };
    }
    const count = Math.max(0, Math.min(numValue, DEFAULT_POPULAR_TOOLS.length));
    return { tools: DEFAULT_POPULAR_TOOLS.slice(0, count), count };
  }

  // 支持逗号分隔的工具列表
  const tools = envValue.split(',').map(t => t.trim()).filter(t => t.length > 0);
  return { tools, count: tools.length };
}

// 中文注释：创建搜索配置错误
function createConfigError(
  code: string,
  message: string,
  hint?: string,
  retryable = false
): MCPError {
  return {
    code,
    message,
    level: 'validation',
    hint,
    retryable
  };
}

// 中文注释：加载搜索配置
export function loadSearchConfig(): { config: SearchConfig; errors: MCPError[] } {
  const errors: MCPError[] = [];
  
  // 读取环境变量
  const source = (process.env.TUSHARE_MCP_SEARCH_SOURCE as SearchConfig['source']) || 'prebuilt';
  const indexPath = process.env.TUSHARE_MCP_INDEX_PATH;
  const apisJsonPath = process.env.TUSHARE_MCP_APIS_JSON_PATH;
  const navJsonPath = process.env.TUSHARE_MCP_NAV_JSON_PATH;
  const popularToolsEnv = process.env.TUSHARE_MCP_POPULAR_TOOLS;
  const verbose = process.env.TUSHARE_MCP_VERBOSE === 'true';

  // 解析热门工具
  const { tools: popularTools, count: popularToolsCount } = parsePopularTools(popularToolsEnv);
  
  let config: SearchConfig = {
    source,
    indexPath,
    apisJsonPath,
    navJsonPath,
    popularTools,
    popularToolsCount,
    verbose
  };

  // 应用默认路径
  config = applyDefaultPaths(config);

  // 应用默认路径后再进行验证，避免误报
  // 验证配置
  if (config.source === 'prebuilt' && !config.indexPath) {
    errors.push(createConfigError(
      'MISSING_INDEX_PATH',
      'prebuilt 模式需要索引文件路径',
      '请设置 TUSHARE_MCP_INDEX_PATH 或使用包内 assets/ 预编译索引（推荐在发布包中已内置）',
      false
    ));
  }

  if (config.source === 'runtime' && (!config.apisJsonPath || !config.navJsonPath)) {
    errors.push(createConfigError(
      'MISSING_RUNTIME_PATHS',
      'runtime 模式需要设置 TUSHARE_MCP_APIS_JSON_PATH 和 TUSHARE_MCP_NAV_JSON_PATH',
      '请设置环境变量指向 apis.json 和 nav.json 文件路径；或切换到 prebuilt/builtin 模式',
      false
    ));
  }

  if (!['prebuilt', 'runtime', 'builtin'].includes(config.source)) {
    errors.push(createConfigError(
      'INVALID_SOURCE',
      `无效的搜索源: ${config.source}`,
      'TUSHARE_MCP_SEARCH_SOURCE 必须是 prebuilt、runtime 或 builtin 之一',
      false
    ));
  }

  return { config, errors };
}

// 中文注释：获取默认路径（相对于包根目录）
export function getDefaultPaths(): { indexPath: string } {
  // 这些路径将在运行时根据包的实际位置解析
  return {
    // 中文注释：仅默认索引文件，apis/nav 仅在 runtime 且用户显式提供时使用
    indexPath: './assets/search-index.min.json'
  };
}

// 中文注释：应用默认路径到配置
export function applyDefaultPaths(config: SearchConfig): SearchConfig {
  const defaults = getDefaultPaths();
  
  return {
    ...config,
    indexPath: config.indexPath || defaults.indexPath
  };
}

// 中文注释：验证文件路径
export async function validatePaths(config: SearchConfig): Promise<MCPError[]> {
  const errors: MCPError[] = [];
  const { existsSync } = await import('fs');
  const { resolve } = await import('path');
  const { fileURLToPath } = await import('url');
  const { dirname } = await import('path');

  try {
    // 获取当前模块目录
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const packageRoot = resolve(__dirname, '..');

    // 验证索引文件
    if (config.source === 'prebuilt' && config.indexPath) {
      const fullIndexPath = resolve(packageRoot, config.indexPath);
      if (!existsSync(fullIndexPath)) {
        errors.push(createConfigError(
          'INDEX_FILE_NOT_FOUND',
          `预编译索引文件不存在: ${fullIndexPath}`,
          '请运行 pnpm run gen:search-index 生成索引文件，或切换到 runtime 模式',
          true
        ));
      }
    }

    // 验证运行时文件
    if (config.source === 'runtime') {
      if (config.apisJsonPath) {
        const fullApisPath = resolve(packageRoot, config.apisJsonPath);
        if (!existsSync(fullApisPath)) {
          errors.push(createConfigError(
            'APIS_FILE_NOT_FOUND',
            `APIs 数据文件不存在: ${fullApisPath}`,
            '请确保 tushare-docgen 已生成 apis.json 文件',
            true
          ));
        }
      }

      if (config.navJsonPath) {
        const fullNavPath = resolve(packageRoot, config.navJsonPath);
        if (!existsSync(fullNavPath)) {
          errors.push(createConfigError(
            'NAV_FILE_NOT_FOUND',
            `导航数据文件不存在: ${fullNavPath}`,
            '请确保 tushare-docgen 已生成 nav.json 文件',
            true
          ));
        }
      }
    }
  } catch (error) {
    errors.push(createConfigError(
      'PATH_VALIDATION_ERROR',
      `路径验证失败: ${error instanceof Error ? error.message : String(error)}`,
      '请检查文件系统权限和路径配置',
      true
    ));
  }

  return errors;
}
