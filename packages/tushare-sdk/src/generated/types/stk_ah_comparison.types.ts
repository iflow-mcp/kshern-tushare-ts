// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：AH股比价 - stk_ah_comparison 的参数类型
export interface StkAhComparisonParams {
  readonly hk_code?: string; // 港股股票代码
  readonly ts_code?: string; // A股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：AH股比价 - stk_ah_comparison 的返回实体类型
export interface StkAhComparisonEntity {
  readonly hk_code: string; // 港股股票代码
  readonly ts_code: string; // A股股票代码
  readonly trade_date: string; // 交易日期
  readonly hk_name: string; // 港股股票名称
  readonly hk_pct_chg: number; // 港股股票涨跌幅
  readonly hk_close: number; // 港股股票收盘价
  readonly name: string; // A股股票名称
  readonly close: number; // A股股票收盘价
  readonly pct_chg: number; // A股股票涨跌幅
  readonly ah_comparison: number; // 比价(A/H)
  readonly ah_premium: number; // 溢价(A/H)%
}