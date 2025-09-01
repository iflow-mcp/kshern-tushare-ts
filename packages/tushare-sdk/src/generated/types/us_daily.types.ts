// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：美股行情 - us_daily 的参数类型
export interface UsDailyParams {
  readonly ts_code?: string; // 股票代码（e.g. AAPL）
  readonly trade_date?: string; // 交易日期（YYYYMMDD）
  readonly start_date?: string; // 开始日期（YYYYMMDD）
  readonly end_date?: string; // 结束日期（YYYYMMDD）
  readonly offset?: number; // 开始行数
  readonly limit?: number; // 每页行数行数
}

// 中文注释：美股行情 - us_daily 的返回实体类型
export interface UsDailyEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly close: number; // 收盘价
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly pre_close: number; // 昨收价
  readonly change: number | null; // 涨跌额
  readonly pct_change: number; // 涨跌幅
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
  readonly vwap: number; // 平均价
  readonly adj_factor: number | null; // 复权因子
  readonly turnover_ratio: number | null; // 换手率
  readonly total_mv: number | null; // 总市值
  readonly pe: number | null; // PE
  readonly pb: number | null; // PB
}