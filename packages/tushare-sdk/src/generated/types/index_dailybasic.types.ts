// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：大盘指数每日指标 - index_dailybasic 的参数类型
export interface IndexDailybasicParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // TS指数代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：大盘指数每日指标 - index_dailybasic 的返回实体类型
export interface IndexDailybasicEntity {
  readonly ts_code: string; // TS代码
  readonly trade_date: string; // 交易日期
  readonly total_mv: number; // 当日总市值
  readonly float_mv: number; // 当日流通市值
  readonly total_share: number; // 当日总股本
  readonly float_share: number; // 当日流通股本
  readonly free_share: number; // 当日自由流通股本
  readonly turnover_rate: number; // 换手率
  readonly turnover_rate_f: number; // 换手率(自由流通股本)
  readonly pe: number; // 市盈率
  readonly pe_ttm: number; // 市盈率TTM
  readonly pb: number; // 市净率
}