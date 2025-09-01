// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：社融数据（月度） - sf_month 的参数类型
export interface SfMonthParams {
  readonly m?: string; // 月份（YYYYMM，下同），支持多个月份同时输入，逗号分隔
  readonly start_m?: string; // 开始月份
  readonly end_m?: string; // 结束月份
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：社融数据（月度） - sf_month 的返回实体类型
export interface SfMonthEntity {
  readonly month: string; // 月度
  readonly inc_month: number; // 社融增量当月值（亿元）
  readonly inc_cumval: number; // 社融增量累计值（亿元）
  readonly stk_endval: number; // 社融存量期末值（万亿元）
}