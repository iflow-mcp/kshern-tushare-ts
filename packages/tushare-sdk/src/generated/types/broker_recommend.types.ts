// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：券商每月荐股 - broker_recommend 的参数类型
export interface BrokerRecommendParams {
  readonly month: string; // 月度（YYYYMM）
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：券商每月荐股 - broker_recommend 的返回实体类型
export interface BrokerRecommendEntity {
  readonly month: string; // 月度
  readonly broker: string; // 券商
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票简称
}