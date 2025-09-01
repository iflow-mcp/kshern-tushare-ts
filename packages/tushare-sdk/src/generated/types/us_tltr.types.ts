// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：国债长期利率 - us_tltr 的参数类型
export interface UsTltrParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly fields?: string; // 指定字段
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：国债长期利率 - us_tltr 的返回实体类型
export interface UsTltrEntity {
  readonly date: string; // 日期
  readonly ltc: number; // 收益率 LT COMPOSITE (>10 Yrs)
  readonly cmt: number; // 20年期CMT利率(TREASURY 20-Yr CMT)
  readonly e_factor: number; // 外推因子EXTRAPOLATION FACTOR
}