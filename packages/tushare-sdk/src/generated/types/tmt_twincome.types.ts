// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：台湾电子产业月度营收 - tmt_twincome 的参数类型
export interface TmtTwincomeParams {
  readonly date?: string; // 报告期
  readonly item: string; // 产品代码
  readonly start_date?: string; // 报告期开始日期
  readonly end_date?: string; // 报告期结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：台湾电子产业月度营收 - tmt_twincome 的返回实体类型
export interface TmtTwincomeEntity {
  readonly date: string; // 报告期
  readonly item: string; // 产品代码
  readonly op_income: string; // 月度收入
}