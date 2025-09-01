// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：每日筹码及胜率 - cyq_perf 的参数类型
export interface CyqPerfParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期（YYYYMMDD）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：每日筹码及胜率 - cyq_perf 的返回实体类型
export interface CyqPerfEntity {
  readonly ts_code: string; // 股票代码
  readonly trade_date: string; // 交易日期
  readonly his_low: number; // 历史最低价
  readonly his_high: number; // 历史最高价
  readonly cost_5pct: number; // 5分位成本
  readonly cost_15pct: number; // 15分位成本
  readonly cost_50pct: number; // 50分位成本
  readonly cost_85pct: number; // 85分位成本
  readonly cost_95pct: number; // 95分位成本
  readonly weight_avg: number; // 加权平均成本
  readonly winner_rate: number; // 胜率
}