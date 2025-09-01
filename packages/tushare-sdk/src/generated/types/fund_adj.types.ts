// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：基金复权因子 - fund_adj 的参数类型
export interface FundAdjParams {
  readonly ts_code?: string; // TS基金代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly offset?: string; // 开始行数
  readonly limit?: string; // 最大行数
}

// 中文注释：基金复权因子 - fund_adj 的返回实体类型
export interface FundAdjEntity {
  readonly ts_code: string; // ts基金代码
  readonly trade_date: string; // 交易日期
  readonly adj_factor: number; // 复权因子
  readonly discount_rate: number | null; // 贴水率（%）
}