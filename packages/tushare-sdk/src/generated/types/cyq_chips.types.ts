// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：每日筹码分布 - cyq_chips 的参数类型
export interface CyqChipsParams {
  readonly ts_code: string; // 股票代码
  readonly trade_date?: string; // 交易日期（YYYYMMDD）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：每日筹码分布 - cyq_chips 的返回实体类型
export interface CyqChipsEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly price: number; // 成本价格
  readonly percent: number; // 价格占比（%）
}