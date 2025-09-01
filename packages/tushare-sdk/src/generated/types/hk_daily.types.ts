// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股行情 - hk_daily 的参数类型
export interface HkDailyParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：港股行情 - hk_daily 的返回实体类型
export interface HkDailyEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly open: number; // 开盘价
  readonly high: number; // 最高价
  readonly low: number; // 最低价
  readonly close: number; // 收盘价
  readonly pre_close: number; // 昨收价
  readonly change: number; // 涨跌额
  readonly pct_chg: number; // 涨跌幅
  readonly vol: number; // 成交量
  readonly amount: number; // 成交额
}