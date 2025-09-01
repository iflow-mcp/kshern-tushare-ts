// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：期货主力与连续合约 - fut_mapping 的参数类型
export interface FutMappingParams {
  readonly ts_code?: string; // 合约代码
  readonly trade_date?: string; // 交易日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：期货主力与连续合约 - fut_mapping 的返回实体类型
export interface FutMappingEntity {
  readonly ts_code: string; // 连续合约代码
  readonly trade_date: string; // 起始日期
  readonly mapping_ts_code: string; // 期货合约代码
}