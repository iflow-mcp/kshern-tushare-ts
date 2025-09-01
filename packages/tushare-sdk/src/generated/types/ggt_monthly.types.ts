// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：港股通每月成交统计 - ggt_monthly 的参数类型
export interface GgtMonthlyParams {
  readonly month?: string; // 月度
  readonly start_month?: string; // 开始月度
  readonly end_month?: string; // 结束月度
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：港股通每月成交统计 - ggt_monthly 的返回实体类型
export interface GgtMonthlyEntity {
  readonly month: string; // 交易日期
  readonly day_buy_amt: number; // 当月日均买入成交金额（亿元）
  readonly day_buy_vol: number; // 当月日均买入成交笔数（万笔）
  readonly day_sell_amt: number; // 当月日均卖出成交金额（亿元）
  readonly day_sell_vol: number; // 当月日均卖出成交笔数（万笔）
  readonly total_buy_amt: number; // 总买入成交金额（亿元）
  readonly total_buy_vol: number; // 总买入成交笔数（万笔）
  readonly total_sell_amt: number; // 总卖出成交金额（亿元）
  readonly total_sell_vol: number; // 总卖出成交笔数（万笔）
}