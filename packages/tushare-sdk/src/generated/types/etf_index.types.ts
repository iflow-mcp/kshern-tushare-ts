// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：ETF基准指数列表 - etf_index 的参数类型
export interface EtfIndexParams {
  readonly ts_code?: string; // 指数代码
  readonly pub_date?: string; // 指数发布日期
  readonly base_date?: string; // 指数基日
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：ETF基准指数列表 - etf_index 的返回实体类型
export interface EtfIndexEntity {
  readonly ts_code: string; // 指数代码
  readonly indx_name: string; // 指数全称
  readonly indx_csname: string; // 指数简称
  readonly pub_party_name: string; // 指数发布机构名称
  readonly pub_date: string; // 指数发布日期 
  readonly base_date: string; // 指数基日
  readonly bp: number; // 指数基点(点)
  readonly adj_circle: string; // 指数成份证券调整周期
}