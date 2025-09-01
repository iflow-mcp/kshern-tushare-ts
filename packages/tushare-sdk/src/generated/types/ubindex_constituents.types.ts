// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：优币指数成分 - ubindex_constituents 的参数类型
export interface UbindexConstituentsParams {
  readonly index_name: string; // 指数名称
  readonly start_date: string; // 开始日期，格式：yyyymmdd
  readonly end_date: string; // 结束日期，格式：yyyymmdd
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：优币指数成分 - ubindex_constituents 的返回实体类型
export interface UbindexConstituentsEntity {
  readonly trade_date: string; // 日期
  readonly index_name: string; // 指数名称
  readonly symbol: string; // 成分货币简称
  readonly circulated_cap: number | null; // 计算周期内日流动市值均值
  readonly sqrt_cap: number | null; // 计算周期内日流动市值均值平方根
  readonly weight: number; // 计算周期内权重
  readonly price: number | null; // 指数日价格
  readonly create_time: string; // 入库时间
}