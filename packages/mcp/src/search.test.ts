// 中文注释：搜索引擎测试
import { describe, it, expect, beforeAll } from 'vitest';
import { SearchEngine, createSearchEngine } from './search.js';
import { SearchConfig } from './search-config.js';

describe('SearchEngine', () => {
  let searchEngine: SearchEngine;

  beforeAll(() => {
    // 使用内置索引进行测试
    const config: Partial<SearchConfig> = {
      source: 'builtin',
      verbose: false
    };
    searchEngine = createSearchEngine(config);
  });

  describe('基本搜索功能', () => {
    it('应该能搜索股票相关API', async () => {
      const results = await searchEngine.search('股票');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name).toBe('stock_basic');
      expect(results[0].title).toContain('股票');
    });

    it('应该能搜索基金相关API', async () => {
      const results = await searchEngine.search('基金');
      expect(results.length).toBeGreaterThan(0);
      expect(results.some(r => r.name === 'fund_basic')).toBe(true);
    });

    it('应该能搜索英文API名称', async () => {
      const results = await searchEngine.search('daily');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name).toBe('daily');
    });

    it('应该返回空结果对于无效查询', async () => {
      const results = await searchEngine.search('');
      expect(results).toEqual([]);
    });

    it('应该返回空结果对于不存在的API', async () => {
      const results = await searchEngine.search('nonexistent_api_xyz');
      expect(results).toEqual([]);
    });
  });

  describe('过滤器功能', () => {
    it('应该支持分类过滤', async () => {
      const results = await searchEngine.search('category:基金');
      expect(results.length).toBeGreaterThan(0);
      expect(results.every(r => r.name.includes('fund'))).toBe(true);
    });

    it('应该支持字段过滤', async () => {
      const results = await searchEngine.search('has:ts_code');
      expect(results.length).toBeGreaterThan(0);
      expect(results.every(r => r.commonFields?.includes('ts_code'))).toBe(true);
    });
  });

  describe('高级功能', () => {
    it('应该能获取分类列表', async () => {
      const categories = await searchEngine.getCategories();
      expect(categories.length).toBeGreaterThan(0);
      expect(categories).toContain('股票数据');
      expect(categories).toContain('基金数据');
    });

    it('应该能按分类获取API', async () => {
      const apis = await searchEngine.getByCategory('股票');
      expect(apis.length).toBeGreaterThan(0);
      expect(apis.some(api => api.name === 'stock_basic')).toBe(true);
    });

    it('应该能获取推荐API', async () => {
      const recommended = await searchEngine.getRecommended(5);
      expect(recommended.length).toBeLessThanOrEqual(5);
      expect(recommended.every(r => r.name && r.title && r.reason)).toBe(true);
    });

    it('应该能找到相似的API名称', async () => {
      const similar = await searchEngine.findSimilarAPIs('stok', 3);
      expect(similar).toContain('stock_basic');
    });

    it('应该能获取字段预设', async () => {
      const presets = await searchEngine.getFieldPresets('stock_basic');
      expect(presets).toBeTruthy();
      expect(presets?.minimal).toBeTruthy();
      expect(presets?.basic).toBeTruthy();
      expect(presets?.minimal?.length).toBeGreaterThan(0);
    });

    it('应该能获取统计信息', async () => {
      const stats = await searchEngine.getStats();
      expect(stats.totalAPIs).toBeGreaterThan(0);
      expect(stats.categories).toBeGreaterThan(0);
      expect(stats.source).toBe('builtin');
    });
  });

  describe('评分系统', () => {
    it('精确匹配应该有最高分数', async () => {
      const results = await searchEngine.search('daily');
      expect(results[0].name).toBe('daily');
      expect(results[0].score).toBeGreaterThan(10);
    });

    it('部分匹配应该有较低分数', async () => {
      const results = await searchEngine.search('股票基础');
      const exactMatch = results.find(r => r.name === 'stock_basic');
      expect(exactMatch).toBeTruthy();
      expect(exactMatch!.score).toBeGreaterThan(0);
    });
  });

  describe('错误处理', () => {
    it('应该处理空查询', async () => {
      const results = await searchEngine.search('   ');
      expect(results).toEqual([]);
    });

    it('应该处理特殊字符', async () => {
      const results = await searchEngine.search('股票@#$%');
      // 应该能找到包含"股票"的结果
      expect(results.some(r => r.title.includes('股票'))).toBe(true);
    });
  });
});

describe('SearchEngine 配置', () => {
  it('应该能创建带自定义配置的搜索引擎', () => {
    const config: Partial<SearchConfig> = {
      source: 'builtin',
      popularToolsCount: 5,
      verbose: true
    };
    const engine = createSearchEngine(config);
    expect(engine).toBeInstanceOf(SearchEngine);
  });

  it('应该能清除缓存', async () => {
    const engine = createSearchEngine({ source: 'builtin' });
    await engine.search('test'); // 初始化缓存
    engine.clearCache(); // 应该不抛出错误
    const results = await engine.search('stock');
    expect(results.length).toBeGreaterThan(0);
  });
});
