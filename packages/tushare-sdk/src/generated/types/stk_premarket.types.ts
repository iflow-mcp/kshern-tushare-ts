// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：盘前数据 - stk_premarket 的参数类型
export interface StkPremarketParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：盘前数据 - stk_premarket 的返回实体类型
export interface StkPremarketEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS股票代码
  readonly total_share: number; // 总股本
  readonly float_share: number; // 流通股本
  readonly pre_close: number; // 昨日收盘价
  readonly up_limit: number; // 涨停价
  readonly down_limit: number; // 跌停价
}