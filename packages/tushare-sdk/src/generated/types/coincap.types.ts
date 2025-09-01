// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：数字货币每日市值 - coincap 的参数类型
export interface CoincapParams {
  readonly trade_date: string; // 日期
  readonly coin?: string; // coin代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：数字货币每日市值 - coincap 的返回实体类型
export interface CoincapEntity {
  readonly trade_date: string; // 交易日期
  readonly coin: string; // 货币代码
  readonly name: string; // 货币名称
  readonly marketcap: string; // 市值（美元）
  readonly price: number | null; // 当前时间价格（美元）
  readonly vol24: number; // 24小时成交额（美元）
  readonly supply: number | null; // 流通总量
  readonly create_time: string; // 数据采集时间
}