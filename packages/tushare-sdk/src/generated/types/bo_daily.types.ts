// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：电影日度票房 - bo_daily 的参数类型
export interface BoDailyParams {
  readonly date: string; // 日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：电影日度票房 - bo_daily 的返回实体类型
export interface BoDailyEntity {
  readonly date: string; // 日期
  readonly name: string; // 影片名称
  readonly avg_price: number; // 平均票价
  readonly day_amount: number; // 当日票房（万）
  readonly total: number; // 累计票房（万）
  readonly list_day: number; // 上映天数
  readonly p_pc: number; // 场均人次
  readonly wom_index: number; // 口碑指数
  readonly up_ratio: number; // 环比变化 （%）
  readonly rank: number; // 排名
}