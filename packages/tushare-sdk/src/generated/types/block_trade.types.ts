// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：大宗交易 - block_trade 的参数类型
export interface BlockTradeParams {
  readonly ts_code?: string; // TS代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：大宗交易 - block_trade 的返回实体类型
export interface BlockTradeEntity {
  readonly ts_code: string; // TS代码
  readonly trade_date: string; // 交易日历
  readonly price: number; // 成交价
  readonly vol: number; // 成交量（万股）
  readonly amount: number; // 成交金额
  readonly buyer: string; // 买方营业部
  readonly seller: string; // 卖房营业部
}