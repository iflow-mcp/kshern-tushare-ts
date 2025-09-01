// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：当日集合竞价 - stk_auction 的参数类型
export interface StkAuctionParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期（YYYYMMDD格式，下同)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly ts_type?: string; // 类型
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：当日集合竞价 - stk_auction 的返回实体类型
export interface StkAuctionEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly vol: number; // 成交量
  readonly price: number; // 成交均价（元）
  readonly amount: number; // 成交金额（元）
  readonly pre_close: number; // 昨收价
  readonly turnover_rate: number; // 换手率（%）
  readonly volume_ratio: number; // 量比
  readonly float_share: number; // 流通股本（万股）
}