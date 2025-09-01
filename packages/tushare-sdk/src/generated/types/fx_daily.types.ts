// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：外汇日线行情 - fx_daily 的参数类型
export interface FxDailyParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期（GMT）
  readonly start_date?: string; // 开始日期（GMT）
  readonly end_date?: string; // 结束日期（GMT）
  readonly exchange?: string; // 交易商
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：外汇日线行情 - fx_daily 的返回实体类型
export interface FxDailyEntity {
  readonly ts_code: string; // 外汇代码
  readonly trade_date: string; // 交易日期
  readonly bid_open: number; // 买入开盘价
  readonly bid_close: number; // 买入收盘价
  readonly bid_high: number; // 买入最高价
  readonly bid_low: number; // 买入最低价
  readonly ask_open: number; // 卖出开盘价
  readonly ask_close: number; // 卖出收盘价
  readonly ask_high: number; // 卖出最高价
  readonly ask_low: number; // 卖出最低价
  readonly tick_qty: number; // 报价笔数
  readonly exchange: string | null; // 交易商
}