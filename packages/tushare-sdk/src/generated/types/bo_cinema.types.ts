// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：影院每日票房 - bo_cinema 的参数类型
export interface BoCinemaParams {
  readonly date: string; // 日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：影院每日票房 - bo_cinema 的返回实体类型
export interface BoCinemaEntity {
  readonly date: string; // 日期
  readonly c_name: string; // 影院名称
  readonly aud_count: number; // 观众人数
  readonly att_ratio: number; // 上座率
  readonly day_amount: number; // 当日票房
  readonly day_showcount: number; // 当日场次
  readonly avg_price: number; // 场均票价（元）
  readonly p_pc: number; // 场均人次
  readonly rank: number; // 排名
}