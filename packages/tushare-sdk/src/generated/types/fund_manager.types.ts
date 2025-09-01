// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：基金经理 - fund_manager 的参数类型
export interface FundManagerParams {
  readonly ts_code?: string; // 基金代码
  readonly ann_date?: string; // 公告日期
  readonly name?: string; // 基金经理姓名
  readonly offset?: number; // 开始行数
  readonly limit?: number; // 每页行数
}

// 中文注释：基金经理 - fund_manager 的返回实体类型
export interface FundManagerEntity {
  readonly ts_code: string; // 基金代码
  readonly ann_date: string; // 公告日期
  readonly name: string; // 基金经理姓名
  readonly gender: string; // 性别
  readonly birth_year: string; // 出生年份
  readonly edu: string; // 学历
  readonly nationality: string; // 国籍
  readonly begin_date: string; // 任职日期
  readonly end_date: string; // 历任日期
  readonly resume: string; // 简历
}