// 中文注释：字段预设包定义与管理
import { FieldPreset } from './types.js';

// 中文注释：通用字段预设包（适用于大多数接口）
const COMMON_PRESETS: FieldPreset = {
  minimal: ['ts_code', 'trade_date', 'close'],
  basic: ['ts_code', 'trade_date', 'open', 'high', 'low', 'close', 'vol', 'amount'],
};

// 中文注释：按接口类型分组的字段预设包
const TYPE_SPECIFIC_PRESETS: Record<string, FieldPreset> = {
  // 中文注释：股票基础信息类
  stock_basic: {
    minimal: ['ts_code', 'symbol', 'name'],
    basic: ['ts_code', 'symbol', 'name', 'area', 'industry', 'market', 'list_date'],
  },
  
  // 中文注释：股票日线数据类
  daily: {
    minimal: ['ts_code', 'trade_date', 'close'],
    basic: ['ts_code', 'trade_date', 'open', 'high', 'low', 'close', 'vol', 'amount'],
  },
  
  // 中文注释：资金流向类
  moneyflow: {
    minimal: ['ts_code', 'trade_date', 'net_mf'],
    basic: ['ts_code', 'trade_date', 'buy_sm_amount', 'sell_sm_amount', 'net_mf', 'net_mf_ratio'],
  },
  
  // 中文注释：基金基础信息类
  fund_basic: {
    minimal: ['ts_code', 'name', 'fund_type'],
    basic: ['ts_code', 'name', 'fund_type', 'invest_type', 'setup_date', 'due_date', 'm_fee'],
  },
  
  // 中文注释：财务数据类
  income: {
    minimal: ['ts_code', 'end_date', 'revenue', 'n_income'],
    basic: ['ts_code', 'end_date', 'revenue', 'total_cogs', 'oper_profit', 'n_income', 'eps'],
  },
  
  balancesheet: {
    minimal: ['ts_code', 'end_date', 'total_assets', 'total_liab'],
    basic: ['ts_code', 'end_date', 'total_assets', 'total_liab', 'total_equity', 'total_cur_assets'],
  },
  
  cashflow: {
    minimal: ['ts_code', 'end_date', 'net_profit', 'n_cashflow_act'],
    basic: ['ts_code', 'end_date', 'net_profit', 'n_cashflow_act', 'n_cashflow_inv', 'n_cashflow_fin'],
  },
  
  // 中文注释：指数数据类
  index_basic: {
    minimal: ['ts_code', 'name', 'market'],
    basic: ['ts_code', 'name', 'market', 'publisher', 'category', 'base_date', 'base_point'],
  },
  
  index_daily: {
    minimal: ['ts_code', 'trade_date', 'close'],
    basic: ['ts_code', 'trade_date', 'open', 'high', 'low', 'close', 'vol', 'amount'],
  },
};

// 中文注释：从 API 名称推断接口类型
function inferAPIType(apiName: string): string {
  // 中文注释：精确匹配
  if (TYPE_SPECIFIC_PRESETS[apiName]) {
    return apiName;
  }
  
  // 中文注释：模糊匹配规则
  if (apiName.includes('basic')) return 'basic_info';
  if (apiName.includes('daily')) return 'daily';
  if (apiName.includes('income')) return 'income';
  if (apiName.includes('balance')) return 'balancesheet';
  if (apiName.includes('cashflow')) return 'cashflow';
  if (apiName.includes('fund')) return 'fund_basic';
  if (apiName.includes('index')) return 'index_basic';
  if (apiName.includes('moneyflow') || apiName.includes('money_flow')) return 'moneyflow';
  
  return 'common';
}

// 中文注释：获取指定 API 的字段预设包
export function getFieldPresets(apiName: string): FieldPreset {
  const type = inferAPIType(apiName);
  return TYPE_SPECIFIC_PRESETS[type] || COMMON_PRESETS;
}

// 中文注释：展开字段预设并与自定义字段合并去重
export function expandFieldsWithPreset(
  apiName: string,
  preset?: 'minimal' | 'basic' | 'full',
  customFields?: string[]
): string[] | undefined {
  // 中文注释：如果既没有预设也没有自定义字段，返回 undefined（获取所有字段）
  if (!preset && (!customFields || customFields.length === 0)) {
    return undefined;
  }
  
  const fieldSet = new Set<string>();
  
  // 中文注释：添加预设字段
  if (preset && preset !== 'full') {
    const presets = getFieldPresets(apiName);
    const presetFields = presets[preset];
    if (presetFields) {
      presetFields.forEach(field => fieldSet.add(field));
    }
  }
  
  // 中文注释：添加自定义字段
  if (customFields) {
    customFields.forEach(field => fieldSet.add(field));
  }
  
  // 中文注释：如果选择了 full 预设，返回 undefined（获取所有字段）
  if (preset === 'full') {
    return undefined;
  }
  
  return Array.from(fieldSet);
}

// 中文注释：验证字段是否在允许的字段列表中
export function validateFields(
  apiName: string,
  requestedFields: string[],
  validFields: string[]
): { valid: string[]; invalid: string[] } {
  const validSet = new Set(validFields);
  const valid: string[] = [];
  const invalid: string[] = [];
  
  for (const field of requestedFields) {
    if (validSet.has(field)) {
      valid.push(field);
    } else {
      invalid.push(field);
    }
  }
  
  return { valid, invalid };
}

// 中文注释：获取所有预设包的摘要信息（用于文档生成）
export function getPresetsSummary(): Record<string, { apis: string[]; fields: FieldPreset }> {
  const summary: Record<string, { apis: string[]; fields: FieldPreset }> = {};
  
  // 中文注释：添加通用预设
  summary.common = {
    apis: ['其他未特别指定的接口'],
    fields: COMMON_PRESETS,
  };
  
  // 中文注释：添加特定类型预设
  for (const [type, preset] of Object.entries(TYPE_SPECIFIC_PRESETS)) {
    summary[type] = {
      apis: [type],
      fields: preset,
    };
  }
  
  return summary;
}
