// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：结算参数 - fut_settle 的参数类型
export interface FutSettleParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // 合约代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly exchange?: string; // 交易所代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：结算参数 - fut_settle 的返回实体类型
export interface FutSettleEntity {
  readonly ts_code: string; // 合约代码
  readonly trade_date: string; // 交易日期
  readonly settle: number; // 结算价
  readonly trading_fee_rate: number; // 交易手续费率
  readonly trading_fee: number; // 交易手续费
  readonly delivery_fee: number; // 交割手续费
  readonly b_hedging_margin_rate: number; // 买套保交易保证金率
  readonly s_hedging_margin_rate: number; // 卖套保交易保证金率
  readonly long_margin_rate: number; // 买投机交易保证金率
  readonly short_margin_rate: number; // 卖投机交易保证金率
  readonly offset_today_fee: number | null; // 平今仓手续率
  readonly exchange: string | null; // 交易所
}