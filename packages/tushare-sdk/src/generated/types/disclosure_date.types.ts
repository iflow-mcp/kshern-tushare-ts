// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：财报披露计划 - disclosure_date 的参数类型
export interface DisclosureDateParams {
  readonly ts_code?: string; // TS股票代码
  readonly end_date?: string; // 财报周期
  readonly pre_date?: string; // 计划披露日期
  readonly actual_date?: string; // 实际披露日期
  readonly offset?: number;
  readonly limit?: number;
}

// 中文注释：财报披露计划 - disclosure_date 的返回实体类型
export interface DisclosureDateEntity {
  readonly ts_code: string; // TS代码
  readonly ann_date: string; // 最新披露公告日
  readonly end_date: string; // 报告期
  readonly pre_date: string; // 预计披露日期
  readonly actual_date: string; // 实际披露日期
  readonly modify_date: string | null; // 披露日期修正记录
}