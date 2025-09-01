// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票周/月线行情(每日更新) - stk_weekly_monthly 的参数类型
export interface StkWeeklyMonthlyParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly freq: string; // 频率week周，month月
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票周/月线行情(每日更新) - stk_weekly_monthly 的返回实体类型
export interface StkWeeklyMonthlyEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly end_date: string; // 计算截止日期
  readonly freq: string; // 频率(周week,月month)
  readonly open: number; // (周/月)开盘价
  readonly high: number; // (周/月)最高价
  readonly low: number; // (周/月)最低价
  readonly close: number; // (周/月)收盘价
  readonly pre_close: number; // 上一(周/月)收盘价
  readonly vol: number; // (周/月)成交量
  readonly amount: number; // (周/月)成交额
  readonly change: number; // (周/月)涨跌额
  readonly pct_chg: number; // (周/月)涨跌幅(未复权,如果是复权请用 通用行情接口)
}