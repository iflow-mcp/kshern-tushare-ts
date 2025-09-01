// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：中信行业指数行情 - ci_daily 的参数类型
export interface CiDailyParams {
  readonly ts_code?: string; // 行业代码
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：中信行业指数行情 - ci_daily 的返回实体类型
export interface CiDailyEntity {
  readonly ts_code: string; // 指数代码
  readonly trade_date: string; // 交易日期
  readonly open: number; // 开盘点位
  readonly low: number; // 最低点位
  readonly high: number; // 最高点位
  readonly close: number; // 收盘点位
  readonly pre_close: number; // 昨日收盘点位
  readonly change: number; // 涨跌点位
  readonly pct_change: number; // 涨跌幅
  readonly vol: number; // 成交量（万股）
  readonly amount: number; // 成交额（万元）
}