// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股权质押统计数据 - pledge_stat 的参数类型
export interface PledgeStatParams {
  readonly ts_code?: string; // 股票代码
  readonly end_date?: string; // 截止日期（格式：YYYYMMDD）
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股权质押统计数据 - pledge_stat 的返回实体类型
export interface PledgeStatEntity {
  readonly ts_code: string; // TS代码
  readonly end_date: string; // 截至日期
  readonly pledge_count: number; // 质押次数
  readonly unrest_pledge: number; // 无限售股质押数量（万）
  readonly rest_pledge: number; // 限售股份质押数量（万）
  readonly total_share: number; // 总股本
  readonly pledge_ratio: number; // 质押比例
  readonly update_flag: string | null; // 更新标识
}