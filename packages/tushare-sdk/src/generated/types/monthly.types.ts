// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：月线行情 - monthly 的参数类型
export interface MonthlyParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：月线行情 - monthly 的返回实体类型
export interface MonthlyEntity {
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