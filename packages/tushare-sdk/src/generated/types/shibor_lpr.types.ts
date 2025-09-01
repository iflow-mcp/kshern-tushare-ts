// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：LPR贷款基础利率 - shibor_lpr 的参数类型
export interface ShiborLprParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：LPR贷款基础利率 - shibor_lpr 的返回实体类型
export interface ShiborLprEntity {
  readonly date: string; // 日期
  readonly '1y': number; // 1年贷款利率
  readonly '5y': number; // 5年贷款利率
}