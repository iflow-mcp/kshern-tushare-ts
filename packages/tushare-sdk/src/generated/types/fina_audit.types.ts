// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：财务审计意见 - fina_audit 的参数类型
export interface FinaAuditParams {
  readonly ts_code: string; // 股票代码
  readonly ann_date?: string; // 公告日期
  readonly start_date?: string; // 公告开始日期
  readonly end_date?: string; // 公告结束日期
  readonly period?: string; // 报告期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：财务审计意见 - fina_audit 的返回实体类型
export interface FinaAuditEntity {
  readonly ts_code: string; // TS股票代码
  readonly ann_date: string; // 公告日期
  readonly end_date: string; // 报告期
  readonly audit_result: string; // 审计结果
  readonly audit_fees: number; // 审计总费用（元）
  readonly audit_agency: string; // 会计事务所
  readonly audit_sign: string; // 签字会计师
}