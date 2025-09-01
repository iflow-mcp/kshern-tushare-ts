// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：Shibor报价数据 - shibor_quote 的参数类型
export interface ShiborQuoteParams {
  readonly date?: string; // 日期
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly bank?: string; // 银行名称
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：Shibor报价数据 - shibor_quote 的返回实体类型
export interface ShiborQuoteEntity {
  readonly date: string; // 日期
  readonly bank: string; // 报价银行
  readonly on_b: number; // 隔夜_Bid
  readonly on_a: number; // 隔夜_Ask
  readonly '1w_b': number; // 1周_Bid
  readonly '1w_a': number; // 1周_Ask
  readonly '2w_b': number; // 2周_Bid
  readonly '2w_a': number; // 2周_Ask
  readonly '1m_b': number; // 1月_Bid
  readonly '1m_a': number; // 1月_Ask
  readonly '3m_b': number; // 3月_Bid
  readonly '3m_a': number; // 3月_Ask
  readonly '6m_b': number; // 6月_Bid
  readonly '6m_a': number; // 6月_Ask
  readonly '9m_b': number; // 9月_Bid
  readonly '9m_a': number; // 9月_Ask
  readonly '1y_b': number; // 1年_Bid
  readonly '1y_a': number; // 1年_Ask
}