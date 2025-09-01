// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：Hibor利率 - hibor 的参数类型
export interface HiborParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：Hibor利率 - hibor 的返回实体类型
export interface HiborEntity {
  readonly date: string; // 日期
  readonly on: number; // 隔夜
  readonly '1w': number; // 1周
  readonly '2w': number; // 2周
  readonly '1m': number; // 1个月
  readonly '2m': number; // 2个月
  readonly '3m': number; // 3个月
  readonly '6m': number; // 6个月
  readonly '12m': number; // 12个月
}