// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：国债实际长期利率平均值 - us_trltr 的参数类型
export interface UsTrltrParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly fields?: string; // 指定字段
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：国债实际长期利率平均值 - us_trltr 的返回实体类型
export interface UsTrltrEntity {
  readonly date: string; // 日期
  readonly ltr_avg: number; // 实际平均利率LT Real Average (10> Yrs)
}