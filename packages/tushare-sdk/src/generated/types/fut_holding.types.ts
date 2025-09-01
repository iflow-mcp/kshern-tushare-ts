// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：每日成交持仓排名 - fut_holding 的参数类型
export interface FutHoldingParams {
  readonly trade_date?: string; // 交易日期
  readonly symbol?: string; // 合约或产品代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly exchange?: string; // 交易所代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：每日成交持仓排名 - fut_holding 的返回实体类型
export interface FutHoldingEntity {
  readonly trade_date: string; // 交易日期
  readonly symbol: string; // 合约代码或类型
  readonly broker: string; // 期货公司会员简称
  readonly vol: number; // 成交量
  readonly vol_chg: number; // 成交量变化
  readonly long_hld: number; // 持买仓量
  readonly long_chg: number; // 持买仓量变化
  readonly short_hld: number; // 持卖仓量
  readonly short_chg: number; // 持卖仓量变化
  readonly exchange: string | null; // 交易所
}