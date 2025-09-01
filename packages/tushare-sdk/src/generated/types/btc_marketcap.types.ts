// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：比特币每日市值 - btc_marketcap 的参数类型
export interface BtcMarketcapParams {
  readonly start_date: string; // 开始时间
  readonly end_date: string; // 结束时间
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：比特币每日市值 - btc_marketcap 的返回实体类型
export interface BtcMarketcapEntity {
  readonly date: string; // 日期
  readonly marketcap: number; // 市值
}