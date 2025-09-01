// 中文注释：搜索引擎单元测试
import { describe, it, expect } from 'vitest';
import { SearchEngine } from '../search.js';

describe('SearchEngine', () => {
  const searchEngine = new SearchEngine();

  describe('search', () => {
    it('应能够搜索股票相关API', () => {
      const results = searchEngine.search('股票', 5);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name).toBe('stock_basic');
      expect(results[0].score).toBeGreaterThan(0);
    });

    it('应能够搜索日线数据', () => {
      const results = searchEngine.search('日线', 3);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some(r => r.name === 'daily')).toBe(true);
    });

    it('空查询应返回空结果', () => {
      const results = searchEngine.search('', 10);
      expect(results).toEqual([]);
    });

    it('应按相关性分数排序', () => {
      const results = searchEngine.search('基金', 5);
      expect(results.length).toBeGreaterThan(1);
      
      // 验证分数递减排序
      for (let i = 1; i < results.length; i++) {
        expect(results[i-1].score).toBeGreaterThanOrEqual(results[i].score);
      }
    });
  });

  describe('getByCategory', () => {
    it('应能够获取所有API', () => {
      const allAPIs = searchEngine.getByCategory();
      expect(allAPIs.length).toBeGreaterThan(0);
    });

    it('应能够按分类筛选', () => {
      const stockAPIs = searchEngine.getByCategory('股票数据');
      expect(stockAPIs.length).toBeGreaterThan(0);
      expect(stockAPIs.every(api => api.category === '股票数据')).toBe(true);
    });
  });

  describe('getCategories', () => {
    it('应返回所有分类', () => {
      const categories = searchEngine.getCategories();
      expect(categories.length).toBeGreaterThan(0);
      expect(categories).toContain('股票数据');
      expect(categories).toContain('基金数据');
      expect(categories).toContain('财务数据');
    });
  });

  describe('getRecommended', () => {
    it('应返回推荐API列表', () => {
      const recommended = searchEngine.getRecommended(5);
      expect(recommended.length).toBe(5);
      expect(recommended[0]).toHaveProperty('name');
      expect(recommended[0]).toHaveProperty('title');
      expect(recommended[0]).toHaveProperty('reason');
    });
  });

  describe('findSimilarAPIs', () => {
    it('应能够找到相似的API名称', () => {
      const similar = searchEngine.findSimilarAPIs('stock', 3);
      expect(similar.length).toBeGreaterThan(0);
      expect(similar).toContain('stock_basic');
    });

    it('应能够处理部分匹配', () => {
      const similar = searchEngine.findSimilarAPIs('fund', 3);
      expect(similar.length).toBeGreaterThan(0);
      expect(similar.some(name => name.includes('fund'))).toBe(true);
    });
  });

  describe('getStats', () => {
    it('应返回统计信息', () => {
      const stats = searchEngine.getStats();
      expect(stats).toHaveProperty('totalAPIs');
      expect(stats).toHaveProperty('categories');
      expect(stats).toHaveProperty('indexSize');
      expect(stats.totalAPIs).toBeGreaterThan(0);
      expect(stats.categories).toBeGreaterThan(0);
    });
  });
});
