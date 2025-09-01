// 中文注释：搜索索引器 - 运行时构建和加载搜索索引
import { MCPError } from './types.js';
import { SearchConfig } from './search-config.js';

// 中文注释：搜索索引条目（与 tushare-docgen 保持一致）
export interface SearchIndexItem {
  name: string;              // API 名称
  title: string;             // 中文标题
  description?: string;      // 描述
  categoryPath: string[];    // 分类路径
  inputParams: string[];     // 输入参数名列表
  outputFields: string[];    // 输出字段名列表
  aliases: string[];         // 别名/同义词
  keywords: string[];        // 关键词
  presets?: {                // 字段预设
    minimal?: string[];
    basic?: string[];
  };
}

// 中文注释：预编译索引文件格式
export interface PrebuiltIndex {
  meta: {
    version: string;
    source: string;
    totalAPIs: number;
    totalCategories: number;
    totalAliases: number;
    avgAliasesPerAPI: number;
    generatedAt: string;
  };
  index: SearchIndexItem[];
}

// 中文注释：原始 API 数据结构（用于运行时构建）
interface APIData {
  id: number;
  name: string;
  title: string;
  inputs?: Array<{
    name: string;
    data_type: string;
    must: string;
    desc?: string;
  }>;
  outputs?: Array<{
    column?: string;
    name: string;
    data_type: string;
    must: string;
    desc?: string;
  }>;
}

// 中文注释：导航节点结构
interface NavNode {
  id: number;
  title: string;
  desc?: string;
  children?: NavNode[];
}

// 中文注释：搜索索引器类
export class SearchIndexer {
  private cache: SearchIndexItem[] | null = null;
  private readonly config: SearchConfig;

  constructor(config: SearchConfig) {
    this.config = config;
  }

  // 中文注释：获取搜索索引（带缓存）
  async getIndex(): Promise<{ index: SearchIndexItem[]; errors: MCPError[] }> {
    if (this.cache) {
      return { index: this.cache, errors: [] };
    }

    const errors: MCPError[] = [];
    let index: SearchIndexItem[] = [];

    try {
      switch (this.config.source) {
        case 'prebuilt':
          const prebuiltResult = await this.loadPrebuiltIndex();
          index = prebuiltResult.index;
          errors.push(...prebuiltResult.errors);
          break;

        case 'runtime':
          const runtimeResult = await this.buildRuntimeIndex();
          index = runtimeResult.index;
          errors.push(...runtimeResult.errors);
          break;

        case 'builtin':
        default:
          index = this.getBuiltinIndex();
          break;
      }

      // 缓存结果
      if (index.length > 0) {
        this.cache = index;
      }

      if (this.config.verbose) {
        console.log(`🔍 搜索索引加载完成: ${index.length} 个 API，来源: ${this.config.source}`);
      }

    } catch (error) {
      errors.push({
        code: 'INDEX_LOAD_ERROR',
        message: `搜索索引加载失败: ${error instanceof Error ? error.message : String(error)}`,
        level: 'system',
        retryable: true
      });

      // 回退到内置索引
      index = this.getBuiltinIndex();
      if (this.config.verbose) {
        console.warn('⚠️  回退到内置搜索索引');
      }
    }

    return { index, errors };
  }

  // 中文注释：加载预编译索引
  private async loadPrebuiltIndex(): Promise<{ index: SearchIndexItem[]; errors: MCPError[] }> {
    const errors: MCPError[] = [];
    
    if (!this.config.indexPath) {
      errors.push({
        code: 'MISSING_INDEX_PATH',
        message: 'prebuilt 模式缺少索引文件路径',
        level: 'validation',
        retryable: false
      });
      return { index: [], errors };
    }

    try {
      const { readFileSync } = await import('fs');
      const { resolve, dirname } = await import('path');
      const { fileURLToPath } = await import('url');

      const __filename = fileURLToPath(import.meta.url);
      const __dirname = dirname(__filename);
      // 修正路径解析，使其在不同环境下更健壮
      // 尝试多个可能的路径位置
      const possiblePaths = [
        resolve(__dirname, '..', 'assets', 'search-index.min.json'),  // dist/../assets/
        resolve(__dirname, 'assets', 'search-index.min.json'),       // dist/assets/
        resolve(__dirname, '..', '..', 'assets', 'search-index.min.json') // 更深层级
      ];
      
      let fullPath: string | null = null;
      const { existsSync } = await import('fs');
      
      for (const path of possiblePaths) {
        if (existsSync(path)) {
          fullPath = path;
          break;
        }
      }
      
      if (!fullPath) {
        errors.push({
          code: 'INDEX_FILE_NOT_FOUND',
          message: `预编译索引文件在以下路径均未找到: ${possiblePaths.join(', ')}`,
          level: 'system',
          retryable: false
        });
        return { index: [], errors };
      }

      const content = readFileSync(fullPath, 'utf-8');
      const data: PrebuiltIndex = JSON.parse(content);

      if (!data.index || !Array.isArray(data.index)) {
        errors.push({
          code: 'INVALID_INDEX_FORMAT',
          message: '预编译索引格式无效：缺少 index 数组',
          level: 'validation',
          retryable: false
        });
        return { index: [], errors };
      }

      return { index: data.index, errors };

    } catch (error) {
      errors.push({
        code: 'PREBUILT_INDEX_ERROR',
        message: `预编译索引加载失败: ${error instanceof Error ? error.message : String(error)}`,
        level: 'system',
        retryable: true,
        hint: '请检查索引文件是否存在且格式正确，或切换到 runtime 模式'
      });
      return { index: [], errors };
    }
  }

  // 中文注释：运行时构建索引
  private async buildRuntimeIndex(): Promise<{ index: SearchIndexItem[]; errors: MCPError[] }> {
    const errors: MCPError[] = [];

    if (!this.config.apisJsonPath || !this.config.navJsonPath) {
      errors.push({
        code: 'MISSING_RUNTIME_PATHS',
        message: 'runtime 模式缺少 APIs 或导航数据路径',
        level: 'validation',
        retryable: false
      });
      return { index: [], errors };
    }

    try {
      const { readFileSync } = await import('fs');
      const { resolve, dirname } = await import('path');
      const { fileURLToPath } = await import('url');

      const __filename = fileURLToPath(import.meta.url);
      const __dirname = dirname(__filename);
      const packageRoot = resolve(__dirname, '..');

      // 读取数据文件
      const apisPath = resolve(packageRoot, this.config.apisJsonPath);
      const navPath = resolve(packageRoot, this.config.navJsonPath);

      const apisData = JSON.parse(readFileSync(apisPath, 'utf-8'));
      const navData = JSON.parse(readFileSync(navPath, 'utf-8'));

      if (!apisData.apis || !Array.isArray(apisData.apis)) {
        errors.push({
          code: 'INVALID_APIS_FORMAT',
          message: 'APIs 数据格式无效：缺少 apis 数组',
          level: 'validation',
          retryable: false
        });
        return { index: [], errors };
      }

      // 构建索引
      const index = this.buildIndexFromData(apisData.apis, navData);
      return { index, errors };

    } catch (error) {
      errors.push({
        code: 'RUNTIME_INDEX_ERROR',
        message: `运行时索引构建失败: ${error instanceof Error ? error.message : String(error)}`,
        level: 'system',
        retryable: true,
        hint: '请检查 APIs 和导航数据文件是否存在且格式正确'
      });
      return { index: [], errors };
    }
  }

  // 中文注释：从原始数据构建索引
  private buildIndexFromData(apis: APIData[], navData: NavNode[]): SearchIndexItem[] {
    // 构建分类映射
    const categoryMap = this.buildCategoryMap(navData);

    const index: SearchIndexItem[] = [];

    for (const api of apis) {
      const inputParams = api.inputs?.map(input => input.name) || [];
      const outputFields = api.outputs?.map(output => output.name) || [];
      const categoryPath = categoryMap.get(api.id) || ['未分类'];

      const aliases = this.generateAliases(api.name, api.title, categoryPath);
      const presets = this.generatePresets(outputFields);

      const item: SearchIndexItem = {
        name: api.name,
        title: api.title,
        description: api.title,
        categoryPath,
        inputParams,
        outputFields,
        aliases,
        keywords: [],
        presets
      };

      // 生成关键词
      item.keywords = this.generateKeywords(item);
      index.push(item);
    }

    return index;
  }

  // 中文注释：构建分类路径映射
  private buildCategoryMap(navNodes: NavNode[], parentPath: string[] = []): Map<number, string[]> {
    const categoryMap = new Map<number, string[]>();

    for (const node of navNodes) {
      const currentPath = [...parentPath, node.title];
      categoryMap.set(node.id, currentPath);

      if (node.children && node.children.length > 0) {
        const childMap = this.buildCategoryMap(node.children, currentPath);
        for (const [id, path] of childMap) {
          categoryMap.set(id, path);
        }
      }
    }

    return categoryMap;
  }

  // 中文注释：生成别名（简化版本）
  private generateAliases(name: string, title: string, categoryPath: string[]): string[] {
    const aliases = new Set<string>();

    aliases.add(name);
    aliases.add(title);

    // 简单同义词映射
    const synonyms: Record<string, string[]> = {
      'daily': ['日线', 'K线', 'ohlc'],
      'basic': ['基础', '基本'],
      'fund': ['基金'],
      'index': ['指数'],
      'income': ['利润表'],
      'dividend': ['分红', '股息']
    };

    for (const [key, values] of Object.entries(synonyms)) {
      if (name.includes(key) || title.includes(key)) {
        values.forEach(v => aliases.add(v));
      }
    }

    return Array.from(aliases).filter(a => a.length > 0);
  }

  // 中文注释：生成关键词
  private generateKeywords(item: SearchIndexItem): string[] {
    const keywords = new Set<string>();

    keywords.add(item.name);
    keywords.add(item.title);
    item.aliases.forEach(alias => keywords.add(alias));
    item.categoryPath.forEach(cat => keywords.add(cat));

    return Array.from(keywords).filter(k => k.length > 1);
  }

  // 中文注释：生成字段预设（简化版本）
  private generatePresets(outputFields: string[]): { minimal?: string[]; basic?: string[] } {
    const presets: { minimal?: string[]; basic?: string[] } = {};

    const coreFields = ['ts_code', 'trade_date', 'end_date', 'name', 'open', 'high', 'low', 'close', 'vol'];
    const availableCoreFields = outputFields.filter(field => coreFields.includes(field));

    if (availableCoreFields.length > 0) {
      presets.minimal = availableCoreFields.slice(0, Math.min(5, availableCoreFields.length));
    }

    if (outputFields.length > 5) {
      presets.basic = outputFields.slice(0, Math.min(12, outputFields.length));
    }

    return presets;
  }

  // 中文注释：获取内置索引（最小回退集合）
  private getBuiltinIndex(): SearchIndexItem[] {
    return [
      {
        name: 'stock_basic',
        title: '股票基础信息',
        description: '获取基础信息数据，包括股票代码、名称、上市日期、退市日期等',
        categoryPath: ['股票数据', '基础数据'],
        inputParams: ['ts_code', 'list_status', 'exchange'],
        outputFields: ['ts_code', 'symbol', 'name', 'area', 'industry', 'market'],
        aliases: ['股票', '基础', '信息', 'stock', 'basic'],
        keywords: ['股票', '基础', '信息', 'stock', 'basic', '代码', '名称'],
        presets: {
          minimal: ['ts_code', 'name', 'industry'],
          basic: ['ts_code', 'symbol', 'name', 'area', 'industry', 'market']
        }
      },
      {
        name: 'daily',
        title: '股票日线数据',
        description: '获取股票日线数据，包括开盘价、最高价、最低价、收盘价、成交量等',
        categoryPath: ['股票数据', '行情数据'],
        inputParams: ['ts_code', 'trade_date', 'start_date', 'end_date'],
        outputFields: ['ts_code', 'trade_date', 'open', 'high', 'low', 'close', 'vol'],
        aliases: ['日线', '股价', 'daily', 'K线', 'ohlc'],
        keywords: ['日线', '股价', 'daily', 'K线', 'ohlc', '开盘', '收盘'],
        presets: {
          minimal: ['ts_code', 'trade_date', 'close'],
          basic: ['ts_code', 'trade_date', 'open', 'high', 'low', 'close', 'vol']
        }
      },
      {
        name: 'fund_basic',
        title: '基金基础信息',
        description: '获取公募基金基础信息',
        categoryPath: ['基金数据'],
        inputParams: ['ts_code', 'market', 'status'],
        outputFields: ['ts_code', 'name', 'fund_type', 'invest_type', 'management'],
        aliases: ['基金', '公募', 'fund', 'basic'],
        keywords: ['基金', '公募', 'fund', 'basic', '管理人'],
        presets: {
          minimal: ['ts_code', 'name', 'fund_type'],
          basic: ['ts_code', 'name', 'fund_type', 'invest_type', 'management']
        }
      }
    ];
  }

  // 中文注释：清除缓存
  clearCache(): void {
    this.cache = null;
  }

  // 中文注释：获取索引统计信息
  async getStats(): Promise<{ totalAPIs: number; source: string; cached: boolean }> {
    const { index } = await this.getIndex();
    return {
      totalAPIs: index.length,
      source: this.config.source,
      cached: this.cache !== null
    };
  }
}
