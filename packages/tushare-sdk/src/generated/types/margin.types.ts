// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：融资融券交易汇总 - margin 的参数类型
export interface MarginParams {
  readonly trade_date?: string; // 交易日期
  readonly exchange_id?: string; // 交易所代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：融资融券交易汇总 - margin 的返回实体类型
export interface MarginEntity {
  readonly trade_date: string; // 交易日期
  readonly exchange_id: string; // 交易所代码（SSE上交所SZSE深交所）
  readonly rzye: number; // 融资余额(元)
  readonly rzmre: number; // 融资买入额(元)
  readonly rzche: number; // 融资偿还额(元)
  readonly rqye: number; // 融券余额(元)
  readonly rqmcl: number; // 融券卖出量(股,份,手)
  readonly rzrqye: number; // 融资融券余额(元)
  readonly rqyl: number; // 融券余量
}