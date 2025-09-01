// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：广州民间借贷利率 - gz_index 的参数类型
export interface GzIndexParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：广州民间借贷利率 - gz_index 的返回实体类型
export interface GzIndexEntity {
  readonly date: string; // 日期
  readonly d10_rate: number; // 小额贷市场平均利率（十天）
  readonly m1_rate: number; // 小额贷市场平均利率（一月期）
  readonly m3_rate: number; // 小额贷市场平均利率（三月期）
  readonly m6_rate: number; // 小额贷市场平均利率（六月期）
  readonly m12_rate: number; // 小额贷市场平均利率（一年期）
  readonly long_rate: number; // 小额贷市场平均利率（长期）
}