// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：概念股列表 - concept_detail 的参数类型
export interface ConceptDetailParams {
  readonly id?: string; // 概念分类ID
  readonly ts_code?: string; // 股票代码
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：概念股列表 - concept_detail 的返回实体类型
export interface ConceptDetailEntity {
  readonly id: string; // 概念代码
  readonly concept_name: string; // 概念名称
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly in_date: string | null; // 纳入日期
  readonly out_date: string | null; // 剔除日期
}