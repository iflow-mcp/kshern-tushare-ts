// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：融资融券标的（新） - margin_secs 的参数类型
export interface MarginSecsParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日
  readonly exchange?: string; // 交易所
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：融资融券标的（新） - margin_secs 的返回实体类型
export interface MarginSecsEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly exchange: string; // 交易所
}