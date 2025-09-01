// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：指数成分和权重 - index_weight 的参数类型
export interface IndexWeightParams {
  readonly index_code?: string; // 指数代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly ts_code?: string; // 股票成分代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：指数成分和权重 - index_weight 的返回实体类型
export interface IndexWeightEntity {
  readonly index_code: string; // 指数代码
  readonly con_code: string; // 成分代码
  readonly trade_date: string; // 交易日期
  readonly weight: number; // 权重
}