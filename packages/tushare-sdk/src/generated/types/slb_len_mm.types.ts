// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：做市借券交易汇总 - slb_len_mm 的参数类型
export interface SlbLenMmParams {
  readonly trade_date?: string; // 交易日期（YYYYMMDD格式，下同）
  readonly ts_code?: string; // 股票代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 开始日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：做市借券交易汇总 - slb_len_mm 的返回实体类型
export interface SlbLenMmEntity {
  readonly trade_date: string; // 交易日期（YYYYMMDD）
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly ope_inv: number; // 期初余量(万股)
  readonly lent_qnt: number; // 融出数量(万股)
  readonly cls_inv: number; // 期末余量(万股)
  readonly end_bal: number; // 期末余额(万元)
}