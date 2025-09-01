// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：股票回购 - repurchase 的参数类型
export interface RepurchaseParams {
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly ts_code?: string; // TS代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：股票回购 - repurchase 的返回实体类型
export interface RepurchaseEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 截止日期
  readonly proc: string; // 进度
  readonly exp_date: string; // 过期日期
  readonly vol: number; // 回购数量
  readonly amount: number; // 回购金额
  readonly high_limit: number; // 回购最高价
  readonly low_limit: number; // 回购最低价
  readonly repo_goal: string | null; // 回购目的
  readonly update_flag: string | null; // 更新标识
}