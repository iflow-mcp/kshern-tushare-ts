// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：美股资产负债表 - us_balancesheet 的参数类型
export interface UsBalancesheetParams {
  readonly ts_code: string; // 股票代码
  readonly period?: string; // 报告期（格式：YYYYMMDD，每个季度最后一天的日期，如20241231)
  readonly ind_name?: string; // 指标名(如：新增借款）
  readonly report_type?: string; // 报告期类型(Q1一季报Q2半年报Q3三季报Q4年报)
  readonly start_date?: string; // 报告期开始时间（格式：YYYYMMDD）
  readonly end_date?: string; // 报告结束始时间（格式：YYYYMMDD）
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：美股资产负债表 - us_balancesheet 的返回实体类型
export interface UsBalancesheetEntity {
  readonly ts_code: string; // 股票代码
  readonly end_date: string; // 报告期
  readonly ind_type: string; // 报告期类型(Q1一季报Q2半年报Q3三季报Q4年报)
  readonly name: string; // 股票名称
  readonly ind_name: string; // 财务科目名称
  readonly ind_value: number; // 财务科目值
  readonly report_type: string; // 报告类型
}