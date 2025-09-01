// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股复权行情 - hk_daily_adj 的参数类型
export interface HkDailyAdjParams {
  readonly ts_code?: string; // 股票代码（e.g. 00001.HK）
  readonly trade_date?: string; // 交易日期（YYYYMMDD）
  readonly start_date?: string; // 开始日期（YYYYMMDD）
  readonly end_date?: string; // 结束日期（YYYYMMDD）
  readonly offset?: number; // 开始行数
  readonly limit?: number; // 每页行数行数
  readonly symbol?: string;
}

// 中文注释：港股复权行情 - hk_daily_adj 的返回实体类型
export interface HkDailyAdjEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly close: number; // 收盘价
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly pre_close: number; // 昨收价
  readonly change: number; // 涨跌额
  readonly pct_change: number; // 涨跌幅
  readonly vol: string; // 成交量
  readonly amount: number; // 成交额
  readonly vwap: number; // 平均价
  readonly adj_factor: number; // 复权因子
  readonly turnover_ratio: number; // 换手率
  readonly free_share: string; // 流通股本
  readonly total_share: string; // 总股本
  readonly free_mv: number; // 流通市值
  readonly total_mv: number; // 总市值
}