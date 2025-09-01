#!/usr/bin/env node
// 中文注释：构建搜索索引脚本 - 从 apis.json 和 nav.json 生成轻量搜索索引

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 中文注释：轻量搜索索引条目类型
interface SearchIndexItem {
  name: string;              // API 名称
  title: string;             // 中文标题
  description?: string;      // 描述（截断到200字符）
  categoryPath: string[];    // 分类路径，如 ["数据接口","股票数据","行情数据"]
  inputParams: string[];     // 输入参数名列表
  outputFields: string[];    // 输出字段名列表
  aliases: string[];         // 别名/同义词
  keywords: string[];        // 关键词（合并各字段的搜索词）
  presets?: {                // 字段预设
    minimal?: string[];
    basic?: string[];
  };
}

// 中文注释：原始 API 数据结构
interface APIData {
  id: number;
  name: string;
  title: string;
  inputs: Array<{
    name: string;
    data_type: string;
    must: string;
    desc?: string;
  }>;
  outputs: Array<{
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
  children: NavNode[];
}

// 中文注释：构建分类路径映射
function buildCategoryMap(navNodes: NavNode[], parentPath: string[] = []): Map<number, string[]> {
  const categoryMap = new Map<number, string[]>();
  
  for (const node of navNodes) {
    const currentPath = [...parentPath, node.title];
    categoryMap.set(node.id, currentPath);
    
    // 递归处理子节点
    if (node.children && node.children.length > 0) {
      const childMap = buildCategoryMap(node.children, currentPath);
      for (const [id, path] of childMap) {
        categoryMap.set(id, path);
      }
    }
  }
  
  return categoryMap;
}

// 中文注释：生成别名和同义词
function generateAliases(name: string, title: string, categoryPath: string[]): string[] {
  const aliases = new Set<string>();
  
  // 基于名称生成别名
  aliases.add(name);
  if (name.includes('_')) {
    aliases.add(name.replace(/_/g, ''));
    aliases.add(name.replace(/_/g, '-'));
  }
  
  // 基于标题生成别名
  aliases.add(title);
  
  // 常见同义词映射
  const synonymMap: Record<string, string[]> = {
    'daily': ['日线', 'K线', 'kline', 'ohlc', '日行情'],
    'weekly': ['周线', '周K', '周行情'],
    'monthly': ['月线', '月K', '月行情'],
    'basic': ['基础', '基本', '列表'],
    'income': ['利润表', '损益表', '收入'],
    'balancesheet': ['资产负债表', '资产负债', 'balance'],
    'cashflow': ['现金流', '现金流量表', 'cash'],
    'fund': ['基金', '公募', '私募'],
    'index': ['指数', '指标'],
    'dividend': ['分红', '股息', '红利', '送股'],
    'suspend': ['停牌', '复牌', '暂停'],
    'adj_factor': ['复权', '复权因子', 'adjust', 'factor'],
    'moneyflow': ['资金流向', '资金流', '净流入', '净流出', '主力'],
    'forecast': ['业绩预告', '预告', '业绩'],
    'express': ['业绩快报', '快报'],
    'limit': ['涨停', '跌停', '涨跌停']
  };
  
  // 应用同义词映射
  for (const [key, values] of Object.entries(synonymMap)) {
    if (name.includes(key) || title.includes(key)) {
      values.forEach(v => aliases.add(v));
    }
  }
  
  // 从分类路径提取关键词
  categoryPath.forEach(cat => {
    if (cat !== '数据接口') { // 跳过顶级通用分类
      aliases.add(cat);
    }
  });
  
  return Array.from(aliases).filter(a => a.length > 0);
}

// 中文注释：生成关键词
function generateKeywords(item: SearchIndexItem): string[] {
  const keywords = new Set<string>();
  
  // 添加基本信息
  keywords.add(item.name);
  keywords.add(item.title);
  
  // 添加别名
  item.aliases.forEach(alias => keywords.add(alias));
  
  // 添加分类关键词
  item.categoryPath.forEach(cat => keywords.add(cat));
  
  // 添加参数和字段关键词（仅核心字段）
  const coreFields = ['ts_code', 'trade_date', 'open', 'high', 'low', 'close', 'vol', 'name'];
  item.inputParams.concat(item.outputFields)
    .filter(field => coreFields.includes(field))
    .forEach(field => keywords.add(field));
  
  return Array.from(keywords).filter(k => k.length > 1); // 过滤单字符
}

// 中文注释：生成字段预设
function generatePresets(outputFields: string[]): { minimal?: string[]; basic?: string[] } {
  const presets: { minimal?: string[]; basic?: string[] } = {};
  
  // 核心字段优先级映射
  const fieldPriority: Record<string, number> = {
    'ts_code': 10,
    'trade_date': 9,
    'end_date': 9,
    'ann_date': 8,
    'name': 8,
    'open': 7,
    'high': 7,
    'low': 7,
    'close': 7,
    'vol': 6,
    'amount': 6,
    'turnover_rate': 5,
    'pe': 5,
    'pb': 5,
    'revenue': 5,
    'n_income': 5,
    'total_assets': 4,
    'total_liab': 4,
    'unit_nav': 4,
    'accum_nav': 4
  };
  
  // 按优先级排序字段
  const sortedFields = outputFields
    .map(field => ({ field, priority: fieldPriority[field] || 0 }))
    .sort((a, b) => b.priority - a.priority)
    .map(item => item.field);
  
  // minimal: 3-5个核心字段
  if (sortedFields.length > 0) {
    presets.minimal = sortedFields.slice(0, Math.min(5, Math.max(3, Math.ceil(sortedFields.length * 0.3))));
  }
  
  // basic: 8-12个常用字段
  if (sortedFields.length > 5) {
    presets.basic = sortedFields.slice(0, Math.min(12, Math.max(8, Math.ceil(sortedFields.length * 0.6))));
  }
  
  return presets;
}

// 中文注释：主构建函数
async function buildSearchIndex(): Promise<void> {
  const outDir = join(__dirname, '..', 'out');
  const apisJsonPath = join(outDir, 'apis.json');
  const navJsonPath = join(outDir, 'nav.json');
  const outputPath = join(outDir, 'search-index.min.json');
  
  // 中文注释：MCP 包的 assets 目录（仅写入搜索索引文件）
  const mcpAssetsDir = join(__dirname, '..', '..', 'mcp', 'assets');
  const mcpOutputPath = join(mcpAssetsDir, 'search-index.min.json');
  
  console.log('🔍 开始构建搜索索引...');
  console.log(`📂 输出目录: ${outDir}`);
  console.log(`📂 MCP Assets 目录: ${mcpAssetsDir}`);
  console.log(`📄 APIs 文件: ${apisJsonPath}`);
  console.log(`📄 导航文件: ${navJsonPath}`);
  console.log(`📄 输出文件: ${outputPath}`);
  console.log(`📄 MCP 输出文件: ${mcpOutputPath}`);
  
  // 检查输入文件
  if (!existsSync(apisJsonPath)) {
    throw new Error(`APIs 数据文件不存在: ${apisJsonPath}`);
  }
  if (!existsSync(navJsonPath)) {
    throw new Error(`导航数据文件不存在: ${navJsonPath}`);
  }
  
  console.log('✅ 输入文件检查通过');
  
  // 读取数据
  console.log('📖 读取 APIs 和导航数据...');
  const apisData = JSON.parse(readFileSync(apisJsonPath, 'utf-8'));
  const navData = JSON.parse(readFileSync(navJsonPath, 'utf-8'));
  
  if (!apisData.apis || !Array.isArray(apisData.apis)) {
    throw new Error('APIs 数据格式错误：缺少 apis 数组');
  }
  
  // 构建分类映射
  console.log('🗂️  构建分类映射...');
  const categoryMap = buildCategoryMap(navData);
  
  // 构建搜索索引
  console.log('🔨 构建搜索索引...');
  const searchIndex: SearchIndexItem[] = [];
  
  for (const api of apisData.apis as APIData[]) {
    const inputParams = api.inputs?.map(input => input.name) || [];
    const outputFields = api.outputs?.map(output => output.name) || [];
    const categoryPath = categoryMap.get(api.id) || ['未分类'];
    
    const aliases = generateAliases(api.name, api.title, categoryPath);
    const presets = generatePresets(outputFields);
    
    const item: SearchIndexItem = {
      name: api.name,
      title: api.title,
      description: api.title, // 简化描述为标题
      categoryPath,
      inputParams,
      outputFields,
      aliases,
      keywords: [], // 稍后生成
      presets
    };
    
    // 生成关键词
    item.keywords = generateKeywords(item);
    
    searchIndex.push(item);
  }
  
  // 统计信息
  const stats = {
    totalAPIs: searchIndex.length,
    totalCategories: new Set(searchIndex.flatMap(item => item.categoryPath)).size,
    totalAliases: searchIndex.reduce((sum, item) => sum + item.aliases.length, 0),
    avgAliasesPerAPI: Math.round(searchIndex.reduce((sum, item) => sum + item.aliases.length, 0) / searchIndex.length * 10) / 10,
    generatedAt: new Date().toISOString()
  };
  
  // 输出结果
  const result = {
    meta: {
      version: '1.0.0',
      source: 'tushare-docgen',
      ...stats
    },
    index: searchIndex
  };
  
  // 确保输出目录存在
  if (!existsSync(dirname(outputPath))) {
    mkdirSync(dirname(outputPath), { recursive: true });
  }
  if (!existsSync(mcpAssetsDir)) {
    mkdirSync(mcpAssetsDir, { recursive: true });
  }
  
  // 写入文件到两个位置（docgen/out 与 mcp/assets）
  const jsonContent = JSON.stringify(result, null, 2);
  writeFileSync(outputPath, jsonContent, 'utf-8');
  writeFileSync(mcpOutputPath, jsonContent, 'utf-8');
  
  console.log('✅ 搜索索引构建完成！');
  console.log(`📊 统计信息:`);
  console.log(`   - API 总数: ${stats.totalAPIs}`);
  console.log(`   - 分类总数: ${stats.totalCategories}`);
  console.log(`   - 别名总数: ${stats.totalAliases}`);
  console.log(`   - 平均别名数: ${stats.avgAliasesPerAPI}`);
  console.log(`📁 输出文件: ${outputPath}`);
  console.log(`📁 MCP 输出文件: ${mcpOutputPath}`);
  console.log(`📦 文件大小: ${Math.round(readFileSync(outputPath).length / 1024)} KB`);
}

// 中文注释：直接执行构建（用于 tsx 调用）
buildSearchIndex().catch(error => {
  console.error('❌ 构建搜索索引失败:', error.message);
  process.exit(1);
});

export { buildSearchIndex, type SearchIndexItem };
