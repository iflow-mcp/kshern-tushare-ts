// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：债券回购日行情 - repo_daily 的参数类型
export interface RepoDailyParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期(YYYYMMDD格式，下同)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：债券回购日行情 - repo_daily 的返回实体类型
export interface RepoDailyEntity {
  readonly ts_code: string; // TS代码
  readonly trade_date: string; // 交易日期
  readonly repo_maturity: string; // 期限品种
  readonly pre_close: number; // 前收盘(%)
  readonly open: number; // 开盘价(%)
  readonly high: number; // 最高价(%)
  readonly low: number; // 最低价(%)
  readonly close: number; // 收盘价(%)
  readonly weight: number; // 加权价(%)
  readonly weight_r: number; // 加权价(利率债)(%)
  readonly amount: number; // 成交金额(万元)
  readonly num: number; // 成交笔数(笔)
}