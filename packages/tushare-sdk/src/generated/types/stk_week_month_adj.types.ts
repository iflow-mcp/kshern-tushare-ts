// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票周/月线行情(复权--每日更新) - stk_week_month_adj 的参数类型
export interface StkWeekMonthAdjParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly freq: string; // 频率week周，month月
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票周/月线行情(复权--每日更新) - stk_week_month_adj 的返回实体类型
export interface StkWeekMonthAdjEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly end_date: string; // 计算截止日期
  readonly freq: string; // 频率(周week,月month)
  readonly open: number; // (周/月)开盘价
  readonly high: number; // (周/月)最高价
  readonly low: number; // (周/月)最低价
  readonly close: number; // (周/月)收盘价
  readonly pre_close: number; // 上一(周/月)收盘价【除权价，前复权】
  readonly open_qfq: number; // 前复权(周/月)开盘价
  readonly high_qfq: number; // 前复权(周/月)最高价
  readonly low_qfq: number; // 前复权(周/月)最低价
  readonly close_qfq: number; // 前复权(周/月)收盘价
  readonly open_hfq: number; // 后复权(周/月)开盘价
  readonly high_hfq: number; // 后复权(周/月)最高价
  readonly low_hfq: number; // 后复权(周/月)最低价
  readonly close_hfq: number; // 后复权(周/月)收盘价
  readonly vol: number; // (周/月)成交量
  readonly amount: number; // (周/月)成交额
  readonly change: number; // (周/月)涨跌额
  readonly pct_chg: number; // (周/月)涨跌幅 【基于除权后的昨收计算的涨跌幅：（今收-除权昨收）/除权昨收 】
}