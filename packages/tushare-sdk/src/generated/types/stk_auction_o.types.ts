// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票开盘集合竞价数据 - stk_auction_o 的参数类型
export interface StkAuctionOParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期(YYYYMMDD)
  readonly start_date?: string; // 开始日期(YYYYMMDD)
  readonly end_date?: string; // 结束日期(YYYYMMDD)
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票开盘集合竞价数据 - stk_auction_o 的返回实体类型
export interface StkAuctionOEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly close: number; // 开盘集合竞价收盘价
  readonly open: number; // 开盘集合竞价开盘价
  readonly high: number; // 开盘集合竞价最高价
  readonly low: number; // 开盘集合竞价最低价
  readonly vol: number; // 开盘集合竞价成交量
  readonly amount: number; // 开盘集合竞价成交额
  readonly vwap: number; // 开盘集合竞价均价
}