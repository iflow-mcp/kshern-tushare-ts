// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：国债收益率曲线利率（日频） - us_tycr 的参数类型
export interface UsTycrParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly fields?: string; // 指定字段
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：国债收益率曲线利率（日频） - us_tycr 的返回实体类型
export interface UsTycrEntity {
  readonly date: string; // 日期
  readonly m1: number; // 1月期
  readonly m2: number; // 2月期
  readonly m3: number; // 3月期
  readonly m6: number; // 6月期
  readonly y1: number; // 1年期
  readonly y2: number; // 2年期
  readonly y3: number; // 3年期
  readonly y5: number; // 5年期
  readonly y7: number; // 7年期
  readonly y10: number; // 10年期
  readonly y20: number; // 20年期
  readonly y30: number; // 30年期
}