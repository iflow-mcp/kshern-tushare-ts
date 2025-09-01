// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：各渠道公募基金销售保有规模占比 - fund_sales_ratio 的参数类型
export interface FundSalesRatioParams {
  readonly '年份'?: string; // 年度
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：各渠道公募基金销售保有规模占比 - fund_sales_ratio 的返回实体类型
export interface FundSalesRatioEntity {
  readonly year: number; // 年度
  readonly bank: number; // 商业银行（%）
  readonly sec_comp: number; // 证券公司（%）
  readonly fund_comp: number; // 基金公司直销（%）
  readonly indep_comp: number; // 独立基金销售机构（%）
  readonly rests: number; // 其他（%）
}