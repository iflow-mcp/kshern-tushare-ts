// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：期货周/月线行情(每日更新) - fut_weekly_monthly 的参数类型
export interface FutWeeklyMonthlyParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly freq: string; // 频率week周，month月
  readonly exchange?: string; // 交易所
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：期货周/月线行情(每日更新) - fut_weekly_monthly 的返回实体类型
export interface FutWeeklyMonthlyEntity {
  readonly ts_code: string; // 期货代码
  readonly trade_date: string; // 交易日期
  readonly end_date: string; // 计算截止日期
  readonly freq: string; // 频率(周week,月month)
  readonly open: number; // (周/月)开盘价
  readonly high: number; // (周/月)最高价
  readonly low: number; // (周/月)最低价
  readonly close: number; // (周/月)收盘价
  readonly pre_close: number; // 前一(周/月)收盘价
  readonly settle: number; // (周/月)结算价
  readonly pre_settle: number; // 前一(周/月)结算价
  readonly vol: number; // (周/月)成交量(手)
  readonly amount: number; // (周/月)成交金额(万元)
  readonly oi: number; // (周/月)持仓量(手)
  readonly oi_chg: number; // (周/月)持仓量变化
  readonly exchange: string; // 交易所
  readonly change1: number; // (周/月)涨跌1 收盘价-昨结算价
  readonly change2: number; // (周/月)涨跌2 结算价-昨结算价
}