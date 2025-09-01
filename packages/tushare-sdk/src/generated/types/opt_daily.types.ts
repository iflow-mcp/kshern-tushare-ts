// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：期权日线行情 - opt_daily 的参数类型
export interface OptDailyParams {
  readonly ts_code?: string; // TS合约代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly exchange?: string; // 交易所
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：期权日线行情 - opt_daily 的返回实体类型
export interface OptDailyEntity {
  readonly ts_code: string; // TS代码
  readonly trade_date: string; // 交易日期
  readonly exchange: string; // 交易市场
  readonly pre_settle: number; // 昨结算价
  readonly pre_close: number; // 前收盘价
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly close: number; // 收盘价
  readonly settle: number; // 结算价
  readonly vol: number; // 成交量(手)
  readonly amount: number; // 成交金额(万元)
  readonly oi: number; // 持仓量(手)
}