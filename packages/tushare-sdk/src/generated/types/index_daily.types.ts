// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：指数日线行情 - index_daily 的参数类型
export interface IndexDailyParams {
  readonly ts_code: string; // 指数代码
  readonly trade_date?: string; // 交易日期(格式：YYYYMMDD，下同)
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：指数日线行情 - index_daily 的返回实体类型
export interface IndexDailyEntity {
  readonly ts_code: string;
  readonly trade_date: string;
  readonly close: number;
  readonly open: number;
  readonly high: number;
  readonly low: number;
  readonly pre_close: number;
  readonly change: number;
  readonly pct_chg: number;
  readonly vol: number;
  readonly amount: number;
}