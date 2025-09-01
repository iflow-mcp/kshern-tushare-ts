// 中文注释：API 搜索引擎实现
import { APISearchResult } from './types.js';
import { SearchIndexItem, SearchIndexer } from './search-indexer.js';
import { SearchConfig, loadSearchConfig } from './search-config.js';

// 中文注释：查询过滤器
interface QueryFilter {
  category?: string;
  hasField?: string;
  inField?: string;
}

// 中文注释：搜索权重配置
interface SearchWeights {
  nameExact: number;
  namePrefix: number;
  nameContains: number;
  titleExact: number;
  titleContains: number;
  description: number;
  aliases: number;
  keywords: number;
  categoryPath: number;
  fields: number;
  popular: number;
}

// 中文注释：默认搜索权重
const DEFAULT_WEIGHTS: SearchWeights = {
  nameExact: 10,
  namePrefix: 8,
  nameContains: 6,
  titleExact: 8,
  titleContains: 5,
  description: 3,
  aliases: 6,
  keywords: 4,
  categoryPath: 2,
  fields: 2,
  popular: 3
};

// 中文注释：内置搜索索引（最小回退集合）
const BUILTIN_INDEX: SearchIndexItem[] = [
  {
    name: 'stock_basic',
    title: '股票基础信息',
    description: '获取基础信息数据，包括股票代码、名称、上市日期、退市日期等',
    categoryPath: ['股票数据', '基础数据'],
    inputParams: ['ts_code', 'list_status', 'exchange'],
    outputFields: ['ts_code', 'symbol', 'name', 'area', 'industry', 'market'],
    aliases: ['股票', '基础', '信息', 'stock', 'basic'],
    keywords: ['股票', '基础', '信息', '代码', '名称', 'stock', 'basic'],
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

// 中文注释：搜索引擎类
export class SearchEngine {
  private indexer: SearchIndexer | null = null;
  private readonly config: SearchConfig;
  private readonly weights: SearchWeights;
  private popularToolsSet: Set<string>;

  constructor(config?: Partial<SearchConfig>, weights?: Partial<SearchWeights>) {
    const { config: loadedConfig } = loadSearchConfig();
    this.config = { ...loadedConfig, ...config };
    this.weights = { ...DEFAULT_WEIGHTS, ...weights };
    this.popularToolsSet = new Set(this.config.popularTools);
    
    // 初始化索引器
    this.indexer = new SearchIndexer(this.config);
  }

  // 中文注释：执行搜索
  async search(query: string, limit = 10): Promise<APISearchResult[]> {
    if (!query || query.trim().length === 0) {
      return [];
    }

    // 获取索引
    const { index } = await this.getIndex();
    if (index.length === 0) {
      return [];
    }

    const normalizedQuery = query.trim().toLowerCase();
    
    // 解析查询过滤器
    const { cleanQuery, filters } = this.parseQuery(normalizedQuery);
    
    const results: Array<{ item: SearchIndexItem; score: number }> = [];

    // 中文注释：为每个索引条目计算相关性分数
    for (const item of index) {
      // 应用过滤器
      if (!this.matchesFilters(item, filters)) {
        continue;
      }
      
      const score = this.calculateRelevanceScore(item, cleanQuery);
      if (score > 0) {
        results.push({ item, score });
      }
    }

    // 中文注释：按分数降序排序并限制结果数量
    results.sort((a, b) => b.score - a.score);
    const topResults = results.slice(0, limit);

    // 中文注释：转换为搜索结果格式
    return topResults.map(({ item, score }) => ({
      name: item.name,
      title: item.title,
      description: item.description,
      score: Math.round(score * 100) / 100,
      commonFields: item.presets?.minimal || item.outputFields.slice(0, 5),
    }));
  }

  // 中文注释：获取索引（带缓存和错误处理）
  private async getIndex(): Promise<{ index: SearchIndexItem[] }> {
    if (!this.indexer) {
      return { index: BUILTIN_INDEX };
    }
    
    try {
      const { index, errors } = await this.indexer.getIndex();
      
      if (errors.length > 0 && this.config.verbose) {
        console.warn('⚠️  搜索索引加载警告:', errors.map(e => e.message).join(', '));
      }
      
      return { index: index.length > 0 ? index : BUILTIN_INDEX };
    } catch (error) {
      if (this.config.verbose) {
        console.error('❌ 搜索索引加载失败，使用内置索引:', error);
      }
      return { index: BUILTIN_INDEX };
    }
  }

  // 中文注释：解析查询字符串和过滤器
  private parseQuery(query: string): { cleanQuery: string; filters: QueryFilter } {
    const filters: QueryFilter = {};
    let cleanQuery = query;

    // 解析 category:xxx 过滤器
    const categoryMatch = query.match(/category:([^\s]+)/);
    if (categoryMatch) {
      filters.category = categoryMatch[1];
      cleanQuery = cleanQuery.replace(/category:[^\s]+/g, '').trim();
    }

    // 解析 has:xxx 过滤器（输出字段包含）
    const hasMatch = query.match(/has:([^\s]+)/);
    if (hasMatch) {
      filters.hasField = hasMatch[1];
      cleanQuery = cleanQuery.replace(/has:[^\s]+/g, '').trim();
    }

    // 解析 in:xxx 过滤器（输入字段包含）
    const inMatch = query.match(/in:([^\s]+)/);
    if (inMatch) {
      filters.inField = inMatch[1];
      cleanQuery = cleanQuery.replace(/in:[^\s]+/g, '').trim();
    }

    return { cleanQuery, filters };
  }

  // 中文注释：检查项目是否匹配过滤器
  private matchesFilters(item: SearchIndexItem, filters: QueryFilter): boolean {
    if (filters.category) {
      const categoryMatch = item.categoryPath.some(cat => 
        cat.toLowerCase().includes(filters.category!.toLowerCase())
      );
      if (!categoryMatch) return false;
    }

    if (filters.hasField) {
      const hasFieldMatch = item.outputFields.some(field => 
        field.toLowerCase().includes(filters.hasField!.toLowerCase())
      );
      if (!hasFieldMatch) return false;
    }

    if (filters.inField) {
      const inFieldMatch = item.inputParams.some(param => 
        param.toLowerCase().includes(filters.inField!.toLowerCase())
      );
      if (!inFieldMatch) return false;
    }

    return true;
  }

  // 中文注释：计算相关性分数（增强版）
  private calculateRelevanceScore(item: SearchIndexItem, query: string): number {
    let score = 0;
    const queryTerms = query.split(/\s+/).filter(term => term.length > 0);

    for (const term of queryTerms) {
      const lowerTerm = term.toLowerCase();
      const itemName = item.name.toLowerCase();
      const itemTitle = item.title.toLowerCase();

      // 中文注释：API 名称匹配（精确 > 前缀 > 包含）
      if (itemName === lowerTerm) {
        score += this.weights.nameExact;
      } else if (itemName.startsWith(lowerTerm)) {
        score += this.weights.namePrefix;
      } else if (itemName.includes(lowerTerm)) {
        score += this.weights.nameContains;
      }

      // 中文注释：标题匹配
      if (itemTitle === lowerTerm) {
        score += this.weights.titleExact;
      } else if (itemTitle.includes(lowerTerm)) {
        score += this.weights.titleContains;
      }

      // 中文注释：描述匹配
      if (item.description && item.description.toLowerCase().includes(lowerTerm)) {
        score += this.weights.description;
      }

      // 中文注释：别名匹配
      for (const alias of item.aliases) {
        if (alias.toLowerCase().includes(lowerTerm)) {
          score += this.weights.aliases;
          break;
        }
      }

      // 中文注释：关键词匹配
      for (const keyword of item.keywords) {
        if (keyword.toLowerCase().includes(lowerTerm)) {
          score += this.weights.keywords;
          break;
        }
      }

      // 中文注释：分类路径匹配
      for (const category of item.categoryPath) {
        if (category.toLowerCase().includes(lowerTerm)) {
          score += this.weights.categoryPath;
          break;
        }
      }

      // 中文注释：字段匹配（输入和输出）
      const allFields = [...item.inputParams, ...item.outputFields];
      for (const field of allFields) {
        if (field.toLowerCase().includes(lowerTerm)) {
          score += this.weights.fields;
          break;
        }
      }
    }

    // 中文注释：热门工具加权
    if (this.popularToolsSet.has(item.name)) {
      score += this.weights.popular;
    }

    // 中文注释：长度惩罚
    if (queryTerms.length === 1 && queryTerms[0].length <= 2) {
      score *= 0.8;
    }

    // 中文注释：覆盖度奖励
    const matchedTerms = queryTerms.filter(term => {
      const lowerTerm = term.toLowerCase();
      return item.name.toLowerCase().includes(lowerTerm) ||
             item.title.toLowerCase().includes(lowerTerm) ||
             item.aliases.some((alias: string) => alias.toLowerCase().includes(lowerTerm)) ||
             item.keywords.some((kw: string) => kw.toLowerCase().includes(lowerTerm));
    });
    
    if (matchedTerms.length === queryTerms.length) {
      score *= 1.2;
    }

    // 中文注释：模糊匹配奖励（编辑距离）
    if (queryTerms.length === 1) {
      const editDistance = this.calculateEditDistance(item.name.toLowerCase(), queryTerms[0]);
      if (editDistance <= 2 && editDistance < item.name.length / 2) {
        score += Math.max(0, 3 - editDistance);
      }
    }

    return score;
  }

  // 中文注释：按分类获取 API 列表
  async getByCategory(category?: string): Promise<Array<{ name: string; title: string; category: string }>> {
    const { index } = await this.getIndex();
    
    const filtered = category 
      ? index.filter(item => item.categoryPath.some(cat => cat.includes(category)))
      : index;

    return filtered.map(item => ({
      name: item.name,
      title: item.title,
      category: item.categoryPath.join(' > '),
    }));
  }

  // 中文注释：获取所有分类
  async getCategories(): Promise<string[]> {
    const { index } = await this.getIndex();
    const categories = new Set<string>();
    
    for (const item of index) {
      for (const category of item.categoryPath) {
        categories.add(category);
      }
    }
    
    return Array.from(categories).sort();
  }

  // 中文注释：获取推荐 API（基于配置的热门工具）
  async getRecommended(limit?: number): Promise<Array<{ name: string; title: string; reason: string }>> {
    const { index } = await this.getIndex();
    const actualLimit = limit || this.config.popularToolsCount;
    
    const recommendedAPIs: Array<{ name: string; title: string; reason: string }> = [];
    
    // 基于配置的热门工具列表
    for (const apiName of this.config.popularTools.slice(0, actualLimit)) {
      const indexItem = index.find(item => item.name === apiName);
      if (indexItem) {
        recommendedAPIs.push({
          name: indexItem.name,
          title: indexItem.title,
          reason: this.getRecommendReason(indexItem)
        });
      }
    }
    
    return recommendedAPIs;
  }
  
  // 中文注释：生成推荐理由
  private getRecommendReason(item: SearchIndexItem): string {
    const reasonMap: Record<string, string> = {
      'stock_basic': '股票数据查询的基础接口',
      'daily': '最常用的日线数据接口',
      'daily_basic': '包含重要基本面指标',
      'income': '财务分析必备的利润表数据',
      'fund_basic': '基金投资的基础信息',
      'index_daily': '市场指数跟踪',
      'moneyflow': '资金流向分析',
      'balancesheet': '企业财务健康度分析',
      'dividend': '分红投资策略分析',
      'forecast': '业绩预期分析'
    };
    
    return reasonMap[item.name] || `${item.categoryPath.join('/')}的重要接口`;
  }

  // 中文注释：模糊匹配 API 名称
  async findSimilarAPIs(partialName: string, limit = 5): Promise<string[]> {
    const { index } = await this.getIndex();
    const normalized = partialName.toLowerCase();
    const matches: Array<{ name: string; score: number }> = [];

    for (const item of index) {
      const name = item.name.toLowerCase();
      
      let score = 0;
      
      if (name.includes(normalized)) {
        score = 10 - Math.abs(name.length - normalized.length);
      } else if (name.startsWith(normalized)) {
        score = 8;
      } else if (normalized.startsWith(name)) {
        score = 6;
      } else {
        const editDistance = this.calculateEditDistance(name, normalized);
        if (editDistance <= 3 && editDistance < Math.max(name.length, normalized.length) / 2) {
          score = 5 - editDistance;
        }
      }

      if (score > 0) {
        matches.push({ name: item.name, score });
      }
    }

    return matches
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(m => m.name);
  }

  // 中文注释：计算编辑距离（Levenshtein distance）
  private calculateEditDistance(str1: string, str2: string): number {
    const matrix = Array(str2.length + 1).fill(null).map(() => Array(str1.length + 1).fill(null));

    for (let i = 0; i <= str1.length; i++) {
      matrix[0][i] = i;
    }

    for (let j = 0; j <= str2.length; j++) {
      matrix[j][0] = j;
    }

    for (let j = 1; j <= str2.length; j++) {
      for (let i = 1; i <= str1.length; i++) {
        const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,     // deletion
          matrix[j - 1][i] + 1,     // insertion
          matrix[j - 1][i - 1] + indicator // substitution
        );
      }
    }

    return matrix[str2.length][str1.length];
  }

  // 中文注释：获取搜索统计信息
  async getStats(): Promise<{ totalAPIs: number; categories: number; source: string; popularTools: number }> {
    const { index } = await this.getIndex();
    const categories = await this.getCategories();
    
    return {
      totalAPIs: index.length,
      categories: categories.length,
      source: this.config.source,
      popularTools: this.config.popularToolsCount,
    };
  }
  
  // 中文注释：清除缓存
  clearCache(): void {
    if (this.indexer) {
      this.indexer.clearCache();
    }
  }
  
  // 中文注释：获取字段预设建议
  async getFieldPresets(apiName: string): Promise<{ minimal?: string[]; basic?: string[] } | null> {
    const { index } = await this.getIndex();
    const item = index.find(api => api.name === apiName);
    return item?.presets || null;
  }
}

// 中文注释：创建默认搜索引擎实例
export function createSearchEngine(config?: Partial<SearchConfig>): SearchEngine {
  return new SearchEngine(config);
}
