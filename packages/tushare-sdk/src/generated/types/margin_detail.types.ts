// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：融资融券交易明细 - margin_detail 的参数类型
export interface MarginDetailParams {
  readonly trade_date?: string; // 交易日期
  readonly ts_code?: string; // TS代码
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：融资融券交易明细 - margin_detail 的返回实体类型
export interface MarginDetailEntity {
  readonly trade_date: string; // 交易日期
  readonly ts_code: string; // TS股票代码
  readonly name: string | null; // 股票名称
  readonly rzye: number; // 融资余额(元)
  readonly rqye: number; // 融券余额(元)
  readonly rzmre: number; // 融资买入额(元)
  readonly rqyl: number; // 融券余量（手）
  readonly rzche: number; // 融资偿还额(元)
  readonly rqchl: number; // 融券偿还量(手)
  readonly rqmcl: number; // 融券卖出量(股,份,手)
  readonly rzrqye: number; // 融资融券余额(元)
  readonly update_time: string | null;
  readonly create_time: string | null;
}