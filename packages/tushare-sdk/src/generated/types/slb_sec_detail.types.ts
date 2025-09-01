// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：转融券交易明细 - slb_sec_detail 的参数类型
export interface SlbSecDetailParams {
  readonly trade_date?: string; // 交易日期（YYYYMMDD格式，下同）
  readonly ts_code?: string; // 股票代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 开始日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：转融券交易明细 - slb_sec_detail 的返回实体类型
export interface SlbSecDetailEntity {
  readonly trade_date: string; // 交易日期（YYYYMMDD）
  readonly ts_code: string; // 股票代码
  readonly name: string; // 股票名称
  readonly tenor: string; // 期 限(天)
  readonly fee_rate: number; // 融出费率(%)
  readonly lent_qnt: number; // 转融券融出数量(万股)
}