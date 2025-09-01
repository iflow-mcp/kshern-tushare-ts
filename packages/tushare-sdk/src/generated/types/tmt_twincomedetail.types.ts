// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：台湾电子产业月营收明细 - tmt_twincomedetail 的参数类型
export interface TmtTwincomedetailParams {
  readonly date?: string; // 报告期
  readonly item?: string; // 产品代码
  readonly symbol?: string; // 公司代码
  readonly start_date?: string; // 报告期开始日期
  readonly end_date?: string; // 报告期结束日期
  readonly source?: string;
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：台湾电子产业月营收明细 - tmt_twincomedetail 的返回实体类型
export interface TmtTwincomedetailEntity {
  readonly date: string; // 报告期
  readonly item: string; // 产品代码
  readonly symbol: string; // 公司代码
  readonly op_income: string; // 月度营收
  readonly consop_income: string | null; // 合并月度营收
}