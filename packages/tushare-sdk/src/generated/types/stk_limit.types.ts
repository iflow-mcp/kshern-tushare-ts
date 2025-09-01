// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：每日涨跌停价格 - stk_limit 的参数类型
export interface StkLimitParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly offset?: number; // 开始行数
  readonly limit?: number; // 每页最大条数
}

// 中文注释：每日涨跌停价格 - stk_limit 的返回实体类型
export interface StkLimitEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS股票代码
  readonly pre_close: number | null; // 昨日收盘价
  readonly up_limit: number; // 涨停价
  readonly down_limit: number; // 跌停价
}