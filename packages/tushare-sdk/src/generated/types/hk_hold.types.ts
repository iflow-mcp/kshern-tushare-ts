// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：沪深股通持股明细 - hk_hold 的参数类型
export interface HkHoldParams {
  readonly code?: string; // 交易所代码
  readonly ts_code?: string; // TS股票代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly exchange?: string; // SH沪股通SZ深股通
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：沪深股通持股明细 - hk_hold 的返回实体类型
export interface HkHoldEntity {
  readonly code: string; // 原始代码
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS代码
  readonly name: string; // 股票名称
  readonly vol: string; // 持股数量
  readonly ratio: number; // 持股占比
  readonly exchange: string; // 类型：SH沪股通SZ深港通
}