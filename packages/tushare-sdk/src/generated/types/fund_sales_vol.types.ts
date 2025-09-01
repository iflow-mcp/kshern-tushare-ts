// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：销售机构公募基金销售保有规模 - fund_sales_vol 的参数类型
export interface FundSalesVolParams {
  readonly year?: string; // 年度
  readonly quarter?: string; // 季度
  readonly name?: string; // 机构名称
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：销售机构公募基金销售保有规模 - fund_sales_vol 的返回实体类型
export interface FundSalesVolEntity {
  readonly year: number; // 年度
  readonly quarter: string; // 季度
  readonly inst_name: string; // 销售机构
  readonly fund_scale: number; // 股票+混合公募基金保有规模（亿元）
  readonly scale: number; // 非货币市场公募基金保有规模(亿元)
  readonly rank: number; // 排名
}