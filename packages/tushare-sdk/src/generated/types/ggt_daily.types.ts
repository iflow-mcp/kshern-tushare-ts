// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股通每日成交统计 - ggt_daily 的参数类型
export interface GgtDailyParams {
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：港股通每日成交统计 - ggt_daily 的返回实体类型
export interface GgtDailyEntity {
  readonly trade_date: string; // 交易日期
  readonly buy_amount: number; // 买入成交金额（亿元）
  readonly buy_volume: number; // 买入成交笔数（万笔）
  readonly sell_amount: number; // 卖出成交金额（亿元）
  readonly sell_volume: number; // 卖出成交笔数（万笔）
}