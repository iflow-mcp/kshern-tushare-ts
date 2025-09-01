// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：转融资交易汇总 - slb_len 的参数类型
export interface SlbLenParams {
  readonly trade_date?: string; // 交易日期（YYYYMMDD格式，下同）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 开始日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：转融资交易汇总 - slb_len 的返回实体类型
export interface SlbLenEntity {
  readonly trade_date: string; // 交易日期（YYYYMMDD）
  readonly ob: number; // 期初余额(亿元)
  readonly auc_amount: number; // 竞价成交金额(亿元)
  readonly repo_amount: number; // 再借成交金额(亿元)
  readonly repay_amount: number; // 偿还金额(亿元)
  readonly cb: number; // 期末余额(亿元)
}