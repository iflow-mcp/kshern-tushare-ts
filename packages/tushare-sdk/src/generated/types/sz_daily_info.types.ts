// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：深圳市场每日交易概况 - sz_daily_info 的参数类型
export interface SzDailyInfoParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // 板块代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：深圳市场每日交易概况 - sz_daily_info 的返回实体类型
export interface SzDailyInfoEntity {
  readonly trade_date: string;
  readonly ts_code: string; // 市场类型
  readonly count: number; // 股票个数
  readonly amount: number; // 成交金额
  readonly vol: string; // 成交量
  readonly total_share: number; // 总股本
  readonly total_mv: number; // 总市值
  readonly float_share: number; // 流通股票
  readonly float_mv: number; // 流通市值
}