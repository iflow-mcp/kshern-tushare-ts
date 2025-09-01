// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：电影月度票房 - bo_monthly 的参数类型
export interface BoMonthlyParams {
  readonly date: string; // 日期（每月1号）
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：电影月度票房 - bo_monthly 的返回实体类型
export interface BoMonthlyEntity {
  readonly date: string; // 日期
  readonly name: string; // 影片名称
  readonly list_date: string; // 上映日期
  readonly avg_price: number; // 平均票价
  readonly month_amount: number; // 当月票房（万）
  readonly list_day: number; // 月内天数
  readonly p_pc: number; // 场均人次
  readonly wom_index: number; // 口碑指数
  readonly m_ratio: number; // 月度占比（%）
  readonly rank: number; // 排名
}