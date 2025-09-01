// 中文注释：由 tushare-docgen 自动生成，请勿手改

// 中文注释：每日指标 - daily_basic 的参数类型
export interface DailyBasicParams {
  readonly ts_code?: string; // 股票代码
  readonly trade_date?: string; // 交易日期（格式：YYYYMMDD，下同）
  readonly start_date?: string; // 开始日期
  readonly end_date?: string; // 结束日期
  readonly limit?: number; // 单次返回数据长度
  readonly offset?: number; // 请求数据的开始位移量
}

// 中文注释：每日指标 - daily_basic 的返回实体类型
export interface DailyBasicEntity {
  readonly ts_code: string; // TS股票代码
  readonly trade_date: string; // 交易日期
  readonly close: string; // 当日收盘价
  readonly turnover_rate: string; // 换手率
  readonly turnover_rate_f: string; // 换手率(自由流通股)
  readonly volume_ratio: string; // 量比
  readonly pe: string; // 市盈率（总市值/净利润）
  readonly pe_ttm: string; // 市盈率（TTM）
  readonly pb: string; // 市净率（总市值/净资产）
  readonly ps: string; // 市销率
  readonly ps_ttm: string; // 市销率（TTM）
  readonly dv_ratio: string; // 股息率（%）
  readonly dv_ttm: string; // 股息率（TTM） （%）
  readonly total_share: string; // 总股本
  readonly float_share: string; // 流通股本
  readonly free_share: string; // 自由流通股本
  readonly total_mv: string; // 总市值
  readonly circ_mv: string; // 流通市值
  readonly limit_status: number | null; // 涨跌停状态
}